import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import type {
  Catalog,
  ComponentEntry,
  ComponentGroup,
  ComposableMeta,
  TypeAliasMeta,
  VariantSetMeta,
} from '../types.js'
import { extractCvaFromSource } from './cva.js'
import {
  extractReachFor,
  extractStarters,
  extractTemplates,
  loadCategories,
  parseComponentDoc,
  readIfExists,
  useCasesForComponent,
} from './docs.js'
import { cleanTypeText, createVueProgram, extractVueFile, type VueProgram } from './sfc.js'
import { extractTokens } from './tokens.js'

function walkFiles(dir: string, ext: RegExp): string[] {
  if (!fs.existsSync(dir)) return []
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkFiles(full, ext))
    else if (ext.test(entry.name)) out.push(full)
  }
  return out
}

function resolveAlias(checker: ts.TypeChecker, sym: ts.Symbol | undefined): ts.Symbol | undefined {
  if (!sym) return undefined
  return (sym.flags & ts.SymbolFlags.Alias) !== 0 ? checker.getAliasedSymbol(sym) : sym
}

function extractFromTsFile(vp: VueProgram, file: string): {
  composables: ComposableMeta[]
  types: TypeAliasMeta[]
  variants: VariantSetMeta[]
  componentExports: { name: string; target: string }[]
} {
  const sf = vp.program.getSourceFile(file)
  if (!sf) return { composables: [], types: [], variants: [], componentExports: [] }
  const checker = vp.checker
  const composables: ComposableMeta[] = []
  const types: TypeAliasMeta[] = []
  const componentExports: { name: string; target: string }[] = []

  const pushComposable = (name: string, sym: ts.Symbol | undefined, fallbackDecl: ts.Node, sourceLabel: string) => {
    if (composables.some(x => x.name === name)) return
    const target = resolveAlias(checker, sym)
    const decl = target?.valueDeclaration ?? target?.declarations?.[0] ?? fallbackDecl
    const t = target ? checker.getTypeOfSymbolAtLocation(target, decl) : undefined
    const signature = t ? `const ${name}: ${cleanTypeText(checker.typeToString(t))}` : fallbackDecl.getText(sf)
    const description = target ? ts.displayPartsToString(target.getDocumentationComment(checker)).trim() : undefined
    const c: ComposableMeta = { name, signature, file: sourceLabel }
    if (description) c.description = description
    composables.push(c)
  }

  const pushType = (name: string, sym: ts.Symbol | undefined) => {
    if (types.some(t => t.name === name)) return
    const target = resolveAlias(checker, sym)
    const decl = target?.declarations?.[0]
    if (!target || !decl || (!ts.isInterfaceDeclaration(decl) && !ts.isTypeAliasDeclaration(decl))) return
    const def: TypeAliasMeta = {
      name,
      kind: ts.isInterfaceDeclaration(decl) ? 'interface' : 'type',
      definition: decl.getText(decl.getSourceFile()).replace(/\s*\n\s*/g, '\n'),
    }
    const doc = ts.displayPartsToString(target.getDocumentationComment(checker)).trim()
    if (doc) def.description = doc
    types.push(def)
  }

  for (const stmt of sf.statements) {
    const exported = ts.canHaveModifiers(stmt) && ts.getModifiers(stmt)?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)
    if (ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) {
      if (exported) pushType(stmt.name.text, checker.getSymbolAtLocation(stmt.name))
    } else if (exported && ts.isFunctionDeclaration(stmt) && stmt.name && /^use[A-Z]/.test(stmt.name.text)) {
      const name = stmt.name.text
      const sym = checker.getSymbolAtLocation(stmt.name)
      const sig = sym ? cleanTypeText(checker.typeToString(checker.getDeclaredTypeOfSymbol(sym))) : stmt.getText(sf)
      const description = sym ? ts.displayPartsToString(sym.getDocumentationComment(checker)).trim() : undefined
      const c: ComposableMeta = { name, signature: `function ${name}${sig.startsWith('(') ? sig : `: ${sig}`}`, file: path.basename(file) }
      if (description) c.description = description
      composables.push(c)
    } else if (exported && ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name)) continue
        const name = decl.name.text
        if (/^use[A-Z]/.test(name) || name === 'toast') {
          pushComposable(name, checker.getSymbolAtLocation(decl.name), decl, path.basename(file))
        }
      }
    } else if (ts.isExportDeclaration(stmt) && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
      const mod = stmt.moduleSpecifier && ts.isStringLiteral(stmt.moduleSpecifier) ? stmt.moduleSpecifier.text : undefined
      if (!mod) continue
      for (const el of stmt.exportClause.elements) {
        const name = el.name.text
        const isTypeOnly = el.isTypeOnly || !!stmt.isTypeOnly
        if (mod.endsWith('.vue')) {
          if (!isTypeOnly) componentExports.push({ name, target: path.resolve(path.dirname(file), mod) })
          continue
        }
        const sym = checker.getSymbolAtLocation(el.name)
        if (!isTypeOnly && (name === 'toast' || /^use[A-Z]/.test(name))) {
          const target = resolveAlias(checker, sym)
          const declFile = target?.declarations?.[0]?.getSourceFile().fileName
          const label = declFile && !declFile.includes('node_modules') ? path.basename(declFile) : `${mod} (re-export)`
          pushComposable(name, sym, el, label)
        } else {
          pushType(name, sym)
        }
      }
    }
  }

  const variants = extractCvaFromSource(sf)
  for (const v of variants) {
    for (const [group, meta] of Object.entries(v.variants)) {
      types.push({
        name: `${v.exportName}.${group}`,
        kind: 'type',
        definition: `type ${group} = ${meta.values.map(x => `'${x}'`).join(' | ')}${meta.default ? ` // default: '${meta.default}'` : ''}`,
      })
    }
  }

  return { composables, types, variants, componentExports }
}

export interface ExtractOptions {
  /** Repository root containing `packages/`, `apps/`, `skills/`, `templates/`. */
  repoRoot: string
}

export async function extractCatalog(options: ExtractOptions): Promise<Catalog> {
  const { repoRoot } = options
  const vuePkgDir = path.join(repoRoot, 'packages/vue')
  const vueSrc = path.join(vuePkgDir, 'src')
  const componentsRoot = path.join(vueSrc, 'components')
  const pkg = JSON.parse(fs.readFileSync(path.join(vuePkgDir, 'package.json'), 'utf8'))

  const allFiles = walkFiles(vueSrc, /\.(vue|ts)$/)
  const vp = createVueProgram(vueSrc, allFiles)
  const categories = await loadCategories(repoRoot)
  const categoryOf = Object.fromEntries(Object.entries(categories).flatMap(([cat, names]) => names.map(n => [n, cat])))

  const skillRefs = path.join(repoRoot, 'skills/unuy-ui/references')
  const docsDir = path.join(repoRoot, 'apps/docs')
  const reachFor = extractReachFor(readIfExists(path.join(skillRefs, 'components.md')) ?? '')

  const entries: ComponentEntry[] = []
  for (const group of ['ui', 'blocks'] as ComponentGroup[]) {
    const groupDir = path.join(componentsRoot, group)
    if (!fs.existsSync(groupDir)) continue
    for (const name of fs.readdirSync(groupDir).sort()) {
      const entryDir = path.join(groupDir, name)
      const indexFile = path.join(entryDir, 'index.ts')
      if (!fs.statSync(entryDir).isDirectory() || !fs.existsSync(indexFile)) continue

      const tsFiles = fs.readdirSync(entryDir).filter(f => f.endsWith('.ts')).map(f => path.join(entryDir, f))
      const components: ComponentEntry['components'] = []
      const composables: ComposableMeta[] = []
      const types: TypeAliasMeta[] = []
      const variants: VariantSetMeta[] = []

      const parsed = tsFiles.map(f => extractFromTsFile(vp, f))
      for (const p of parsed) {
        for (const c of p.composables) if (!composables.some(x => x.name === c.name)) composables.push(c)
        for (const t of p.types) if (!types.some(x => x.name === t.name)) types.push(t)
        variants.push(...p.variants)
      }
      const indexParsed = parsed[tsFiles.indexOf(indexFile)] ?? parsed[0]!
      for (const exp of indexParsed.componentExports) {
        if (!fs.existsSync(exp.target)) continue
        const { component, types: sfcTypes } = extractVueFile(vp, exp.target, componentsRoot, exp.name)
        components.push(component)
        for (const t of sfcTypes) if (!types.some(x => x.name === t.name)) types.push(t)
      }

      for (const v of variants) {
        for (const comp of components) {
          for (const prop of comp.props) {
            if (!prop.default && v.variants[prop.name]?.default) prop.default = v.variants[prop.name]!.default
          }
        }
      }

      const importPath = group === 'ui' ? `@unuy/vue/${name}` : `@unuy/vue/blocks/${name}`
      const docFile = group === 'ui'
        ? path.join(docsDir, 'components', `${name}.md`)
        : path.join(docsDir, 'blocks', `${name}.md`)
      const doc = parseComponentDoc(readIfExists(docFile), path.relative(repoRoot, docFile))
      const useFor = useCasesForComponent(components.map(c => c.name), reachFor)
      const description = doc.description ?? useFor[0] ?? `${name} component`

      const entry: ComponentEntry = {
        name,
        group,
        importPath,
        description,
        useFor,
        docsUrl: `https://iiibnuadam.github.io/unuy-ui/${group === 'ui' ? 'components' : 'blocks'}/${name}`,
        components,
        composables,
        types,
        variants,
        examples: doc.examples,
        notes: doc.notes,
      }
      if (categoryOf[name]) entry.category = categoryOf[name]
      entries.push(entry)
    }
  }

  const themingRaw = readIfExists(path.join(docsDir, 'guide/theming.md')) ?? ''
  const convertRaw = readIfExists(path.join(docsDir, 'guide/convert-from-react.md')) ?? ''
  const migrateRaw = readIfExists(path.join(docsDir, 'guide/migrate-from-layer.md')) ?? ''

  return {
    version: pkg.version,
    generatedAt: new Date().toISOString(),
    categories,
    reachFor,
    entries,
    tokens: extractTokens(readIfExists(path.join(repoRoot, 'packages/tokens/theme.css')) ?? ''),
    designRules: readIfExists(path.join(skillRefs, 'design-rules.md')) ?? '',
    themingGuide: themingRaw,
    recipes: readIfExists(path.join(skillRefs, 'recipes.md')) ?? '',
    migrationGuide: [migrateRaw, convertRaw].filter(Boolean).join('\n\n---\n\n'),
    convertFromReactGuide: convertRaw,
    startersGuide: readIfExists(path.join(docsDir, 'guide/starters.md')) ?? '',
    installationGuide: readIfExists(path.join(docsDir, 'guide/installation.md')) ?? '',
    seoAudit: readIfExists(path.join(skillRefs, 'seo/audit.md')) ?? '',
    templates: extractTemplates(path.join(docsDir, 'examples')),
    starters: extractStarters(path.join(repoRoot, 'templates')),
  }
}

export * from './cva.js'
export * from './docs.js'
export * from './sfc.js'
export * from './tokens.js'
