# App Shell

The app frame: a sidebar (collapsible, nested menus, active pill, badges), a sticky navbar (`/` breadcrumb, ⌘K search, user menu) and a command palette filled with every menu item.

<Demo src="/preview/dashboard" :height="560" />

## Usage (Nuxt — `layouts/dashboard.vue`)

```vue
<script setup lang="ts">
import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { NuxtLink } from '#components'
import { BookOpen, Home } from '@lucide/vue'

const route = useRoute()
const nav: NavGroup[] = [
  { items: [{ title: 'Dashboard', to: '/dashboard', icon: Home }] },
  { label: 'Perkuliahan', items: [
    { title: 'Perkuliahan', icon: BookOpen, children: [
      { title: 'Kelas Saya', to: '/courses/classes' },
      { title: 'Penyusunan RPKPS', to: '/courses/rpkps' },
    ] },
  ] },
]
</script>

<template>
  <UiAppShell
    :nav="nav"
    :current-path="route.path"
    app-name="SIAKAD"
    :breadcrumbs="route.meta.breadcrumbs"
    :user="{ name: user.name, email: user.email, role: user.role }"
    :link="NuxtLink"
    :navigate="navigateTo"
    @logout="logout"
  >
    <slot />
  </UiAppShell>
</template>
```

Vue + vue-router: `:link="RouterLink"`, `:navigate="(to) => router.push(to)"`.

## Props

| Prop | Type | Description |
|---|---|---|
| `nav` | `NavGroup[]` | `{ label?, items: { title, to?, icon?, badge?, children? }[] }[]` |
| `currentPath` | `string` | active path (to highlight and open sub-menus) |
| `appName`, `appSubtitle`, `logoSrc` | `string` | identity in the sidebar (`AppLogo`) |
| `breadcrumbs` | `{ title, to? }[]` | last item = current page |
| `breadcrumbSeparator` | `'slash' \| 'chevron'` | `slash` = Akademik / Mahasiswa (default), `chevron` = Dashboard › Mahasiswa |
| `user` | `{ name, email?, avatar?, role?, roles?, module? }` | profile menu at the top right (SIAKAD): two or more `roles` show "Ubah Role", `module` shows the current module and "Ubah Modul" |
| `link` | `Component` | `NuxtLink` / `RouterLink` (default `<a>`) |
| `navigate` | `(to) => void` | used by the command palette |
| `commands` | `CommandPaletteGroup[]` | extra ⌘K groups, e.g. quick actions |

Slots: default (content), `navbar-actions` (e.g. notifications, role picker), `user-menu` (extra user menu items), `sidebar-footer`. Emits: `logout`, `changeRole(role)`, `changeModule`.

Its parts are also exported on their own: `AppSidebar`, `AppNavbar`, `AppBreadcrumb`.
