// Builds components/index.md + components/sidebar.json from @unuy/vue's manifest.
// Components with a hand-written page in components/<name>.md link there; shadcn-vue
// primitives without one link to the shadcn-vue docs (same API).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import base1 from './base-docs.mjs'
import base2 from './base-docs-2.mjs'
import en from './base-docs-en.mjs'
import { CATEGORIES, categoryOf } from './categories.mjs'

const manifest = JSON.parse(readFileSync(new URL('../../../packages/vue/src/manifest.json', import.meta.url), 'utf8'))
// Two locales: English at the root, Indonesian under id/.
const LOCALES = { en: '../', id: '../id/' }
const page = (name, lang = 'en') => new URL(`${LOCALES[lang]}components/${name}.md`, import.meta.url)
const title = name => name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')

const ui = manifest.filter(e => e.group === 'ui')
const baseDocs = { ...base1, ...base2 }
const GEN = '<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->'

// Write a page for every base component (overwrites only pages this script made).
const T = {
  en: { imp: 'Nuxt: auto-imported, just use the `Ui*` tags. Vue:', comps: 'Components', api: (t, n) => `The full API (props, events, slots) is the same as [shadcn-vue ${t}](https://www.shadcn-vue.com/docs/components/${n}); styles already use the UNU tokens.` },
  id: { imp: 'Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:', comps: 'Komponen', api: (t, n) => `API lengkap (props, events, slots) sama dengan [shadcn-vue ${t}](https://www.shadcn-vue.com/docs/components/${n}); style sudah memakai token UNU.` },
}
for (const lang of Object.keys(LOCALES)) for (const e of ui) {
  const doc = baseDocs[e.name]
  if (!doc) continue
  const file = page(e.name, lang)
  if (existsSync(file) && !readFileSync(file, 'utf8').startsWith(GEN)) continue
  if (lang === 'en' && !en[e.name]) throw new Error(`gen-docs: add an English description for ${e.name} in base-docs-en.mjs`)
  // Indonesian pages link to the Indonesian blocks/guide pages.
  const loc = s => (lang === 'id' ? s?.replace(/\]\(\/(blocks|guide|components|foundations|templates)\//g, '](/id/$1/') : s)
  const d = loc(lang === 'en' ? en[e.name].d : doc.d)
  const note = loc(lang === 'en' ? en[e.name].note : doc.note)
  const used = e.components.filter(c => new RegExp(`<Ui${c}[\\s/>]`).test(doc.demo))
  const md = [
    GEN,
    '',
    `# ${title(e.name)}`,
    '',
    d,
    '',
    doc.s && doc.live !== false ? `<script setup>\n${doc.s}\n</script>\n` : '',
    doc.live === false ? '' : `<Demo${doc.center ? ' center' : ''}>\n${doc.demo}\n</Demo>\n`,
    '```vue',
    ...(doc.s ? ['<script setup lang="ts">', doc.s, '</script>', '', '<template>', doc.demo, '</template>'] : [doc.demo]),
    '```',
    '',
    note ?? '',
    '',
    '## Import',
    '',
    T[lang].imp,
    '',
    '```ts',
    `import { ${(used.length ? used : e.components).map(c => c).join(', ')} } from '@unuy/vue/${e.name}'`,
    '```',
    '',
    `${T[lang].comps}: ${e.components.map(c => `\`Ui${c}\``).join(', ')}${e.composables.length ? ` · composable: ${e.composables.map(c => `\`${c}\``).join(', ')}` : ''}`,
    '',
    T[lang].api(title(e.name), e.name),
    '',
  ].join('\n').replace(/\n{3,}/g, '\n\n')
  writeFileSync(file, md)
}

const missing = ui.filter(e => !categoryOf[e.name]).map(e => e.name)
if (missing.length) throw new Error(`gen-docs: tambahkan kategori untuk ${missing.join(', ')} di CATEGORIES`)
const groups = Object.keys(CATEGORIES).map(c => ({ c, items: ui.filter(e => categoryOf[e.name] === c).sort((a, b) => a.name.localeCompare(b.name)) }))

const I = {
  en: { all: 'All components', comp: 'Component', intro: n => `${n} components, grouped by purpose. Nuxt: auto-imported with the \`Ui\` prefix. Vue: \`import { Button } from '@unuy/vue/button'\`.`, sb: 'Every page has **Preview / Code** examples, a Desktop / Tablet / Mobile switch and a Storybook **Playground** to try the props. Open [Storybook](/storybook/index.html){target="_blank"} for every story.', label: 'Components' },
  id: { all: 'Semua komponen', comp: 'Komponen', intro: n => `${n} komponen, dikelompokkan per fungsi. Nuxt: auto-import dengan prefix \`Ui\`. Vue: \`import { Button } from '@unuy/vue/button'\`.`, sb: 'Setiap halaman punya contoh **Preview / Code**, mode layar Desktop / Tablet / Mobile, dan **Playground** Storybook untuk mencoba props. Buka [Storybook](/storybook/index.html){target="_blank"} untuk semua story.', label: 'Komponen' },
}
for (const [lang, dir] of Object.entries(LOCALES)) {
  const t = I[lang], p = lang === 'en' ? '' : `/${lang}`
  const row = e => {
    const link = existsSync(page(e.name, lang)) ? `[${title(e.name)}](./${e.name})` : `[${title(e.name)}](https://www.shadcn-vue.com/docs/components/${e.name})`
    return `| ${link} | \`@unuy/vue/${e.path}\` | ${e.components.map(c => `\`Ui${c}\``).slice(0, 4).join(', ')}${e.components.length > 4 ? ` +${e.components.length - 4}` : ''} |`
  }
  const md = `---
title: ${t.all}
---

<!-- AUTO-GENERATED by scripts/gen-docs.mjs -->

# ${t.all}

${t.intro(ui.length)}

${t.sb}

${groups.map(g => `## ${g.c}

| ${t.comp} | Import | Tag |
|---|---|---|
${g.items.map(row).join('\n')}
`).join('\n')}
## Blocks

| Block | Import | Tag |
|---|---|---|
${manifest.filter(e => e.group === 'blocks').map(e => `| [${title(e.name)}](${p}/blocks/${e.name}) | \`@unuy/vue/${e.path}\` | ${e.components.map(c => `\`Ui${c}\``).join(', ')} |`).join('\n')}
`
  writeFileSync(new URL(`${dir}components/index.md`, import.meta.url), md)
  writeFileSync(new URL(`${dir}components/sidebar.json`, import.meta.url), JSON.stringify([
    { text: t.label, items: [{ text: t.all, link: `${p}/components/` }] },
    ...groups.map(g => ({ text: g.c, collapsed: false, items: g.items.filter(e => existsSync(page(e.name, lang))).map(e => ({ text: title(e.name), link: `${p}/components/${e.name}` })) })),
  ], null, 2) + '\n')
}
console.log(`gen-docs: ${ui.length} components, ${groups.length} categories, ${Object.keys(LOCALES).length} languages`)
