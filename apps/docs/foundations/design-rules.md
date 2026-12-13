# Design rules

A summary of the UNU visual design system. UNUY UI components already follow these rules; this page is for when you write your own layouts and pages.

Design source: the UNU Figma, which uses the [Preline UI](https://preline.co/) kit with UNU tokens (UNU green, Inter, lucide icons). UNUY UI is built on shadcn-vue, but sizes and shapes follow Preline: controls 38 / 46 / 62px tall (`sm` / default / `lg`), `rounded-lg` for controls and menus, `rounded-xl` for cards and modals, a thin `shadow-2xs`, small gray uppercase table headers. When you copy a pattern from Preline, swap its color classes for tokens (`bg-primary`, `text-muted-foreground`, `border-border`).

## Color

- **Tokens only.** `bg-primary`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-accent`. See [Theming](/guide/theming).
- Primary action: `bg-primary text-primary-foreground`, hover `bg-primary/90`.
- Status: success (green), warning (yellow), info (blue), destructive (red). Pill: `<UiBadge variant="success">`.
- Don't add new brand colors (purple, orange, pink).

## Shape

| Element | Radius |
|---|---|
| Buttons, inputs, selects, tables, dialogs, alerts | `rounded-lg` |
| Card, empty state | `rounded-xl` |
| Detail header banner, CTA, hero image | `rounded-2xl` |
| Search input, badge, active sidebar item, avatar | `rounded-full` |

## Elevation

`shadow-xs` for controls (buttons, inputs), `shadow-sm` for cards, the active menu item and sticky table headers, `shadow-lg` for dialogs, sheets, popovers. No `shadow-md` / `shadow-xl`.

## Typography

| Use | Class |
|---|---|
| Default UI text | `text-sm` |
| Page title | `text-base font-semibold` |
| Dialog / card title | `text-lg`–`text-xl font-semibold` |
| Label, caption, badge | `text-xs` |
| Buttons, table headers | `font-medium` |

Font: Inter.

## Spacing

| Context | Value |
|---|---|
| Page padding | `p-4` (mobile) / `p-6` (desktop), set by `AppShell` |
| Card & dialog | `p-6`, gap `gap-4`–`gap-6` |
| Two-column form | `grid grid-cols-1 md:grid-cols-2 gap-4` |
| Control height | `h-9` default, `h-8` sm, `h-10` lg |

## Layout

**App shell:** sidebar (collapsible, nested menus, active pill) + sticky navbar (`/` breadcrumb, ⌘K search, user menu) + content. Use `<UiAppShell>`.

**Data pages, fixed order:**

1. Breadcrumb (from `AppShell`)
2. `PageHeader` — icon + title + description, an "Add …" button on the right
3. Filters (left) + `SearchInput` (right)
   - One filter: applies as soon as it changes.
   - Several filters: **Apply** / **Reset** buttons.
4. `DataTable` — record count and pagination built in
5. `Dialog` / `Sheet` for add/edit/detail

**Required states:** loading (skeleton), error (message + "Try again"), empty (`EmptyState variant="empty"`), empty search (`variant="search"`). `DataTable` handles all of them.

## Motion

Hover transitions `transition-colors`/`duration-200`. Dialogs fade + zoom, sheets slide (built in). Buttons don't scale on hover.

## Decoration

No gradients except `HeaderDetail` and `CtaSection`, no glassmorphism or neon glow. Illustrations only from [`Illustration`](/components/illustration) / `EmptyState` / `Loader`, never copied PNGs or stock art.

## Accessibility

Real buttons (`<button>`), real links (`<a>`/`NuxtLink`), a label on every input, `aria-label` on icon-only buttons; token contrast meets WCAG AA; keyboard navigation comes from reka-ui.
