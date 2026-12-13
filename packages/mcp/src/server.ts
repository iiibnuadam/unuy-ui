import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import {
  detectInstalledVueVersion,
  entrySummary,
  findComponent,
  findEntry,
  loadCatalog,
  searchEntries,
  suggestEntryName,
} from './catalog.js'
import type { Catalog, ComponentEntry, ComponentMeta } from './types.js'
import { normalizeComponentName } from './utils.js'
import { validateCode } from './validator/check.js'

const DOCS_BASE = 'https://iiibnuadam.github.io/unuy-ui'

function jsonResult(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] }
}

function textResult(text: string) {
  return { content: [{ type: 'text' as const, text }] }
}

function errorResult(message: string, suggestion?: string) {
  return {
    isError: true,
    content: [{ type: 'text' as const, text: suggestion ? `${message}\n${suggestion}` : message }],
  }
}

function serializeComponent(comp: ComponentMeta, includeInherited: boolean) {
  const props = includeInherited ? comp.props : comp.props.filter(p => !p.inherited)
  const inherited = comp.props.filter(p => p.inherited)
  return {
    name: comp.name,
    tag: comp.tag,
    ...(comp.generic ? { generic: comp.generic } : {}),
    props: props.map(p => ({
      name: p.name,
      attr: p.attr,
      type: p.type,
      required: !p.optional,
      ...(p.default !== undefined ? { default: p.default } : {}),
      ...(p.values ? { values: p.values } : {}),
      ...(p.description ? { description: p.description } : {}),
    })),
    ...(inherited.length && !includeInherited
      ? { inheritedProps: `${inherited.length} reka-ui/HTML props omitted (e.g. ${inherited.slice(0, 4).map(p => p.name).join(', ')}). Pass include_inherited: true to list them.` }
      : {}),
    models: comp.models.map(m => ({
      directive: m.directive,
      type: m.type,
      ...(m.default !== undefined ? { default: m.default } : {}),
      ...(m.description ? { description: m.description } : {}),
    })),
    emits: comp.emits.map(e => ({
      event: e.listener,
      payload: e.payload,
      ...(e.description ? { description: e.description } : {}),
    })),
    slots: comp.slots.map(s => ({
      name: s.name,
      ...(s.props ? { props: s.props } : {}),
      ...(s.description ? { description: s.description } : {}),
    })),
  }
}

function serializeEntryApi(entry: ComponentEntry, componentName: string | undefined, includeInherited: boolean) {
  let selected: ComponentMeta | undefined
  if (componentName) {
    const pascal = normalizeComponentName(componentName)
    selected = entry.components.find(c => c.name === pascal)
    if (!selected) {
      return {
        error: `Component "${componentName}" not found in ${entry.importPath}.`,
        availableComponents: entry.components.map(c => c.name),
      }
    }
  } else {
    const primaryName = normalizeComponentName(entry.name)
    selected = entry.components.find(c => c.name === primaryName) ?? entry.components[0]
  }

  const others = entry.components.filter(c => c !== selected)
  return {
    entry: entry.name,
    group: entry.group,
    importPath: entry.importPath,
    docsUrl: entry.docsUrl,
    description: entry.description,
    useFor: entry.useFor,
    ...(selected ? { component: serializeComponent(selected, includeInherited) } : {}),
    ...(others.length
      ? {
          subComponents: others.map(c => ({
            name: c.name,
            tag: c.tag,
            props: (includeInherited ? c.props : c.props.filter(p => !p.inherited)).map(p => p.name),
            models: c.models.map(m => m.directive),
            emits: c.emits.map(e => e.listener),
            slots: c.slots.map(s => s.name),
          })),
          hint: `Pass component: "${others[0]!.name}" to get full details for a sub-component.`,
        }
      : {}),
    variants: entry.variants,
    composables: entry.composables.map(c => ({
      name: c.name,
      signature: c.signature,
      ...(c.description ? { description: c.description } : {}),
    })),
    types: entry.types.filter(t => !t.name.includes('.variants') && !/Variants\./.test(t.name)),
    notes: entry.notes,
  }
}

export function createUnuyMcpServer(catalog: Catalog = loadCatalog()): McpServer {
  const installedVersion = detectInstalledVueVersion()
  const versionNote = installedVersion && installedVersion !== catalog.version
    ? `Note: this project has @unuy/vue v${installedVersion} installed; the MCP catalog is v${catalog.version}.`
    : undefined

  const server = new McpServer({
    name: 'unuy-ui',
    version: catalog.version,
  })

  server.registerTool(
    'search_components',
    {
      title: 'Search UNUY UI components',
      description: 'Search UNUY UI (@unuy/vue) components, blocks, and composables by name or use case (e.g. "table pagination", "login", "date range", "empty state"). Always check here before building custom UI.',
      inputSchema: {
        query: z.string().describe('Component name, tag (UiButton), import path, or what you want to build'),
        group: z.enum(['ui', 'blocks', 'all']).optional().describe('Filter by component group (default: all)'),
        limit: z.number().int().min(1).max(30).optional().describe('Max results (default: 8)'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query, group, limit }) => {
      const results = searchEntries(catalog, query, { group: group ?? 'all', limit: limit ?? 8 })
      return jsonResult({
        version: catalog.version,
        ...(versionNote ? { versionNote } : {}),
        total: results.length,
        results: results.map(e => ({
          ...entrySummary(e),
          nextStep: `Call get_component_api({ name: "${e.group === 'blocks' ? `blocks/${e.name}` : e.name}" }) for exact props, models, emits, and slots.`,
        })),
        reachFor: catalog.reachFor.filter(r => query.toLowerCase().split(/\s+/).some(w => w.length > 3 && r.need.toLowerCase().includes(w))).slice(0, 5),
      })
    },
  )

  server.registerTool(
    'get_component_api',
    {
      title: 'Get exact UNUY component API',
      description: 'Get the exact, source-extracted TypeScript API of a UNUY UI component: props (with literal unions & defaults), v-model directives, emits, slots, CVA variants, exported types, and composables. Use this instead of guessing prop names.',
      inputSchema: {
        name: z.string().describe('Entry name (button, data-table, app-shell, blocks/table), component name (DataTable, UiTableStats), or import path (@unuy/vue/button)'),
        component: z.string().optional().describe('Specific exported component in a multi-part entry, e.g. "SelectItem" for name "select"'),
        include_inherited: z.boolean().optional().describe('Include props inherited from reka-ui Primitive (as, asChild, etc.). Default false.'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ name, component, include_inherited }) => {
      let entry = findEntry(catalog, name)
      if (!entry && component) {
        const found = findComponent(catalog, component)
        if (found) entry = found.entry
      }
      if (!entry) {
        const suggestion = suggestEntryName(catalog, name)
        return errorResult(
          `No UNUY UI component entry found for "${name}".`,
          suggestion ? `Did you mean "${suggestion}"?` : 'Call search_components to browse available components.',
        )
      }
      const api = serializeEntryApi(entry, component, include_inherited ?? false)
      if ('error' in api && api.error) return errorResult(api.error, `Available: ${api.availableComponents?.join(', ')}`)
      return jsonResult({ ...(versionNote ? { versionNote } : {}), ...api })
    },
  )

  server.registerTool(
    'get_component_examples',
    {
      title: 'Get UNUY component examples',
      description: 'Get working Vue 3 / Nuxt code examples for a UNUY UI component or block, taken directly from the official docs.',
      inputSchema: {
        name: z.string().describe('Component or block name, e.g. "data-table", "button", "app-shell", "blocks/table"'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => {
      const entry = findEntry(catalog, name)
      if (!entry) {
        const suggestion = suggestEntryName(catalog, name)
        return errorResult(`No examples found for "${name}".`, suggestion ? `Did you mean "${suggestion}"?` : undefined)
      }
      if (!entry.examples.length) {
        return textResult(`No inline code examples in the docs for ${entry.importPath}.\n\nImport:\n\`\`\`ts\nimport { ${entry.components.map(c => c.name).join(', ')} } from '${entry.importPath}'\n\`\`\`\n\nCall get_component_api({ name: "${entry.name}" }) for props, slots, and emits.\nDocs: ${entry.docsUrl}`)
      }
      const md = [
        `# ${entry.name} examples (\`${entry.importPath}\`)`,
        '',
        entry.description,
        '',
        ...entry.examples.flatMap(ex => [`## ${ex.title}`, '', '```vue', ex.code, '```', '']),
        `Docs: ${entry.docsUrl}`,
      ].join('\n')
      return textResult(md)
    },
  )

  server.registerTool(
    'get_design_tokens',
    {
      title: 'Get UNUY design tokens',
      description: 'Get the exact UNUY UI design tokens (colors with light/dark values, Tailwind utilities, radius scale, font families) from @unuy/tokens/theme.css.',
      inputSchema: {
        category: z.enum(['colors', 'radius', 'typography', 'all']).optional().describe('Token category (default: all)'),
        query: z.string().optional().describe('Filter colors by name, e.g. "primary", "gold", "sidebar", "chart"'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ category, query }) => {
      const cat = category ?? 'all'
      const q = query?.toLowerCase()
      const colors = q ? catalog.tokens.colors.filter(c => c.name.includes(q)) : catalog.tokens.colors
      return jsonResult({
        usage: '@import "tailwindcss"; @import "@unuy/tokens"; — dark mode via .dark on <html>.',
        rules: [
          'Use semantic tokens (bg-primary, text-muted-foreground, border-border, bg-success/15 text-success) in components.',
          'Never hardcode hex/oklch/rgb colors or raw Tailwind palette colors (bg-blue-500, text-gray-600).',
          'Opacity modifiers work on all color tokens, e.g. bg-primary/10, ring-ring/50, bg-muted/60.',
        ],
        ...(cat === 'colors' || cat === 'all' ? { colors } : {}),
        ...(cat === 'radius' || cat === 'all' ? { radius: catalog.tokens.radius, radiusBase: '0.5rem (8px); buttons/inputs/cards use rounded-lg, cards rounded-xl, pills rounded-full' } : {}),
        ...(cat === 'typography' || cat === 'all' ? { fonts: catalog.tokens.fonts, typeScale: 'UI text text-sm; page titles text-base font-semibold; table headers text-xs font-semibold uppercase (built into DataTable)' } : {}),
      })
    },
  )

  server.registerTool(
    'get_page_template',
    {
      title: 'Get full page template',
      description: 'Get a complete, working .vue page template (CRUD, dashboard, data table, detail, login, landing, campus/PMB, settings, profile, schedule, editor, module picker) to adapt instead of starting from a blank file.',
      inputSchema: {
        name: z.string().optional().describe('Template name: crud, dashboard, table, detail, login, login-photo, landing, campus, settings, profile, schedule, editor, home, module-picker'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => {
      if (!name) {
        return jsonResult({
          templates: catalog.templates.map(t => ({ name: t.name, title: t.title, componentsUsed: t.componentsUsed })),
          hint: 'Call get_page_template({ name: "crud" }) to get the full .vue source.',
        })
      }
      const norm = name.toLowerCase().replace(/-?page$/, '')
      const tpl = catalog.templates.find(t => t.name === norm || t.title.toLowerCase() === norm)
      if (!tpl) {
        return errorResult(`Unknown template "${name}".`, `Available: ${catalog.templates.map(t => t.name).join(', ')}`)
      }
      return textResult(`# ${tpl.title} (\`${tpl.name}\`)\n\nUses: ${tpl.componentsUsed.map(c => `\`<Ui${c}>\``).join(', ')}\n\n\`\`\`vue\n${tpl.code}\n\`\`\``)
    },
  )

  server.registerTool(
    'get_guide',
    {
      title: 'Get UNUY UI guide',
      description: 'Get an official UNUY UI guide: design-rules, recipes (CRUD/dashboard/settings/landing/CMS/auth), theming, starters, installation, migration (old layer or React conversion), or seo-audit.',
      inputSchema: {
        topic: z.enum(['design-rules', 'recipes', 'theming', 'starters', 'installation', 'migration', 'convert-from-react', 'seo-audit']),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ topic }) => {
      const map: Record<string, string> = {
        'design-rules': catalog.designRules,
        'recipes': catalog.recipes,
        'theming': catalog.themingGuide,
        'starters': catalog.startersGuide,
        'installation': catalog.installationGuide,
        'migration': catalog.migrationGuide,
        'convert-from-react': catalog.convertFromReactGuide,
        'seo-audit': catalog.seoAudit,
      }
      return textResult(map[topic] || `Guide "${topic}" is not available.`)
    },
  )

  server.registerTool(
    'get_starter_guide',
    {
      title: 'Get starter AGENTS.md',
      description: 'Get the folder layout, data flow, and conventions (AGENTS.md) for a UNUY UI starter template: nuxt-starter, vue-starter, nuxt-landing, or nuxt-cms. Read this before adding pages or modules to a starter.',
      inputSchema: {
        template: z.enum(['nuxt-starter', 'vue-starter', 'nuxt-landing', 'nuxt-cms']),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ template }) => {
      const starter = catalog.starters.find(s => s.name === template)
      if (!starter) return errorResult(`Starter "${template}" not found.`)
      return textResult(`# ${starter.name}\n\nScaffold: \`npx create-unuy-ui-app@latest <dir> --template ${starter.name} --install\`\n\n${starter.agentsMd}`)
    },
  )

  server.registerTool(
    'validate_code',
    {
      title: 'Validate Vue/Nuxt code against UNUY UI',
      description: 'Check a .vue SFC or template snippet for invalid UNUY component tags, unknown/wrong-type props, invalid variant values, missing required props, wrong v-model/emit names, accessibility issues (icon-only buttons without aria-label), legacy/React imports, and design-rule violations (hex colors, raw Tailwind palettes, heavy shadows, gradients). Run this on generated code before finishing.',
      inputSchema: {
        code: z.string().describe('Full .vue SFC source or <template> snippet to check'),
        filename: z.string().optional().describe('Optional file name for reporting, e.g. app/pages/dashboard/students.vue'),
        framework: z.enum(['nuxt', 'vue']).optional().describe('Target framework (default: nuxt)'),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ code, filename, framework }) => {
      const result = validateCode(catalog, code, { filename, framework })
      return jsonResult({
        ...result,
        ...(versionNote ? { versionNote } : {}),
        docs: `${DOCS_BASE}/guide/ai-agents`,
      })
    },
  )

  server.registerResource(
    'catalog',
    'unuy://catalog',
    { title: 'UNUY UI component catalog', description: 'Index of all UNUY UI components, blocks, and the "Reach for these" use-case table.', mimeType: 'application/json' },
    async (uri) => ({
      contents: [{
        uri: uri.href,
        mimeType: 'application/json',
        text: JSON.stringify({
          version: catalog.version,
          categories: catalog.categories,
          reachFor: catalog.reachFor,
          entries: catalog.entries.map(entrySummary),
          templates: catalog.templates.map(t => t.name),
          starters: catalog.starters.map(s => s.name),
        }, null, 2),
      }],
    }),
  )

  server.registerResource(
    'component',
    new ResourceTemplate('unuy://component/{name}', { list: undefined }),
    { title: 'UNUY component API', description: 'Full extracted API and examples for one UNUY UI component entry.', mimeType: 'application/json' },
    async (uri, vars) => {
      const name = String(vars.name ?? '')
      const entry = findEntry(catalog, name)
      if (!entry) throw new Error(`Unknown UNUY component: ${name}`)
      return {
        contents: [{
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify({ ...serializeEntryApi(entry, undefined, false), examples: entry.examples }, null, 2),
        }],
      }
    },
  )

  server.registerResource(
    'tokens',
    'unuy://tokens',
    { title: 'UNUY design tokens', description: 'Colors, radius, and typography tokens from @unuy/tokens.', mimeType: 'application/json' },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(catalog.tokens, null, 2) }],
    }),
  )

  server.registerResource(
    'design-rules',
    'unuy://design-rules',
    { title: 'UNUY design rules', description: 'Design rules every UNUY UI page must follow.', mimeType: 'text/markdown' },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: 'text/markdown', text: catalog.designRules }],
    }),
  )

  server.registerResource(
    'recipes',
    'unuy://recipes',
    { title: 'UNUY UI recipes', description: 'Step-by-step recipes for CRUD modules, dashboards, settings, landing, and CMS.', mimeType: 'text/markdown' },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: 'text/markdown', text: catalog.recipes }],
    }),
  )

  server.registerPrompt(
    'build-page',
    {
      title: 'Build a UNUY UI page',
      description: 'Plan and build a UNUY UI page using the right starter conventions, existing blocks, and exact component APIs.',
      argsSchema: {
        page: z.string().describe('What page to build, e.g. "daftar dosen dengan filter prodi dan status"'),
        framework: z.enum(['nuxt', 'vue']).optional().describe('Target framework (default: nuxt)'),
        template: z.string().optional().describe('Starter template in use: nuxt-starter, vue-starter, nuxt-landing, nuxt-cms'),
      },
    },
    async ({ page, framework, template }) => ({
      messages: [{
        role: 'user',
        content: {
          type: 'text',
          text: [
            `Build this page with UNUY UI (@unuy/vue v${catalog.version}, ${framework ?? 'nuxt'}${template ? `, starter: ${template}` : ''}):`,
            page,
            '',
            'Follow this workflow strictly:',
            `1. Call get_starter_guide({ template: "${template ?? 'nuxt-starter'}" }) if working in a starter, and get_guide({ topic: "recipes" }).`,
            '2. Call search_components for each UI need (layout, header, filters, table, form, feedback) — never rebuild an existing component or block.',
            '3. Call get_component_api for every component you will use to get exact prop names, v-model arguments, emits, and slots.',
            '4. Call get_page_template for the closest page template (crud, dashboard, table, detail, settings, landing, campus) and adapt it.',
            '5. Follow get_guide({ topic: "design-rules" }): tokens only, Indonesian copy, loading/error/empty states, icon + text on primary buttons, aria-label on icon-only buttons.',
            '6. Call validate_code on every .vue file you write and fix all errors before running the project build.',
          ].join('\n'),
        },
      }],
    }),
  )

  server.registerPrompt(
    'build-crud',
    {
      title: 'Build a CRUD module',
      description: 'Generate a SIAKAD-style CRUD module (list + filters + DataTable + form dialog + delete confirmation) with UNUY UI.',
      argsSchema: {
        entity: z.string().describe('Entity name, e.g. "Program Studi"'),
        fields: z.string().describe('Fields and types, e.g. "code: string (required), name: string (required), faculty: select, active: boolean"'),
        server_side: z.boolean().optional().describe('Use server-side pagination (manual DataTable). Default true.'),
      },
    },
    async ({ entity, fields, server_side }) => ({
      messages: [{
        role: 'user',
        content: {
          type: 'text',
          text: [
            `Create a CRUD module for "${entity}" in UNUY UI with fields: ${fields}.`,
            '',
            'Required UNUY composition:',
            '- UiPageHeader (title + description, slot #actions with `<UiButton><Plus /> Tambah ${entity}</UiButton>`).',
            '- Filter bar: UiTableToolbar (v-model:search, debounce 300) or UiSearchInput aligned right, optional UiTableStats selectable tiles.',
            `- UiDataTable with :columns, :data, :loading, :error, :search-active, @retry, @row-click${server_side === false ? '' : ', manual, v-model:page, :total, :page-size-options'}.`,
            '- Row actions column using `h(RowActions, { actions: [...] })` imported from `@unuy/vue/row-actions`.',
            '- Form dialog: UiDialog + UiDynamicForm (:fields, :schema zod, :initial-values, @submit).',
            '- Delete: `await useConfirm()({ title: "Hapus ...?", variant: "destructive" })` then `toast.success(...)`.',
            '',
            'First call get_page_template({ name: "crud" }), get_component_api({ name: "data-table" }), get_component_api({ name: "dynamic-form" }), and get_guide({ topic: "recipes" }). Validate all output with validate_code.',
          ].join('\n'),
        },
      }],
    }),
  )

  server.registerPrompt(
    'migrate-to-unuy',
    {
      title: 'Migrate UI to UNUY UI',
      description: 'Convert an existing Vue/React/HTML component or old unu-design-system page to UNUY UI without changing behavior.',
      argsSchema: {
        source_code: z.string().describe('Existing component or page source code'),
        source_stack: z.string().optional().describe('e.g. "React + Tailwind", "old unu-design-system Nuxt layer", "copied shadcn-vue"'),
      },
    },
    async ({ source_code, source_stack }) => ({
      messages: [{
        role: 'user',
        content: {
          type: 'text',
          text: [
            `Convert this ${source_stack ?? 'legacy'} UI code to UNUY UI (@unuy/vue v${catalog.version}, Vue 3 <script setup lang="ts">):`,
            '```',
            source_code,
            '```',
            '',
            'Steps:',
            '1. Read get_guide({ topic: "migration" }) for the old→new API table and React→Vue syntax/component map.',
            '2. Map every UI element to an existing UNUY component via search_components and get_component_api.',
            '3. Replace all hardcoded colors, gradients, and shadows with UNUY tokens (get_design_tokens).',
            '4. Preserve all props, emits, data fetching, and behavior. Keep UI copy in Indonesian.',
            '5. Run validate_code on the converted SFC and fix all errors.',
          ].join('\n'),
        },
      }],
    }),
  )

  return server
}
