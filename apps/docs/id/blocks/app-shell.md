# App Shell

Kerangka aplikasi: sidebar (bisa diciutkan, menu bersarang, pill aktif, badge), navbar sticky (breadcrumb `/`, pencarian ⌘K, menu user), dan command palette yang otomatis berisi semua menu.

<Demo src="/preview/dashboard" :height="560" />

## Pemakaian (Nuxt — `layouts/dashboard.vue`)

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

| Prop | Tipe | Keterangan |
|---|---|---|
| `nav` | `NavGroup[]` | `{ label?, items: { title, to?, icon?, badge?, children? }[] }[]` |
| `currentPath` | `string` | path aktif (untuk highlight & membuka sub-menu) |
| `appName`, `appSubtitle`, `logoSrc` | `string` | identitas di sidebar (`AppLogo`) |
| `breadcrumbs` | `{ title, to? }[]` | item terakhir = halaman aktif |
| `breadcrumbSeparator` | `'slash' \| 'chevron'` | `slash` = Akademik / Mahasiswa (default), `chevron` = Dashboard › Mahasiswa |
| `user` | `{ name, email?, avatar?, role?, roles?, module? }` | menu profil di kanan atas (SIAKAD): dua `roles` atau lebih memunculkan "Ubah Role", `module` menampilkan modul aktif dan "Ubah Modul" |
| `link` | `Component` | `NuxtLink` / `RouterLink` (default `<a>`) |
| `navigate` | `(to) => void` | dipakai command palette |
| `commands` | `CommandPaletteGroup[]` | grup tambahan di ⌘K, mis. "Aksi Cepat" |

Slot: default (konten), `navbar-actions` (mis. notifikasi, pemilih peran), `user-menu` (item tambahan menu user), `sidebar-footer`. Emit: `logout`, `changeRole(role)`, `changeModule`.

Bagian-bagiannya juga diekspor terpisah: `AppSidebar`, `AppNavbar`, `AppBreadcrumb`.
