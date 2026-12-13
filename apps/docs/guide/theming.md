<script setup>
import { CircleCheck, Info, TriangleAlert, CircleX } from '@lucide/vue'
</script>

# Theming & Tokens

Every UNUY UI color, radius and font is a CSS variable from the `@unuy/tokens` package. The values on this page are read straight from `theme.css`, so they always match the installed package. Click a swatch to copy `var(--token)`.

## How it works

Tokens flow through three layers. Components only use the third, so changing the first is enough to change the theme.

| Layer | Example | Where |
|---|---|---|
| 1. CSS variable | `--primary: var(--unu-700)` | `:root` (light) and `.dark` (dark) in `@unuy/tokens` |
| 2. Tailwind theme | `--color-primary: var(--primary)` | `@theme inline` in the same file |
| 3. Utility | `bg-primary`, `text-primary-foreground`, `ring-ring` | Classes in components and your pages |

```css
/* app.css */
@import "tailwindcss";
@import "@unuy/vue/style.css"; /* already loads @unuy/tokens */
```

Projects without the Vue components (e.g. React, plain HTML) just add `@import "@unuy/tokens";` after Tailwind.

## Brand palette

### UNU green

The `unu-50` … `unu-950` scale equals Tailwind's `green` (as in the UNU DS Figma). **700** is the primary color. The number on each swatch is the best contrast against white or black text.

<ColorScale :tokens="[{ name: 'unu-50' }, { name: 'unu-100' }, { name: 'unu-200' }, { name: 'unu-300' }, { name: 'unu-400' }, { name: 'unu-500' }, { name: 'unu-600' }, { name: 'unu-700', note: 'primary' }, { name: 'unu-800' }, { name: 'unu-900' }, { name: 'unu-950' }]" />

Use it for illustrations, banner gradients and soft backgrounds (`bg-unu-50`). For buttons, links and status, use the semantic tokens below.

### Gold accent

<ColorScale compact :tokens="[{ name: 'gold', note: 'text-gold, accent icons' }, { name: 'gold-light', note: 'lines and ornaments' }, { name: 'gold-dark', note: 'Button variant gold' }, { name: 'straw', note: 'border-straw' }, { name: 'cream', note: 'bg-cream, warm sections' }]" />

### Landing / campus palette

For public sites (PMB, the UNU website, ortu asuh). Not for admin apps.

<ColorScale compact :tokens="[{ name: 'ink', note: 'bg-ink, dark sections' }, { name: 'ink-light', note: 'cards on dark sections' }, { name: 'landing', note: 'bg-landing, green-black' }]" />

## Semantic colors

Every background token has a `-foreground` partner for the text on top of it. The tables show the light and dark values, the text contrast ratio and the WCAG grade (AA = at least 4.5 for normal text).

### Surfaces

<SemanticTokens :rows="[
  { bg: 'background', fg: 'foreground', use: 'Page background and body text' },
  { bg: 'card', fg: 'card-foreground', use: 'Cards, panels, tables' },
  { bg: 'popover', fg: 'popover-foreground', use: 'Dropdowns, popovers, dialogs' },
  { bg: 'muted', fg: 'muted-foreground', use: 'Secondary background, the app content area (bg-muted/60), helper text', utility: 'bg-muted · text-muted-foreground' },
]" />

### Actions

<SemanticTokens :rows="[
  { bg: 'primary', fg: 'primary-foreground', use: 'Primary buttons, active menu, links' },
  { bg: 'secondary', fg: 'secondary-foreground', use: 'Secondary buttons, chips' },
  { bg: 'accent', fg: 'accent-foreground', use: 'Hover and soft highlight' },
  { bg: 'destructive', fg: 'destructive-foreground', use: 'Delete, error' },
]" />

### Status

<SemanticTokens :rows="[
  { bg: 'success', fg: 'success-foreground', use: 'Success, active, paid' },
  { bg: 'warning', fg: 'warning-foreground', use: 'Pending, needs attention' },
  { bg: 'info', fg: 'info-foreground', use: 'Information, neutral links' },
]" />

For status pills and backgrounds, use the transparent version (`bg-success/15 text-success`) or the components directly:

<Demo center>
  <div class="flex w-full flex-col gap-4">
    <div class="flex flex-wrap items-center justify-center gap-2">
      <UiBadge variant="success">Aktif</UiBadge>
      <UiBadge variant="warning">Menunggu</UiBadge>
      <UiBadge variant="info">Baru</UiBadge>
      <UiBadge variant="destructive">Ditolak</UiBadge>
      <UiBadge variant="secondary">Draft</UiBadge>
      <span class="bg-success/15 text-success rounded-md px-2 py-0.5 text-xs font-semibold">bg-success/15</span>
    </div>
    <div class="grid gap-3 sm:grid-cols-2">
      <UiAlert variant="success"><CircleCheck /><UiAlertTitle>Berhasil</UiAlertTitle><UiAlertDescription>KRS sudah disetujui dosen wali.</UiAlertDescription></UiAlert>
      <UiAlert variant="warning"><TriangleAlert /><UiAlertTitle>Menunggu</UiAlertTitle><UiAlertDescription>Pembayaran UKT belum terverifikasi.</UiAlertDescription></UiAlert>
      <UiAlert variant="info"><Info /><UiAlertTitle>Info</UiAlertTitle><UiAlertDescription>Jadwal UTS terbit 1 Oktober.</UiAlertDescription></UiAlert>
      <UiAlert variant="destructive"><CircleX /><UiAlertTitle>Gagal</UiAlertTitle><UiAlertDescription>Berkas lebih dari 2 MB.</UiAlertDescription></UiAlert>
    </div>
  </div>
</Demo>

```vue
<UiBadge variant="success">Aktif</UiBadge>
<UiAlert variant="warning"><TriangleAlert /><UiAlertTitle>Menunggu</UiAlertTitle>…</UiAlert>
<span class="bg-success/15 text-success rounded-md px-2 py-0.5 text-xs font-semibold">Lunas</span>
```

### Lines and focus

<SemanticTokens :rows="[
  { bg: 'border', use: 'Every line: cards, tables, separators', utility: 'border-border (default)' },
  { bg: 'input', use: 'Input, select, checkbox borders', utility: 'border-input' },
  { bg: 'ring', use: 'Keyboard focus ring', utility: 'ring-ring · outline-ring/50' },
]" />

### Sidebar

<SemanticTokens :rows="[
  { bg: 'sidebar', fg: 'sidebar-foreground', use: 'Sidebar background and text' },
  { bg: 'sidebar-primary', fg: 'sidebar-primary-foreground', use: 'Logo and main items' },
  { bg: 'sidebar-accent', fg: 'sidebar-accent-foreground', use: 'Hovered menu items (the active item uses accent + primary)' },
  { bg: 'sidebar-border', use: 'Sidebar lines', utility: 'border-sidebar-border' },
]" />

### Chart

Series order for `UiChart` and other charts (`--chart-1` … `--chart-5`, utilities `fill-chart-1`, `bg-chart-1`).

<ColorScale compact :tokens="[{ name: 'chart-1' }, { name: 'chart-2' }, { name: 'chart-3' }, { name: 'chart-4' }, { name: 'chart-5' }]" />

## Radius

One variable, `--radius` (default `0.5rem` = 8px), becomes `rounded-lg`; the other sizes derive from it. Changing `--radius` changes every corner proportionally.

<RadiusScale />

| Utility | Used on |
|---|---|
| `rounded-md` | Inputs, small buttons, badges |
| `rounded-lg` | Buttons, dropdowns, alerts |
| `rounded-xl` | Cards, dialogs, tables |
| `rounded-full` | Avatars, pills, switches |

## Typography

| Token | Utility | Font | For |
|---|---|---|---|
| `--font-sans` | `font-sans` (default body) | Inter, system-ui | All UI |
| `--font-heading` | `font-heading` | same as sans | Headings (override through `@theme`) |
| `--font-mono` | `font-mono` | JetBrains Mono | Code, student IDs, table numbers |
| `--font-display` | `font-display` | Philosopher | Landing / campus heroes only |

Fonts are not bundled: load them yourself (Google Fonts or `@fontsource`). Without them, the `system-ui` fallback is used.

<Demo>
  <div class="w-full space-y-3">
    <p class="font-display text-3xl font-bold">Kampus NU di Yogyakarta</p>
    <p class="text-2xl font-semibold">text-2xl · Page title</p>
    <p class="text-lg font-semibold">text-lg · Card title</p>
    <p class="text-sm">text-sm · Default body text in apps (14px)</p>
    <p class="text-muted-foreground text-xs">text-xs · Labels, hints, metadata</p>
    <p class="font-mono text-sm">font-mono · 23.11.0412 · Rp3.200.000</p>
  </div>
</Demo>

```html
<h1 class="text-2xl font-semibold">Data Mahasiswa</h1>
<p class="text-muted-foreground text-sm">4.218 mahasiswa aktif</p>
<h1 class="font-display text-5xl">Kampus NU di Yogyakarta</h1> <!-- landing only -->
```

## Dark mode

Every token has a dark value in `.dark`. Add the `dark` class to `<html>` and components follow without changes. Toggle the theme at the top right of these docs to see it.

::: code-group

```ts [Nuxt]
// pnpm add -D @nuxtjs/color-mode
export default defineNuxtConfig({
  modules: ['@unuy/vue/nuxt', '@nuxtjs/color-mode'],
  colorMode: { classSuffix: '' }, // class "dark", not "dark-mode"
})
// in a component: useColorMode().preference = 'dark'
```

```ts [Vue]
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()          // stores the choice in localStorage
const toggleDark = useToggle(isDark)
```

:::

`dark:` utilities are there for special cases too: `class="bg-unu-50 dark:bg-unu-950"`.

## Try a theme

Pick a primary and a radius, see the result on real components, then copy the CSS into your project.

<ThemePlayground />

## Per-project overrides

Change tokens, not component classes. Put this after the style import:

```css
@import "tailwindcss";
@import "@unuy/vue/style.css";

:root {
  --radius: 0.375rem;            /* sharper corners */
  --primary: var(--unu-800);     /* darker green */
  --ring: var(--unu-800);
}
.dark {
  --primary: var(--unu-500);
}

/* Fonts live in the Tailwind theme, so override them with @theme (not :root) */
@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
}
```

For one part of a page only, set the variable on a wrapper element: `<section style="--primary: var(--unu-900)">`.

## Rules

- Use semantic tokens (`bg-primary`, `text-muted-foreground`), not raw colors (`bg-green-700`, `#15803d`), so dark mode and overrides keep working.
- Status always goes through `success` / `warning` / `info` / `destructive`; don't add new brand colors (purple, orange, pink).
- Text on a color uses its `-foreground` partner.
- Gold and the landing palette are for public sites only, not admin apps.

All values: [`packages/tokens/theme.css`](https://github.com/iiibnuadam/unuy-ui/blob/main/packages/tokens/theme.css). The full design rules: [Foundations](/foundations/design-rules).
