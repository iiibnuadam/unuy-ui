<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Breadcrumb

The page trail. Inside `AppShell`, just fill the `breadcrumbs` prop.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@unuy/vue/breadcrumb'
```

Components: `UiBreadcrumb`, `UiBreadcrumbEllipsis`, `UiBreadcrumbItem`, `UiBreadcrumbLink`, `UiBreadcrumbList`, `UiBreadcrumbPage`, `UiBreadcrumbSeparator`

The full API (props, events, slots) is the same as [shadcn-vue Breadcrumb](https://www.shadcn-vue.com/docs/components/breadcrumb); styles already use the UNU tokens.
