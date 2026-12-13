#!/usr/bin/env node
// npx create-unuy-ui-app@latest [dir] [--template <name>] [--pm pnpm|npm|yarn|bun] [--install | --no-install] [--i18n | --no-i18n]
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import * as p from '@clack/prompts'
import { downloadTemplate } from 'giget'

const TEMPLATES = [
  { value: 'nuxt-starter', label: 'Dashboard admin (Nuxt)', hint: 'login, CRUD, detail, pengaturan' },
  { value: 'vue-starter', label: 'Dashboard admin (Vue + Vite)', hint: 'sama, tanpa Nuxt' },
  { value: 'nuxt-landing', label: 'Landing page', hint: 'halaman produk + kampus/PMB' },
  { value: 'nuxt-cms', label: 'CMS / portal berita', hint: 'admin + situs publik' },
]
const REPO = 'gh:iiibnuadam/unuy-ui/templates'

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    template: { type: 'string', short: 't' },
    pm: { type: 'string' },
    install: { type: 'boolean' },
    'no-install': { type: 'boolean' },
    i18n: { type: 'boolean' },
    'no-i18n': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  },
})

if (opts.help) {
  console.log(`Usage: create-unuy-ui-app [dir] [--template <name>] [--pm pnpm|npm|yarn|bun] [--install | --no-install] [--i18n | --no-i18n]\n\n  --i18n   nuxt-landing: Indonesia + English (@nuxtjs/i18n)\n\nTemplates:\n${TEMPLATES.map(t => `  ${t.value.padEnd(14)} ${t.label}`).join('\n')}`)
  process.exit(0)
}

const cancel = (v) => {
  if (p.isCancel(v)) {
    p.cancel('Dibatalkan.')
    process.exit(0)
  }
  return v
}

p.intro('UNUY UI')

const dir = positionals[0] ?? cancel(await p.text({
  message: 'Nama folder project?',
  placeholder: 'my-app',
  defaultValue: 'my-app',
  validate: v => (v && existsSync(v) && readdirSync(v).length ? `Folder "${v}" sudah ada dan tidak kosong.` : undefined),
}))
const target = resolve(dir)
if (existsSync(target) && readdirSync(target).length) {
  p.cancel(`Folder "${dir}" sudah ada dan tidak kosong.`)
  process.exit(1)
}

let template = opts.template
if (template && !TEMPLATES.some(t => t.value === template)) {
  p.cancel(`Template "${template}" tidak ada. Pilih: ${TEMPLATES.map(t => t.value).join(', ')}`)
  process.exit(1)
}
template ??= cancel(await p.select({ message: 'Mau bikin apa?', options: TEMPLATES }))

let i18n = false
if (template === 'nuxt-landing') {
  i18n = opts['no-i18n'] ? false : opts.i18n ?? cancel(await p.confirm({ message: 'Dua bahasa (Indonesia + English)?', initialValue: false }))
}

const PMS = ['pnpm', 'npm', 'yarn', 'bun']
// pnpm by default; keep yarn/bun when the user ran us with them (npm_config_user_agent = "bun/1.2 …").
const ranWith = (process.env.npm_config_user_agent ?? '').split('/')[0]
const defaultPm = ['yarn', 'bun'].includes(ranWith) ? ranWith : 'pnpm'
if (opts.pm && !PMS.includes(opts.pm)) {
  p.cancel(`--pm harus salah satu dari: ${PMS.join(', ')}`)
  process.exit(1)
}
let pm = opts.pm ?? defaultPm
let install = !opts['no-install'] && (opts.install ?? undefined)
if (install === undefined) {
  const choice = cancel(await p.select({
    message: 'Install dependencies dengan?',
    initialValue: pm,
    options: [...PMS.map(v => ({ value: v, label: v })), { value: 'skip', label: 'Nanti saja' }],
  }))
  install = choice !== 'skip'
  if (install) pm = choice
}

const s = p.spinner()
s.start(`Mengunduh ${template}`)
try {
  await downloadTemplate(`${REPO}/${template}`, { dir: target, force: true })
}
catch (e) {
  s.stop('Gagal mengunduh template.', 1)
  p.cancel(String(e?.message ?? e))
  process.exit(1)
}
const pkgPath = join(target, 'package.json')
if (!existsSync(pkgPath)) { // giget leaves an empty folder when the template path doesn't exist
  rmSync(target, { recursive: true, force: true })
  s.stop(`Template ${template} tidak ditemukan di GitHub.`, 1)
  p.cancel('Coba versi terbaru: npx create-unuy-ui-app@latest')
  process.exit(1)
}
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
const overlay = join(target, '_bilingual') // nuxt-landing: files that replace the base ones for i18n
if (existsSync(overlay)) {
  if (i18n) {
    cpSync(overlay, target, { recursive: true, force: true })
    pkg.dependencies['@nuxtjs/i18n'] = '^10.8.0'
  }
  rmSync(overlay, { recursive: true, force: true })
}
pkg.name = basename(target).toLowerCase().replace(/[^a-z0-9-]+/g, '-')
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)
s.stop(`Project dibuat di ${dir}`)

if (install) {
  s.start(`${pm} install`)
  const r = spawnSync(pm, ['install'], { cwd: target, stdio: 'ignore', shell: process.platform === 'win32' })
  s.stop(r.status === 0 ? 'Dependencies terpasang' : `${pm} install gagal, jalankan manual.`, r.status === 0 ? 0 : 1)
}

const run = pm === 'npm' || pm === 'bun' ? `${pm} run` : pm
p.note([`cd ${/\s/.test(dir) ? `"${dir}"` : dir}`, ...(install ? [] : [`${pm} install`]), `${run} dev`].join('\n'), 'Langkah berikutnya')
p.outro(template === 'nuxt-landing' ? 'Selamat membangun!' : 'Login demo: email apa saja, password "unu". Baca AGENTS.md untuk struktur project.')
