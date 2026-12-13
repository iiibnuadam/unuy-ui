# Campus Landing

Landing blocks in the style of the public UNU sites (web-unu, web-pmb, ortu-asuh): a full-photo hero with a dark overlay, a gold pill badge, a transparent navbar that turns white on scroll, dark (`ink`) and deep green (`landing`) sections, asymmetric `rounded-tl-[48px]` / `rounded-br-[48px]` corners and gold accents.

<Demo src="/preview/campus" :height="760" />

## Tokens used

| Token | Value | Tailwind class |
|---|---|---|
| `--ink` | `#191718` | `bg-ink`, `text-ink` (dark sections, body text) |
| `--ink-light` | `#242122` | `bg-ink-light` |
| `--landing` | `#011817` | `bg-landing` (very dark green) |
| `--gold` | `#bf8c16` | `text-gold`, `border-gold` (icons, accents; not for small text on white) |
| `--gold-dark` | `#825011` | `bg-gold-dark` (gold buttons, AA contrast) |
| `--gold-light` | `#dbc059` | `text-gold-light` |
| `--straw` | `#d5cc89` | `border-straw` |
| `--cream` | `#fffdf0` | `bg-cream` (info boxes) |
| `--font-display` | Philosopher | `font-display` (optional hero/section headings) |

The Philosopher font is not bundled. Load it yourself when you use `display`:

```ts
// nuxt.config.ts
app: { head: { link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@400;700&display=swap' }] } }
```

## Blocks

| Component | Main props |
|---|---|
| `CampusNavbar` | `logoSrc`, `subLogoSrc` (second logo after the gold divider), `links`, `login`, `cta`, `transparent` (default `true`), `menuLabels: { open, close }`, slot `actions` (receives `{ solid }`) |
| `CampusHero` | `title` (slot `title` for a highlight), `description`, `badge`, `image`, `mobileImage`, `primary`, `secondary`, `align: 'left' \| 'center'`, `size: 'full' \| 'banner'`, `scrollTo`, `display` |
| `CampusSection` | `title`, `description`, `tone: 'light' \| 'muted' \| 'cream' \| 'dark' \| 'landing'`, `display`, slot `heading` |
| `FeatureTiles` | `items: { title, description, icon? }[]`, `columns: 2 \| 3 \| 4`, `dark` |
| `ChecklistMedia` | `items: { title, description? }[]`, `image`, `imageSide`, `dark` |
| `ProgramCards` | `items: { title, badge?, subtitle?, benefits[], requirements?, href? }[]`, `columns` (scholarships, admission tracks, donation packages) |
| `QuoteCarousel` | `items: { quote, name, role?, tag?, avatar? }[]`, `dark` (default `true`) |
| `GalleryCarousel` | `images: { src, alt?, caption? }[]` |
| `CampusFooter` | `logoSrc`, `subLogoSrc`, `tagline[]`, `socials: { label, href, icon }[]`, `columns`, `contacts: { icon, text, href? }[]`, `copyright`, `note` |
| `StickyCta` | `text`, `cta`, `offset` (shows after scrolling N px) |
| `WhatsAppFab` | `phone` (62… format), `message`, `label` |

## Example layout (PMB admissions page)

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

Full code of the demo above: `apps/docs/examples/CampusPage.vue`. For a neutral product/app landing page, use [Landing](/blocks/landing).

Social media icons (Instagram, YouTube, etc.) are not in lucide; pass your own icon component, e.g. from `@hugeicons/vue` or an SVG.
