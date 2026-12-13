import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Catalog, ComponentEntry, ComponentGroup, ComponentMeta } from './types.js'
import { extractCatalog } from './extractor/index.js'
import { closestMatch, kebabCase, normalizeComponentName, normalizeEntryName } from './utils.js'

let cached: Catalog | undefined

export function resolveCatalogPath(explicitPath?: string): string {
  const custom = explicitPath ?? process.env.UNUY_MCP_CATALOG
  return custom ? path.resolve(custom) : fileURLToPath(new URL('./generated/catalog.json', import.meta.url))
}

export function loadCatalog(catalogPath?: string): Catalog {
  const custom = catalogPath ?? process.env.UNUY_MCP_CATALOG
  if (!custom && cached) return cached
  const catalog = JSON.parse(fs.readFileSync(resolveCatalogPath(custom), 'utf8')) as Catalog
  if (!custom) cached = catalog
  return catalog
}

export function findMonorepoRoot(startDir = path.dirname(fileURLToPath(import.meta.url))): string | undefined {
  let dir = path.resolve(startDir)
  for (let i = 0; i < 8; i++) {
    if (fs.existsSync(path.join(dir, 'pnpm-workspace.yaml')) && fs.existsSync(path.join(dir, 'packages/vue/src/components'))) {
      return dir
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return undefined
}

/** Extracts the catalog directly from a local unuy-ui checkout instead of the bundled JSON. */
export async function loadLiveCatalog(repoRoot?: string): Promise<Catalog> {
  const root = repoRoot ?? findMonorepoRoot()
  if (!root) throw new Error('Could not find the unuy-ui monorepo root (expected packages/vue/src/components). Pass --repo <path>.')
  cached = await extractCatalog({ repoRoot: root })
  return cached
}

export function findEntry(catalog: Catalog, input: string, group?: ComponentGroup): ComponentEntry | undefined {
  const raw = input.trim().replace(/^@unuy\/vue\//, '')
  if (raw.startsWith('blocks/')) {
    const name = normalizeEntryName(raw)
    return catalog.entries.find(e => e.group === 'blocks' && e.name === name)
  }
  const norm = normalizeEntryName(input)
  if (group) {
    const inGroup = catalog.entries.find(e => e.group === group && e.name === norm)
    if (inGroup) return inGroup
  }
  const comp = findComponent(catalog, input)
  if (comp) return comp.entry
  return catalog.entries.find(e => e.name === norm && e.group === 'ui')
    ?? catalog.entries.find(e => e.name === norm)
}

export function findComponent(
  catalog: Catalog,
  input: string,
): { entry: ComponentEntry; component: ComponentMeta } | undefined {
  const pascal = normalizeComponentName(input)
  for (const entry of catalog.entries) {
    const component = entry.components.find(c => c.name === pascal)
    if (component) return { entry, component }
  }
  return undefined
}

export function suggestEntryName(catalog: Catalog, input: string): string | undefined {
  const names = catalog.entries.map(e => e.group === 'blocks' ? `blocks/${e.name}` : e.name)
  return closestMatch(input.replace(/^Ui/, ''), names, 4)
    ?? closestMatch(normalizeComponentName(input), catalog.entries.flatMap(e => e.components.map(c => c.name)), 3)
}

export interface ScoredEntry {
  entry: ComponentEntry
  score: number
}

export function searchEntries(
  catalog: Catalog,
  query: string,
  options: { group?: ComponentGroup | 'all'; limit?: number } = {},
): ComponentEntry[] {
  const group = options.group ?? 'all'
  const limit = options.limit ?? 10
  const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean)
  const pool = group === 'all' ? catalog.entries : catalog.entries.filter(e => e.group === group)
  if (!terms.length) return pool.slice(0, limit)

  const phrase = query.trim().toLowerCase()
  const scored: ScoredEntry[] = []
  for (const entry of pool) {
    const name = entry.name.toLowerCase()
    const compNames = entry.components.map(c => c.name.toLowerCase())
    const compNamesStr = compNames.join(' ')
    const desc = entry.description.toLowerCase()
    const useFor = entry.useFor.join(' ').toLowerCase()
    const category = (entry.category ?? '').toLowerCase()
    let score = 0
    let matched = 0
    const nameTokens = name.split('-')
    for (const term of terms) {
      let hit = false
      if (name === term || name === normalizeEntryName(term)) { score += 50; hit = true }
      else if (nameTokens.includes(term)) { score += 30; hit = true }
      else if (name.includes(term)) { score += 20; hit = true }
      if (compNames.includes(term)) { score += 30; hit = true }
      else if (compNamesStr.includes(term)) { score += 10; hit = true }
      if (useFor.includes(term)) { score += 20; hit = true }
      if (desc.includes(term)) { score += 4; hit = true }
      if (category.includes(term)) { score += 4; hit = true }
      if (hit) matched++
    }
    if (matched > 1) score += matched * matched * 4
    if (terms.length > 1 && (useFor.includes(phrase) || desc.includes(phrase))) score += 40
    if (score > 0) scored.push({ entry, score })
  }
  scored.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
  return scored.slice(0, limit).map(s => s.entry)
}

export function detectInstalledVueVersion(cwd = process.cwd()): string | undefined {
  let dir = cwd
  for (let i = 0; i < 6; i++) {
    const pkgFile = path.join(dir, 'node_modules/@unuy/vue/package.json')
    if (fs.existsSync(pkgFile)) {
      try {
        return JSON.parse(fs.readFileSync(pkgFile, 'utf8')).version
      } catch {
        return undefined
      }
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return undefined
}

export function entrySummary(entry: ComponentEntry) {
  return {
    name: entry.name,
    group: entry.group,
    category: entry.category,
    importPath: entry.importPath,
    description: entry.description,
    useFor: entry.useFor,
    components: entry.components.map(c => c.tag),
    composables: entry.composables.map(c => c.name),
  }
}

export function toKebabAttr(name: string): string {
  return kebabCase(name)
}
