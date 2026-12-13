# Landing

Section landing page yang bisa disusun bebas. Semua berbasis data (props), jadi agent cukup mengisi konten.

<Demo src="/preview/landing" :height="720" />

## Section

| Komponen | Props utama |
|---|---|
| `LandingNavbar` | `appName`, `links: { label, href }[]`, `cta` |
| `HeroSection` | `title`, `description`, `badge`, `primary`, `secondary`, `image`, `variant: 'centered' \| 'split'` (slot `media`) |
| `LogoCloud` | `title`, `logos: { src, alt }[]` |
| `FeatureGrid` | `eyebrow`, `title`, `description`, `features: { title, description, icon? }[]` |
| `StatsSection` | `stats: { value, label }[]` |
| `TestimonialSection` | `testimonials: { quote, name, role?, avatar? }[]` |
| `PricingSection` | `plans: { name, price, period?, description?, features[], cta, highlighted? }[]` |
| `FaqSection` | `faqs: { question, answer }[]` |
| `CtaSection` | `title`, `description`, `primary`, `secondary` |
| `ContactSection` | `email`, `phone`, `address`, `loading` — emit `submit({ name, email, message })` |
| `LandingFooter` | `appName`, `description`, `columns: { title, links[] }[]`, `copyright` |
| `LandingSection` | pembungkus section sendiri: `eyebrow`, `title`, `description`, `muted` |

Kode lengkap: [Templates → Landing page](/id/templates/#landing-page).
