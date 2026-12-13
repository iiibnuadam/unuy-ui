// Extracts the UNUY UI catalog (component APIs, tokens, docs examples, templates) from the monorepo
// into dist/generated/catalog.json (published) and src/generated/catalog.json (used by tests).
//
// Usage:
//   node scripts/build-data.mjs           one-shot extraction (runs after tsc in `pnpm build`)
//   node scripts/build-data.mjs --watch   watch components, blocks, tokens, docs, templates, and skill; rebuild on change
import { existsSync, mkdirSync, readdirSync, watch, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { extractCatalog } from '../dist/extractor/index.js'

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(pkgDir, '../..')
const watchMode = process.argv.includes('--watch')

let lastCounts
async function generate() {
  const started = performance.now()
  const catalog = await extractCatalog({ repoRoot })
  const json = JSON.stringify(catalog, null, 2) + '\n'

  for (const outDir of [path.join(pkgDir, 'dist/generated'), path.join(pkgDir, 'src/generated')]) {
    mkdirSync(outDir, { recursive: true })
    writeFileSync(path.join(outDir, 'catalog.json'), json)
  }

  const compCount = catalog.entries.reduce((n, e) => n + e.components.length, 0)
  const propCount = catalog.entries.reduce((n, e) => n + e.components.reduce((m, c) => m + c.props.length, 0), 0)
  const counts = {
    entries: catalog.entries.length,
    components: compCount,
    props: propCount,
    colors: catalog.tokens.colors.length,
    templates: catalog.templates.length,
    starters: catalog.starters.length,
  }
  const diff = lastCounts
    ? Object.entries(counts).filter(([k, v]) => lastCounts[k] !== v).map(([k, v]) => `${k}: ${lastCounts[k]} → ${v}`)
    : []
  lastCounts = counts
  const ms = Math.round(performance.now() - started)
  const summary = `${catalog.entries.length} entries, ${compCount} components, ${propCount} props, ${catalog.tokens.colors.length} color tokens, ${catalog.templates.length} page templates`
  console.log(`build-data: v${catalog.version} — ${summary} (${ms} ms)${diff.length ? `\n  changed: ${diff.join(', ')}` : ''}`)
  return catalog
}

const IGNORED_DIRS = new Set(['node_modules', '.nuxt', '.output', 'dist', '.git', '.vitepress', 'generated', '.cache'])
const WATCHED_EXT = /\.(vue|ts|css|md|mjs|json)$/

function* subdirs(dir) {
  yield dir
  let entries = []
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const e of entries) {
    if (!e.isDirectory() || IGNORED_DIRS.has(e.name) || e.name.startsWith('.')) continue
    yield* subdirs(path.join(dir, e.name))
  }
}

function watchDir(dir, onEvent) {
  try {
    return [watch(dir, { recursive: true }, onEvent)]
  } catch {
    return [...subdirs(dir)].map(sub => watch(sub, onEvent))
  }
}

await generate()

if (watchMode) {
  const targets = [
    'packages/vue/src',
    'packages/tokens/theme.css',
    'apps/docs/components',
    'apps/docs/blocks',
    'apps/docs/guide',
    'apps/docs/foundations',
    'apps/docs/examples',
    'apps/docs/scripts',
    'skills/unuy-ui',
    'templates',
  ].map(p => path.join(repoRoot, p)).filter(p => existsSync(p))

  let timer
  let running = false
  let queued = false
  const schedule = (file) => {
    clearTimeout(timer)
    timer = setTimeout(async () => {
      if (running) {
        queued = true
        return
      }
      running = true
      try {
        await generate()
        console.log(`watching: ${file ? `last change ${file}` : 'ready'} — Ctrl+C to stop`)
      } catch (err) {
        console.error('build-data error:', err instanceof Error ? err.message : err)
      } finally {
        running = false
        if (queued) {
          queued = false
          schedule()
        }
      }
    }, 300)
  }

  const watchers = []
  for (const target of targets) {
    const onEvent = (_event, filename) => {
      const rel = filename ? String(filename) : ''
      if (rel.split(/[\\/]/).some(part => IGNORED_DIRS.has(part) || part.startsWith('.'))) return
      if (rel && !WATCHED_EXT.test(rel)) return
      schedule(rel || path.basename(target))
    }
    watchers.push(...watchDir(target, onEvent))
  }
  console.log(`watching: ${targets.length} paths (components, blocks, tokens, docs, examples, skill, starters)`)
}
