<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Breadcrumb

Jejak halaman. Di dalam `AppShell` cukup isi prop `breadcrumbs`.

<Demo>
<UiBreadcrumb>
  <UiBreadcrumbList>
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Beranda</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Mahasiswa</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbPage>Detail</UiBreadcrumbPage></UiBreadcrumbItem>
  </UiBreadcrumbList>
</UiBreadcrumb>
</Demo>

```vue
<UiBreadcrumb>
  <UiBreadcrumbList>
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Beranda</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Mahasiswa</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbPage>Detail</UiBreadcrumbPage></UiBreadcrumbItem>
  </UiBreadcrumbList>
</UiBreadcrumb>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@unuy/vue/breadcrumb'
```

Komponen: `UiBreadcrumb`, `UiBreadcrumbEllipsis`, `UiBreadcrumbItem`, `UiBreadcrumbLink`, `UiBreadcrumbList`, `UiBreadcrumbPage`, `UiBreadcrumbSeparator`

API lengkap (props, events, slots) sama dengan [shadcn-vue Breadcrumb](https://www.shadcn-vue.com/docs/components/breadcrumb); style sudah memakai token UNU.
