// Writes llms.txt (index) and llms-full.txt (all docs) into the built site, from the markdown sources.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const out = join(root, '.vitepress/dist')
const site = process.env.DOCS_URL ?? 'https://iiibnuadam.github.io/unuy-ui'
const order = ['guide', 'foundations', 'components', 'blocks', 'templates']

const files = order.flatMap(function walk(dir) {
  return readdirSync(join(root, dir)).sort().flatMap((f) => {
    const p = join(dir, f)
    return statSync(join(root, p)).isDirectory() ? walk(p) : f.endsWith('.md') ? [p] : []
  })
})

const clean = s => s.replace(/^---[\s\S]*?---\n/, '').replace(/<script[\s\S]*?<\/script>\n?/g, '').replace(/<Demo[\s\S]*?<\/Demo>\n?/g, '').replace(/<Demo[^>]*\/>\n?/g, '')
const titleOf = s => (s.match(/^#\s+(.+)$/m)?.[1] ?? '').trim()

const docs = files.map(f => ({ f, text: clean(readFileSync(join(root, f), 'utf8')) }))
const url = f => `${site}/${f.replace(/\.md$/, '').replace(/index$/, '')}`

writeFileSync(join(out, 'llms.txt'), `# UNUY UI

> Vue 3 & Nuxt UI framework for Universitas Nahdlatul Ulama Yogyakarta: shadcn-vue + reka-ui tuned to the UNU design system. npm: @unuy/vue (components, blocks, Nuxt module) and @unuy/tokens (Tailwind v4 theme).

Full text of every page: ${site}/llms-full.txt

${order.map(sec => `## ${sec}\n\n${docs.filter(d => d.f.startsWith(sec)).map(d => `- [${titleOf(d.text) || d.f}](${url(d.f)})`).join('\n')}`).join('\n\n')}
`)
writeFileSync(join(out, 'llms-full.txt'), docs.map(d => `<!-- ${relative(root, join(root, d.f))} -->\n${d.text.trim()}`).join('\n\n---\n\n') + '\n')
console.log(`gen-llms: ${docs.length} pages`)
