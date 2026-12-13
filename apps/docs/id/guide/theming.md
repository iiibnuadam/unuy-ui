<script setup>
import { CircleCheck, Info, TriangleAlert, CircleX } from '@lucide/vue'
</script>

# Theming & Token

Semua warna, radius, dan font UNUY UI adalah CSS variable dari paket `@unuy/tokens`. Nilai di halaman ini dibaca langsung dari `theme.css`, jadi selalu sama dengan paket yang terpasang. Klik swatch untuk menyalin `var(--token)`.

## Cara kerja

Token mengalir lewat tiga lapis. Komponen hanya memakai lapis ketiga, jadi cukup ubah lapis pertama untuk mengganti tema.

| Lapis | Contoh | Di mana |
|---|---|---|
| 1. CSS variable | `--primary: var(--unu-700)` | `:root` (light) dan `.dark` (dark) di `@unuy/tokens` |
| 2. Tema Tailwind | `--color-primary: var(--primary)` | `@theme inline` di file yang sama |
| 3. Utility | `bg-primary`, `text-primary-foreground`, `ring-ring` | Class di komponen dan halaman Anda |

```css
/* app.css */
@import "tailwindcss";
@import "@unuy/vue/style.css"; /* sudah memuat @unuy/tokens */
```

Proyek tanpa komponen Vue (mis. React, HTML biasa) cukup `@import "@unuy/tokens";` setelah Tailwind.

## Palet brand

### Hijau UNU

Skala `unu-50` … `unu-950` sama dengan `green` Tailwind (sesuai Figma UNU DS). **700** adalah warna primary. Angka di swatch = kontras terbaik terhadap teks putih atau hitam.

<ColorScale :tokens="[{ name: 'unu-50' }, { name: 'unu-100' }, { name: 'unu-200' }, { name: 'unu-300' }, { name: 'unu-400' }, { name: 'unu-500' }, { name: 'unu-600' }, { name: 'unu-700', note: 'primary' }, { name: 'unu-800' }, { name: 'unu-900' }, { name: 'unu-950' }]" />

Pakai untuk ilustrasi, gradien banner, dan latar lembut (`bg-unu-50`). Untuk tombol, link, dan status, pakai token semantik di bawah.

### Aksen emas

<ColorScale compact :tokens="[{ name: 'gold', note: 'text-gold, ikon aksen' }, { name: 'gold-light', note: 'garis dan ornamen' }, { name: 'gold-dark', note: 'Button variant gold' }, { name: 'straw', note: 'border-straw' }, { name: 'cream', note: 'bg-cream, section hangat' }]" />

### Palet landing / kampus

Untuk situs publik (PMB, web UNU, ortu asuh). Jangan dipakai di aplikasi admin.

<ColorScale compact :tokens="[{ name: 'ink', note: 'bg-ink, section gelap' }, { name: 'ink-light', note: 'kartu di section gelap' }, { name: 'landing', note: 'bg-landing, hijau-hitam' }]" />

## Warna semantik

Setiap token latar punya pasangan `-foreground` untuk teks di atasnya. Tabel menunjukkan nilai light dan dark, rasio kontras teks, dan nilai WCAG (AA = minimal 4.5 untuk teks biasa).

### Permukaan

<SemanticTokens :rows="[
  { bg: 'background', fg: 'foreground', use: 'Latar halaman dan teks utama' },
  { bg: 'card', fg: 'card-foreground', use: 'Kartu, panel, tabel' },
  { bg: 'popover', fg: 'popover-foreground', use: 'Dropdown, popover, dialog' },
  { bg: 'muted', fg: 'muted-foreground', use: 'Latar sekunder, area konten aplikasi (bg-muted/60), teks bantu', utility: 'bg-muted · text-muted-foreground' },
]" />

### Aksi

<SemanticTokens :rows="[
  { bg: 'primary', fg: 'primary-foreground', use: 'Tombol utama, menu aktif, link' },
  { bg: 'secondary', fg: 'secondary-foreground', use: 'Tombol sekunder, chip' },
  { bg: 'accent', fg: 'accent-foreground', use: 'Hover dan highlight lembut' },
  { bg: 'destructive', fg: 'destructive-foreground', use: 'Hapus, error' },
]" />

### Status

<SemanticTokens :rows="[
  { bg: 'success', fg: 'success-foreground', use: 'Berhasil, aktif, lunas' },
  { bg: 'warning', fg: 'warning-foreground', use: 'Menunggu, perlu perhatian' },
  { bg: 'info', fg: 'info-foreground', use: 'Informasi, tautan netral' },
]" />

Untuk pill dan latar status, pakai versi transparan (`bg-success/15 text-success`) atau langsung komponennya:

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

### Garis dan fokus

<SemanticTokens :rows="[
  { bg: 'border', use: 'Semua garis: kartu, tabel, separator', utility: 'border-border (default)' },
  { bg: 'input', use: 'Border input, select, checkbox', utility: 'border-input' },
  { bg: 'ring', use: 'Focus ring keyboard', utility: 'ring-ring · outline-ring/50' },
]" />

### Sidebar

<SemanticTokens :rows="[
  { bg: 'sidebar', fg: 'sidebar-foreground', use: 'Latar dan teks sidebar' },
  { bg: 'sidebar-primary', fg: 'sidebar-primary-foreground', use: 'Logo dan item utama' },
  { bg: 'sidebar-accent', fg: 'sidebar-accent-foreground', use: 'Item menu saat hover (item aktif memakai accent + primary)' },
  { bg: 'sidebar-border', use: 'Garis sidebar', utility: 'border-sidebar-border' },
]" />

### Chart

Urutan seri untuk `UiChart` dan grafik lain (`--chart-1` … `--chart-5`, utility `fill-chart-1`, `bg-chart-1`).

<ColorScale compact :tokens="[{ name: 'chart-1' }, { name: 'chart-2' }, { name: 'chart-3' }, { name: 'chart-4' }, { name: 'chart-5' }]" />

## Radius

Satu variable `--radius` (default `0.5rem` = 8px) menjadi `rounded-lg`; ukuran lain diturunkan darinya. Mengubah `--radius` mengubah semua sudut secara proporsional.

<RadiusScale />

| Utility | Dipakai di |
|---|---|
| `rounded-md` | Input, tombol kecil, badge |
| `rounded-lg` | Tombol, dropdown, alert |
| `rounded-xl` | Kartu, dialog, tabel |
| `rounded-full` | Avatar, pill, switch |

## Tipografi

| Token | Utility | Font | Untuk |
|---|---|---|---|
| `--font-sans` | `font-sans` (default body) | Inter, system-ui | Semua UI |
| `--font-heading` | `font-heading` | sama dengan sans | Judul (override lewat `@theme`) |
| `--font-mono` | `font-mono` | JetBrains Mono | Kode, NIM, angka tabel |
| `--font-display` | `font-display` | Philosopher | Hero landing / kampus saja |

Font tidak ikut dibundel: muat sendiri (Google Fonts atau `@fontsource`). Tanpa itu, fallback `system-ui` yang dipakai.

<Demo>
  <div class="w-full space-y-3">
    <p class="font-display text-3xl font-bold">Kampus NU di Yogyakarta</p>
    <p class="text-2xl font-semibold">text-2xl · Judul halaman</p>
    <p class="text-lg font-semibold">text-lg · Judul kartu</p>
    <p class="text-sm">text-sm · Teks body default di aplikasi (14px)</p>
    <p class="text-muted-foreground text-xs">text-xs · Label, hint, metadata</p>
    <p class="font-mono text-sm">font-mono · 23.11.0412 · Rp3.200.000</p>
  </div>
</Demo>

```html
<h1 class="text-2xl font-semibold">Data Mahasiswa</h1>
<p class="text-muted-foreground text-sm">4.218 mahasiswa aktif</p>
<h1 class="font-display text-5xl">Kampus NU di Yogyakarta</h1> <!-- landing saja -->
```

## Dark mode

Semua token punya nilai dark di `.dark`. Tambahkan class `dark` di `<html>`; komponen ikut tanpa perubahan. Toggle tema di kanan atas docs ini untuk melihatnya.

::: code-group

```ts [Nuxt]
// pnpm add -D @nuxtjs/color-mode
export default defineNuxtConfig({
  modules: ['@unuy/vue/nuxt', '@nuxtjs/color-mode'],
  colorMode: { classSuffix: '' }, // class "dark", bukan "dark-mode"
})
// di komponen: useColorMode().preference = 'dark'
```

```ts [Vue]
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark()          // menyimpan pilihan di localStorage
const toggleDark = useToggle(isDark)
```

:::

Utility `dark:` juga tersedia untuk kasus khusus: `class="bg-unu-50 dark:bg-unu-950"`.

## Coba tema

Pilih primary dan radius, lihat hasilnya di komponen asli, lalu salin CSS-nya ke proyek.

<ThemePlayground />

## Override per proyek

Ubah token, jangan class komponen. Taruh setelah import style:

```css
@import "tailwindcss";
@import "@unuy/vue/style.css";

:root {
  --radius: 0.375rem;            /* sudut lebih tegas */
  --primary: var(--unu-800);     /* hijau lebih gelap */
  --ring: var(--unu-800);
}
.dark {
  --primary: var(--unu-500);
}

/* Font ada di tema Tailwind, jadi override lewat @theme (bukan :root) */
@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
}
```

Untuk satu bagian halaman saja, set variable di elemen pembungkus: `<section style="--primary: var(--unu-900)">`.

## Aturan

- Pakai token semantik (`bg-primary`, `text-muted-foreground`), bukan warna mentah (`bg-green-700`, `#15803d`), supaya dark mode dan override tetap jalan.
- Status selalu lewat `success` / `warning` / `info` / `destructive`; jangan menambah warna brand baru (ungu, oranye, pink).
- Teks di atas warna memakai pasangan `-foreground`-nya.
- Emas dan palet landing hanya untuk situs publik, bukan aplikasi admin.

Semua nilai: [`packages/tokens/theme.css`](https://github.com/iiibnuadam/unuy-ui/blob/main/packages/tokens/theme.css). Aturan desain lengkap: [Foundations](/id/foundations/design-rules).
