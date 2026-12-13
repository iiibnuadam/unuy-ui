<script setup lang="ts">
// Try a primary color and radius on real components, then copy the CSS override.
import { computed, ref } from 'vue'
import { dark, light } from './tokens'
import { useT } from '../i18n'
const t = useT()

const PRESETS = ['unu-600', 'unu-700', 'unu-800', 'unu-900']
const primary = ref('unu-700')
const custom = ref('#15803d')
const radius = ref(Number.parseFloat(light.radius))
const mode = ref<'light' | 'dark'>('light')
const copied = ref(false)

const primaryValue = computed(() => primary.value === 'custom' ? custom.value : `var(--${primary.value})`)
const defaultPrimary = computed(() => (mode.value === 'dark' ? dark : light).primary)
const overrides = computed(() => {
  const o: Record<string, string> = {}
  if (primaryValue.value !== light.primary) {
    for (const k of ['primary', 'ring', 'sidebar-primary', 'sidebar-ring']) o[k] = primaryValue.value
  }
  if (radius.value !== Number.parseFloat(light.radius)) o.radius = `${radius.value}rem`
  return o
})
// Full token set inline so the preview shows the chosen mode even if the docs use the other one.
const style = computed(() => {
  const base = mode.value === 'dark' ? dark : light
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(base)) vars[`--${k}`] = v
  for (const [k, v] of Object.entries(overrides.value)) vars[`--${k}`] = v
  vars['--color-border'] = 'var(--border)' // the docs' demo border rule reads this one
  return vars
})
const css = computed(() => {
  const lines = Object.entries(overrides.value).map(([k, v]) => `  --${k}: ${v};`)
  return lines.length
    ? `/* app.css, after @import "@unuy/vue/style.css" */\n:root {\n${lines.join('\n')}\n}`
    : t('/* Still the defaults: nothing to override yet. */', '/* Masih default: belum ada yang perlu di-override. */')
})
async function copy() {
  await navigator.clipboard?.writeText(css.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1200)
}
const tab = ref('akun')
const notif = ref(true)
</script>

<template>
  <div class="tk-play">
    <div class="tk-controls">
      <fieldset>
        <legend>Primary</legend>
        <div class="tk-presets">
          <button v-for="p in PRESETS" :key="p" type="button" :aria-pressed="primary === p" :title="p" @click="primary = p">
            <span :style="{ background: `var(--${p})` }" />{{ p.replace('unu-', '') }}
          </button>
          <label class="tk-custom" :aria-pressed="primary === 'custom'">
            <input v-model="custom" type="color" aria-label="Warna kustom" @input="primary = 'custom'">
            Kustom
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Radius · {{ radius }}rem ({{ radius * 16 }}px)</legend>
        <input v-model.number="radius" type="range" min="0" max="1.25" step="0.125" aria-label="Radius">
      </fieldset>
      <fieldset>
        <legend>Mode preview</legend>
        <div class="tk-presets">
          <button type="button" :aria-pressed="mode === 'light'" @click="mode = 'light'">Light</button>
          <button type="button" :aria-pressed="mode === 'dark'" @click="mode = 'dark'">Dark</button>
        </div>
      </fieldset>
    </div>

    <div class="unu-demo vp-raw tk-stage" :class="mode === 'dark' && 'dark'" :style="style">
      <div class="bg-background text-foreground grid gap-4 p-5 md:grid-cols-2">
        <div class="bg-card text-card-foreground space-y-4 rounded-xl border p-5 shadow-2xs">
          <div class="flex flex-wrap gap-2">
            <UiButton>Simpan</UiButton>
            <UiButton variant="outline">Batal</UiButton>
            <UiButton variant="secondary">Draft</UiButton>
            <UiButton variant="destructive">Hapus</UiButton>
          </div>
          <div class="flex flex-wrap gap-2">
            <UiBadge>Default</UiBadge>
            <UiBadge variant="success">Aktif</UiBadge>
            <UiBadge variant="warning">Menunggu</UiBadge>
            <UiBadge variant="info">Info</UiBadge>
            <UiBadge variant="destructive">Ditolak</UiBadge>
          </div>
          <div class="space-y-1.5">
            <UiLabel for="tk-email">Email</UiLabel>
            <UiInput id="tk-email" placeholder="nama@unu-jogja.ac.id" />
          </div>
          <div class="flex items-center justify-between">
            <UiLabel for="tk-notif">Notifikasi email</UiLabel>
            <UiSwitch id="tk-notif" v-model="notif" />
          </div>
          <UiProgress :model-value="64" />
        </div>
        <div class="space-y-4">
          <UiTabs v-model="tab">
            <UiTabsList>
              <UiTabsTrigger value="akun">Akun</UiTabsTrigger>
              <UiTabsTrigger value="keamanan">Keamanan</UiTabsTrigger>
            </UiTabsList>
          </UiTabs>
          <UiAlert variant="success"><UiAlertTitle>Tersimpan</UiAlertTitle><UiAlertDescription>Perubahan profil sudah disimpan.</UiAlertDescription></UiAlert>
          <UiAlert variant="destructive"><UiAlertTitle>Gagal</UiAlertTitle><UiAlertDescription>Nomor NIK sudah terdaftar.</UiAlertDescription></UiAlert>
          <div class="bg-accent text-accent-foreground rounded-lg p-3 text-sm">bg-accent: {{ t('hover and soft highlight', 'hover dan highlight lembut') }}</div>
        </div>
      </div>
    </div>

    <div class="tk-css">
      <pre><code>{{ css }}</code></pre>
      <button type="button" @click="copy">{{ copied ? t('Copied', 'Tersalin') : t('Copy CSS', 'Salin CSS') }}</button>
    </div>
    <p v-if="defaultPrimary" class="tk-hint">Default primary: <code>{{ defaultPrimary }}</code>.</p>
  </div>
</template>
