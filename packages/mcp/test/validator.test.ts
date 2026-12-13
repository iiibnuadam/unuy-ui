import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { loadCatalog, validateCode } from '../src/index.js'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const catalog = loadCatalog()

function rulesOf(code: string) {
  const res = validateCode(catalog, code)
  return { res, rules: res.issues.map(i => i.rule) }
}

describe('validateCode', () => {
  it('accepts a clean UNUY CRUD snippet', () => {
    const { res } = rulesOf(`<script setup lang="ts">
const confirm = useConfirm()
async function remove(id: string) {
  if (await confirm({ title: 'Hapus data?', variant: 'destructive' })) toast.success('Terhapus')
}
</script>
<template>
  <div class="space-y-4 p-6">
    <UiPageHeader title="Mahasiswa" description="Daftar mahasiswa">
      <template #actions><UiButton><Plus /> Tambah Data</UiButton></template>
    </UiPageHeader>
    <UiSearchInput v-model="search" :debounce="300" />
    <UiDataTable v-model:page="page" :columns="columns" :data="rows" :loading="loading" :error="error" manual :total="total" @retry="refetch" @row-click="onRow" />
    <UiButton size="icon" variant="ghost" aria-label="Hapus"><Trash2 /></UiButton>
  </div>
</template>`)
    expect(res.issues).toEqual([])
    expect(res.valid).toBe(true)
  })

  it('flags unknown components with a suggestion', () => {
    const { res, rules } = rulesOf('<template><UiButon>Simpan</UiButon></template>')
    expect(res.valid).toBe(false)
    expect(rules).toContain('unknown-component')
    expect(res.issues[0]?.suggestion).toContain('UiButton')
  })

  it('flags invalid variant values and suggests allowed literals', () => {
    const { res, rules } = rulesOf('<template><UiButton variant="primary">Simpan</UiButton></template>')
    expect(rules).toContain('invalid-prop-value')
    expect(res.issues[0]?.message).toContain('"primary"')
    expect(res.issues[0]?.suggestion).toContain('"gold"')
  })

  it('flags missing required props', () => {
    const { res, rules } = rulesOf('<template><UiDataTable :data="rows" /></template>')
    expect(rules).toContain('missing-required-prop')
    expect(res.issues.find(i => i.rule === 'missing-required-prop')?.message).toContain('`columns`')
  })

  it('does not require props when v-bind spread is used', () => {
    const { rules } = rulesOf('<template><UiDataTable v-bind="tableProps" /></template>')
    expect(rules).not.toContain('missing-required-prop')
  })

  it('flags props borrowed from another component', () => {
    const { rules } = rulesOf('<template><UiInput variant="outline" /></template>')
    expect(rules).toContain('unknown-prop')
  })

  it('allows native fallthrough attributes on inputs and buttons', () => {
    const { rules } = rulesOf('<template><UiInput v-model="name" name="nama" placeholder="Nama lengkap" autocomplete="name" /></template>')
    expect(rules).not.toContain('unknown-prop')
  })

  it('flags unsupported v-model arguments', () => {
    const { rules } = rulesOf('<template><UiButton v-model:page="page">Klik</UiButton></template>')
    expect(rules).toContain('unknown-model')
  })

  it('enforces aria-label on icon-only buttons', () => {
    const { rules } = rulesOf('<template><UiButton size="icon" variant="ghost"><Trash2 /></UiButton></template>')
    expect(rules).toContain('a11y-icon-button')
  })

  it('flags hex colors, raw Tailwind palettes, heavy shadows, and gradients', () => {
    const { rules } = rulesOf('<template><div class="bg-[#15803d] text-gray-600 shadow-xl bg-gradient-to-r from-blue-500 to-pink-500" /></template>')
    expect(rules).toEqual(expect.arrayContaining(['no-hex-colors', 'prefer-semantic-tokens', 'shadow-rule', 'no-gradients']))
  })

  it('allows the dashboard welcome banner gradient', () => {
    const { rules } = rulesOf('<template><div class="bg-gradient-to-r from-unu-900 to-unu-700 text-white rounded-2xl p-6" /></template>')
    expect(rules).not.toContain('no-gradients')
  })

  it('flags legacy imports, React imports, and native dialogs', () => {
    const { rules } = rulesOf(`<script setup lang="ts">
import { Button } from 'unu-design-system'
import { useState } from 'react'
window.alert('Halo')
const ok = confirm('Yakin?')
</script>
<template><UiButton>OK</UiButton></template>`)
    expect(rules).toEqual(expect.arrayContaining(['legacy-or-copied-import', 'no-react-imports', 'no-native-dialogs']))
  })

  it('warns on native select, date input, and missing img alt', () => {
    const { rules } = rulesOf('<template><div><select /><input type="date" /><img src="/x.png" /></div></template>')
    expect(rules).toEqual(expect.arrayContaining(['prefer-select', 'prefer-date-picker', 'a11y-img-alt']))
  })

  it('reports accurate file line numbers in SFC blocks', () => {
    const res = validateCode(catalog, `<script setup lang="ts">
const a = 1
</script>
<template>
  <div>
    <UiButon>Salah</UiButon>
  </div>
</template>`)
    expect(res.issues[0]?.line).toBe(6)
  })

  it('produces zero errors on official starter pages and docs examples', () => {
    const dirs = [
      'templates/nuxt-starter/app/pages',
      'templates/nuxt-starter/layers',
      'templates/vue-starter/src/pages',
      'apps/docs/examples',
    ]
    const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.vue') ? [path.join(dir, e.name)] : [],
    )
    for (const d of dirs) {
      for (const file of walk(path.join(repoRoot, d))) {
        const res = validateCode(catalog, fs.readFileSync(file, 'utf8'), { filename: file })
        expect(res.issues, `${file}: ${JSON.stringify(res.issues)}`).toEqual([])
      }
    }
  })
})
