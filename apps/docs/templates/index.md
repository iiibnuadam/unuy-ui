# Templates

Complete pages, ready to copy. They all use the `Ui*` tags (Nuxt auto-import). For plain Vue, replace `<UiButton>` with `import { Button } from '@unuy/vue/button'`.

In Nuxt, put them in `app/pages/…` and add `definePageMeta({ layout: 'dashboard', breadcrumbs: [...] })`; the `dashboard` layout of the [starter](/guide/starters) already holds the `AppShell`.

## Data page (CRUD)

Study program filter, search, a table with sorting and pagination, empty/not-found states, a per-row action menu, an add/edit dialog with `DynamicForm` + zod, delete confirmation, toasts.

<Demo src="/preview/crud" :height="720" />

::: details Code — CrudPage.vue
<<< ../examples/CrudPage.vue
:::

## Detail page

<Demo src="/preview/detail" :height="760" />

::: details Code — DetailPage.vue
<<< ../examples/DetailPage.vue
:::

## Dashboard

<Demo src="/preview/dashboard" :height="760" />

::: details Code — DashboardPage.vue
<<< ../examples/DashboardPage.vue
:::

## Login

<Demo src="/preview/login" :height="640" />

::: details Code — LoginPage.vue
<<< ../examples/LoginPage.vue
:::

## Landing page

<Demo src="/preview/landing" :height="800" />

::: details Code — LandingPage.vue
<<< ../examples/LandingPage.vue
:::

## Dashboard layout (used by every page above)

::: details Code — layouts/dashboard.vue (demo version)
<<< ../examples/_Shell.vue
:::
