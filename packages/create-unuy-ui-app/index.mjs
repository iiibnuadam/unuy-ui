#!/usr/bin/env node
// npx create-unuy-ui-app@latest [dir] [--template <name>] [--install | --no-install]
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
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
    install: { type: 'boolean' },
    'no-install': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  },
})

if (opts.help) {
  console.log(`Usage: create-unuy-ui-app [dir] [--template <name>] [--install | --no-install]\n\nTemplates:\n${TEMPLATES.map(t => `  ${t.value.padEnd(14)} ${t.label}`).join('\n')}`)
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

// npm_config_user_agent = "pnpm/10.12.4 npm/? node/v24…" → run install with the tool that ran us
const pm = (process.env.npm_config_user_agent ?? 'npm').split('/')[0]
const install = opts['no-install'] ? false : opts.install ?? cancel(await p.confirm({ message: `Install dependencies dengan ${pm}?` }))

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
pkg.name = basename(target).toLowerCase().replace(/[^a-z0-9-]+/g, '-')
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)
s.stop(`Project dibuat di ${dir}`)

if (install) {
  s.start(`${pm} install`)
  const r = spawnSync(pm, ['install'], { cwd: target, stdio: 'ignore', shell: process.platform === 'win32' })
  s.stop(r.status === 0 ? 'Dependencies terpasang' : `${pm} install gagal, jalankan manual.`, r.status === 0 ? 0 : 1)
}

const run = pm === 'npm' ? 'npm run' : pm
p.note([`cd ${/\s/.test(dir) ? `"${dir}"` : dir}`, ...(install ? [] : [`${pm} install`]), `${run} dev`].join('\n'), 'Langkah berikutnya')
p.outro(template === 'nuxt-landing' ? 'Selamat membangun!' : 'Login demo: email apa saja, password "unu". Baca AGENTS.md untuk struktur project.')
