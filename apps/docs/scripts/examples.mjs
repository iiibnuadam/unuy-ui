// Parses a component page (components/<name>.md) into its examples. Used by the docs
// (Preview/Code tabs, story links) and by apps/storybook (one story per example).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { categoryOf } from './categories.mjs'

export const manifest = JSON.parse(readFileSync(new URL('../../../packages/vue/src/manifest.json', import.meta.url), 'utf8'))
export const title = name => name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
const kebab = s => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

// Same rules as Storybook's sanitize(): "Form & Input/Button" → "form-input-button".
const sanitize = s => s.toLowerCase().replace(/[ ’–—―′¿'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '')
export const storyTitle = name => `${categoryOf[name]}/${title(name)}`
export const storyId = (name, story) => `${sanitize(storyTitle(name))}--${sanitize(story)}`

// <Demo …>…</Demo> or <Demo … />, plus the ```vue fence that follows it (its "Code").
const DEMO = /<Demo\b([^>]*?)(?:\/>|>([\s\S]*?)<\/Demo>)(\s*\n```vue\n[\s\S]*?\n```)?/g

/** Index of the `>` that closes the tag starting at `i`, skipping quoted attribute values. */
function tagEnd(s, i) {
  let q = ''
  for (; i < s.length; i++) {
    const c = s[i]
    if (q) { if (c === q) q = '' }
    else if (c === '"' || c === '\'') q = c
    else if (c === '>') return i
  }
  return -1
}

/** End (exclusive) of the element whose opening tag `<tag` starts at `start`. */
function elementEnd(tpl, start, tag) {
  const re = new RegExp(`<${tag}(?=[\\s/>])|</${tag}>`, 'g')
  re.lastIndex = start
  let depth = 0
  for (let m; (m = re.exec(tpl));) {
    if (m[0].startsWith('</')) { if (--depth === 0) return re.lastIndex }
    else {
      const end = tagEnd(tpl, m.index)
      if (tpl[end - 1] === '/') { if (depth === 0) return end + 1 }
      else depth++
      re.lastIndex = end
    }
  }
  return -1
}

/**
 * The first <UiX> element in `tpl` with v-bind="args" on its opening tag, kept inside its
 * outermost component ancestor (Tooltip needs TooltipProvider, FormItem needs FormField…).
 */
export function playgroundElement(tpl, tag) {
  const start = tpl.search(new RegExp(`<${tag}(?=[\\s/>])`))
  if (start < 0) return null
  let from = start, to = elementEnd(tpl, start, tag)
  for (const m of tpl.slice(0, start).matchAll(/<([A-Z]\w*)(?=[\s/>])/g)) {
    const end = elementEnd(tpl, m.index, m[1])
    if (end > start) { from = m.index; to = end; break }
  }
  if (to < 0) return null
  const open = tagEnd(tpl, start)
  const self = tpl[open - 1] === '/'
  const withArgs = `${tpl.slice(from, self ? open - 1 : open).trimEnd()} v-bind="args"${self ? ' />' : '>'}${tpl.slice(open + 1, to)}`
  return withArgs
}

// Variant options per prop, read from the source: cva `variants: { size: { sm, lg } }` and
// union-literal props (`appearance?: 'soft' | 'solid'`). Only props the main component declares.
const lib = new URL('../../../packages/vue/src/components/ui/', import.meta.url)
function block(s, open) { // text between the `{` at `open` and its matching `}`
  let depth = 0, q = ''
  for (let i = open; i < s.length; i++) {
    const c = s[i]
    if (q) { if (c === q && s[i - 1] !== '\\') q = ''; continue }
    if (c === '"' || c === '\'' || c === '`') q = c
    else if (c === '{') depth++
    else if (c === '}' && --depth === 0) return s.slice(open + 1, i)
  }
  return ''
}
function topKeys(body) { // keys at depth 0 of an object literal body
  const keys = []
  let depth = 0, q = '', start = 0
  for (let i = 0; i <= body.length; i++) {
    const c = body[i]
    if (q) { if (c === q && body[i - 1] !== '\\') q = ''; continue }
    if (c === '"' || c === '\'' || c === '`') q = c
    else if (c === '{' || c === '[' || c === '(') depth++
    else if (c === '}' || c === ']' || c === ')') depth--
    else if ((c === ',' || i === body.length) && depth === 0) {
      const part = body.slice(start, i).replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
      const k = part.match(/^\s*(?:"([^"]+)"|'([^']+)'|([\w-]+))\s*:/)
      if (k) keys.push({ key: k[1] ?? k[2] ?? k[3], value: part.slice(part.indexOf(':') + 1).trim() })
      start = i + 1
    }
  }
  return keys
}
export function variantOptions(name, component) {
  const dir = new URL(`${name}/`, lib)
  if (!existsSync(dir)) return {}
  const files = Object.fromEntries(readdirSync(dir).filter(f => /\.(vue|ts)$/.test(f)).map(f => [f, readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')]))
  const main = files[`${component}.vue`] ?? ''
  const props = main.match(/defineProps<([\s\S]*?)>\(\)/)?.[1] ?? main.match(/interface \w*Props[^{]*\{([\s\S]*?)\n\}/)?.[1] ?? ''
  const declared = key => new RegExp(`\\b${key}\\??\\s*:`).test(props) || /VariantProps|Variants\[/.test(props) || /VariantProps|Variants\[/.test(main)
  const out = {}
  for (const src of Object.values(files)) {
    for (const m of src.matchAll(/variants:\s*\{/g)) {
      for (const { key, value } of topKeys(block(src, m.index + m[0].length - 1))) {
        if (!value.startsWith('{') || !declared(key)) continue
        const opts = topKeys(block(value, 0)).map(k => k.key)
        if (opts.length > 1) out[key] = opts
      }
    }
  }
  for (const m of props.matchAll(/(\w+)\??\s*:\s*((?:'[\w-]+'\s*\|\s*)+'[\w-]+')/g))
    out[m[1]] ??= [...m[2].matchAll(/'([\w-]+)'/g)].map(x => x[1])
  return out
}

export function parsePage(name, md) {
  const entry = manifest.find(e => e.name === name && e.group === 'ui')
  const script = md.match(/^<script setup>\n([\s\S]*?)\n<\/script>/m)?.[1] ?? ''
  const demos = [...md.matchAll(DEMO)].map(m => ({ attrs: m[1], template: m[2]?.trim() ?? null, code: m[3]?.trim() ?? null }))
  const inline = demos.filter(d => d.template)
  let playground = null
  if (entry && inline.length) {
    for (const d of inline) {
      const main = entry.components.find(c => kebab(c) === name) ?? entry.components.map(c => [c, d.template.search(new RegExp(`<Ui${c}(?=[\\s/>])`))]).filter(([, i]) => i >= 0).sort((x, y) => x[1] - y[1])[0]?.[0]
      if (!main) continue
      const el = playgroundElement(d.template, `Ui${main}`)
      if (el) { playground = { component: main, template: el }; break }
    }
  }
  return { entry, script, demos: inline, playground, variants: playground ? variantOptions(name, playground.component) : {} }
}

/** Rewrites a component page for VitePress: code fences go into <Demo>'s code slot, demos get a story id. */
export function transformPage(name, md, lang = 'en') {
  if (!categoryOf[name]) return md
  const { playground, variants } = parsePage(name, md)
  let n = 0
  let out = md.replace(DEMO, (all, attrs, inner, code) => {
    if (inner === undefined) return all
    const story = storyId(name, `Contoh ${++n}`)
    const slot = code ? `\n<template #code>\n\n${code.trim()}\n\n</template>` : ''
    return `<Demo${attrs} story="${story}">${inner}${slot}\n</Demo>`
  })
  if (playground) {
    const c = `\`Ui${playground.component}\``
    const t = lang === 'id'
      ? { all: 'Semua varian', allText: `Setiap nilai prop varian ${c}, dirender dari Storybook.`, play: `Coba semua props ${c} lewat panel **Controls** di bawah (Storybook).` }
      : { all: 'All variants', allText: `Every value of each ${c} variant prop, rendered from Storybook.`, play: `Try every ${c} prop in the **Controls** panel below (Storybook).` }
    const grid = Object.keys(variants).length ? `## ${t.all}\n\n${t.allText}\n\n<StorybookEmbed story="${storyId(name, 'Semua Varian')}" canvas />\n\n` : ''
    const section = grid + `## Playground\n\n${t.play}\n\n<StorybookEmbed story="${storyId(name, 'Playground')}" />\n\n`
    out = /\n## Import\n/.test(out) ? out.replace(/\n## Import\n/, `\n${section}## Import\n`) : `${out.trimEnd()}\n\n${section}`
  }
  return out
}
