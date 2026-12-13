// Extracts the UNUY UI catalog (component APIs, tokens, docs examples, templates) from the monorepo
// into dist/generated/catalog.json (published) and src/generated/catalog.json (used by tests).
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { extractCatalog } from '../dist/extractor/index.js'

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(pkgDir, '../..')

const started = performance.now()
const catalog = await extractCatalog({ repoRoot })
const json = JSON.stringify(catalog, null, 2) + '\n'

for (const outDir of [path.join(pkgDir, 'dist/generated'), path.join(pkgDir, 'src/generated')]) {
  mkdirSync(outDir, { recursive: true })
  writeFileSync(path.join(outDir, 'catalog.json'), json)
}

const ms = Math.round(performance.now() - started)
const compCount = catalog.entries.reduce((n, e) => n + e.components.length, 0)
const propCount = catalog.entries.reduce((n, e) => n + e.components.reduce((m, c) => m + c.props.length, 0), 0)
console.log(`build-data: v${catalog.version} — ${catalog.entries.length} entries, ${compCount} components, ${propCount} props, ${catalog.tokens.colors.length} color tokens, ${catalog.templates.length} page templates (${ms} ms)`)
