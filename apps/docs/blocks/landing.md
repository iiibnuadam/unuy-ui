# Landing

Landing page sections you arrange freely. Everything is data-driven (props), so an agent only fills in the content.

<Demo src="/preview/landing" :height="720" />

## Sections

| Component | Main props |
|---|---|
| `LandingNavbar` | `appName`, `links: { label, href }[]`, `cta`, `menuLabels: { open, close }` (mobile button aria-label), slot `actions` (e.g. a language switch, always visible) |
| `HeroSection` | `title`, `description`, `badge`, `primary`, `secondary`, `image`, `variant: 'centered' \| 'split'` (slot `media`) |
| `LogoCloud` | `title`, `logos: { src, alt }[]` |
| `FeatureGrid` | `eyebrow`, `title`, `description`, `features: { title, description, icon? }[]` |
| `StatsSection` | `stats: { value, label }[]` |
| `TestimonialSection` | `testimonials: { quote, name, role?, avatar? }[]` |
| `PricingSection` | `plans: { name, price, period?, description?, features[], cta, highlighted? }[]`, `popularLabel` (badge on the highlighted plan, default `Populer`) |
| `FaqSection` | `faqs: { question, answer }[]` |
| `CtaSection` | `title`, `description`, `primary`, `secondary` |
| `ContactSection` | `email`, `phone`, `address`, `loading`, `labels: { name, email, message, submit }` (form text) — emit `submit({ name, email, message })` |
| `LandingFooter` | `appName`, `description`, `columns: { title, links[] }[]`, `copyright` |
| `LandingSection` | wrapper for your own section: `eyebrow`, `title`, `description`, `muted` |

Full code: [Templates → Landing page](/templates/#landing-page).
