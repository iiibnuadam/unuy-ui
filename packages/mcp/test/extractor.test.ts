import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { extractCatalog, loadCatalog } from '../src/index.js'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')

describe('extractCatalog', () => {
  it('extracts every component entry from the monorepo', async () => {
    const catalog = await extractCatalog({ repoRoot })
    expect(catalog.entries.length).toBeGreaterThanOrEqual(100)
    expect(catalog.version).toMatch(/^\d+\.\d+\.\d+$/)
    const totalComponents = catalog.entries.reduce((n, e) => n + e.components.length, 0)
    expect(totalComponents).toBeGreaterThan(400)
  })

  it('resolves CVA unions, defaults, JSDoc, and inherited reka-ui props on Button', () => {
    const catalog = loadCatalog()
    const button = catalog.entries.find(e => e.name === 'button' && e.group === 'ui')!
    expect(button.importPath).toBe('@unuy/vue/button')
    const btn = button.components.find(c => c.name === 'Button')!
    const variant = btn.props.find(p => p.name === 'variant')!
    expect(variant.values).toEqual(expect.arrayContaining(['default', 'destructive', 'outline', 'gold', 'success']))
    expect(variant.default).toBe('default')
    expect(variant.optional).toBe(true)
    expect(variant.type).not.toContain('undefined')

    const loading = btn.props.find(p => p.name === 'loading')!
    expect(loading.type).toBe('boolean')
    expect(loading.values).toBeUndefined()
    expect(loading.description).toContain('spinner')

    const asChild = btn.props.find(p => p.name === 'asChild')!
    expect(asChild.inherited).toBe(true)
    expect(btn.slots.some(s => s.name === 'default')).toBe(true)
  })

  it('extracts generic DataTable props, v-models, typed emits, and slots', () => {
    const catalog = loadCatalog()
    const entry = catalog.entries.find(e => e.name === 'data-table')!
    const dt = entry.components[0]!
    expect(dt.generic).toBe('TData')
    expect(dt.props.find(p => p.name === 'columns')?.optional).toBe(false)
    expect(dt.props.find(p => p.name === 'data')?.optional).toBe(false)
    expect(dt.props.find(p => p.name === 'error')?.description).toContain('retry')

    const pageSize = dt.models.find(m => m.name === 'pageSize')!
    expect(pageSize.directive).toBe('v-model:page-size')
    expect(pageSize.type).toBe('number')
    expect(pageSize.default).toBe('10')
    expect(dt.models.map(m => m.directive)).toEqual(expect.arrayContaining(['v-model:page', 'v-model:selection', 'v-model:column-visibility']))

    const rowClick = dt.emits.find(e => e.name === 'rowClick')!
    expect(rowClick.listener).toBe('@row-click')
    expect(rowClick.payload).toEqual(['row: TData'])
    expect(dt.slots.map(s => s.name)).toContain('empty')
  })

  it('extracts composables and exported interfaces from confirm-dialog and blocks/table', () => {
    const catalog = loadCatalog()
    const confirm = catalog.entries.find(e => e.name === 'confirm-dialog')!
    expect(confirm.composables.some(c => c.name === 'useConfirm')).toBe(true)
    expect(confirm.types.some(t => t.name === 'ConfirmOptions' && t.definition.includes('variant'))).toBe(true)

    const tableBlock = catalog.entries.find(e => e.name === 'table' && e.group === 'blocks')!
    expect(tableBlock.importPath).toBe('@unuy/vue/blocks/table')
    expect(tableBlock.components.map(c => c.name)).toEqual(expect.arrayContaining(['TableStats', 'TableToolbar']))
    expect(tableBlock.types.some(t => t.name === 'TableStat')).toBe(true)
  })

  it('uses exported names for renamed components and extracts re-exported toast', () => {
    const catalog = loadCatalog()
    const sonner = catalog.entries.find(e => e.name === 'sonner')!
    expect(sonner.components[0]!.name).toBe('Toaster')
    expect(sonner.components[0]!.tag).toBe('UiToaster')
    expect(sonner.composables.some(c => c.name === 'toast')).toBe(true)
  })

  it('extracts design tokens, page templates, and starter guides', () => {
    const catalog = loadCatalog()
    const primary = catalog.tokens.colors.find(c => c.name === 'primary')!
    expect(primary.resolvedLight).toBe('#15803d')
    expect(primary.utilities).toContain('bg-primary')
    expect(catalog.tokens.radius.find(r => r.name === 'lg')?.utility).toBe('rounded-lg')
    expect(catalog.tokens.fonts.find(f => f.name === 'display')?.value).toContain('Philosopher')

    expect(catalog.templates.map(t => t.name)).toEqual(expect.arrayContaining(['crud', 'dashboard', 'table', 'landing', 'campus']))
    expect(catalog.starters.map(s => s.name)).toEqual(expect.arrayContaining(['nuxt-starter', 'vue-starter', 'nuxt-landing', 'nuxt-cms']))
    expect(catalog.reachFor.length).toBeGreaterThan(20)
  })
})
