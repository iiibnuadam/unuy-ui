# Landing Kampus

Blok landing dengan gaya situs publik UNU (web-unu, web-pmb, ortu-asuh): hero foto penuh dengan overlay gelap, badge pill emas, navbar transparan yang berubah putih saat scroll, section gelap (`ink`) dan hijau tua (`landing`), sudut asimetris `rounded-tl-[48px]` / `rounded-br-[48px]`, dan aksen emas.

<Demo src="/preview/campus" :height="760" />

## Token yang dipakai

| Token | Nilai | Kelas Tailwind |
|---|---|---|
| `--ink` | `#191718` | `bg-ink`, `text-ink` (section gelap, teks utama) |
| `--ink-light` | `#242122` | `bg-ink-light` |
| `--landing` | `#011817` | `bg-landing` (hijau sangat tua) |
| `--gold` | `#bf8c16` | `text-gold`, `border-gold` (ikon, aksen; jangan untuk teks kecil di atas putih) |
| `--gold-dark` | `#825011` | `bg-gold-dark` (tombol emas, kontras AA) |
| `--gold-light` | `#dbc059` | `text-gold-light` |
| `--straw` | `#d5cc89` | `border-straw` |
| `--cream` | `#fffdf0` | `bg-cream` (kotak keterangan) |
| `--font-display` | Philosopher | `font-display` (judul hero/section opsional) |

Font Philosopher tidak dibundel. Muat sendiri bila memakai `display`:

```ts
// nuxt.config.ts
app: { head: { link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@400;700&display=swap' }] } }
```

## Blok

| Komponen | Props utama |
|---|---|
| `CampusNavbar` | `logoSrc`, `subLogoSrc` (logo kedua setelah garis emas), `links`, `login`, `cta`, `transparent` (default `true`), `menuLabels: { open, close }`, slot `actions` (menerima `{ solid }`) |
| `CampusHero` | `title` (slot `title` untuk highlight), `description`, `badge`, `image`, `mobileImage`, `primary`, `secondary`, `align: 'left' \| 'center'`, `size: 'full' \| 'banner'`, `scrollTo`, `display` |
| `CampusSection` | `title`, `description`, `tone: 'light' \| 'muted' \| 'cream' \| 'dark' \| 'landing'`, `display`, slot `heading` |
| `FeatureTiles` | `items: { title, description, icon? }[]`, `columns: 2 \| 3 \| 4`, `dark` |
| `ChecklistMedia` | `items: { title, description? }[]`, `image`, `imageSide`, `dark` |
| `ProgramCards` | `items: { title, badge?, subtitle?, benefits[], requirements?, href? }[]`, `columns` (beasiswa, jalur masuk, paket donasi) |
| `QuoteCarousel` | `items: { quote, name, role?, tag?, avatar? }[]`, `dark` (default `true`) |
| `GalleryCarousel` | `images: { src, alt?, caption? }[]` |
| `CampusFooter` | `logoSrc`, `subLogoSrc`, `tagline[]`, `socials: { label, href, icon }[]`, `columns`, `contacts: { icon, text, href? }[]`, `copyright`, `note` |
| `StickyCta` | `text`, `cta`, `offset` (muncul setelah scroll N px) |
| `WhatsAppFab` | `phone` (format 62…), `message`, `label` |

## Contoh susunan (halaman PMB)

```vue
<template>
  <UiCampusNavbar :logo-src="logo" :links="links" :login="{ label: 'Masuk', href: '/login' }" :cta="{ label: 'Daftar', href: '/daftar' }" />
  <UiCampusHero badge="Pendaftaran Gelombang 1 dibuka" title="Kuliah yang menyiapkan kariermu" :image="heroImg" :primary="{ label: 'Daftar Sekarang', href: '/daftar' }" scroll-to="#why" />
  <UiCampusSection id="why" title="Kenapa harus kuliah di UNU?"><UiFeatureTiles :items="why" /></UiCampusSection>
  <UiCampusSection tone="dark" title="Biaya terjangkau"><UiChecklistMedia :items="fees" :image="feeImg" dark /></UiCampusSection>
  <UiCampusSection tone="dark" title="Beasiswa"><UiProgramCards :items="scholarships" /></UiCampusSection>
  <UiCampusSection tone="landing" title="Cerita alumni"><UiQuoteCarousel :items="quotes" /></UiCampusSection>
  <UiCampusFooter :logo-src="logo" :columns="footerColumns" :contacts="contacts" />
  <UiWhatsAppFab phone="6281200000000" />
</template>
```

Kode lengkap demo di atas: `apps/docs/examples/CampusPage.vue`. Untuk landing produk/aplikasi yang netral, pakai [Landing](/id/blocks/landing).

Ikon sosial media (Instagram, YouTube, dll.) tidak ada di lucide; kirim komponen ikon sendiri, mis. dari `@hugeicons/vue` atau SVG.
