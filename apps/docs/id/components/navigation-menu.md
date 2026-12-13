<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Navigation Menu

Navigasi situs dengan submenu (mega menu).

<Demo>
<UiNavigationMenu>
  <UiNavigationMenuList>
    <UiNavigationMenuItem>
      <UiNavigationMenuTrigger>Akademik</UiNavigationMenuTrigger>
      <UiNavigationMenuContent>
        <ul class="grid w-72 gap-1 p-2">
          <li><UiNavigationMenuLink href="#">Kalender akademik</UiNavigationMenuLink></li>
          <li><UiNavigationMenuLink href="#">Program studi</UiNavigationMenuLink></li>
        </ul>
      </UiNavigationMenuContent>
    </UiNavigationMenuItem>
    <UiNavigationMenuItem><UiNavigationMenuLink href="#">Berita</UiNavigationMenuLink></UiNavigationMenuItem>
  </UiNavigationMenuList>
</UiNavigationMenu>
</Demo>

```vue
<UiNavigationMenu>
  <UiNavigationMenuList>
    <UiNavigationMenuItem>
      <UiNavigationMenuTrigger>Akademik</UiNavigationMenuTrigger>
      <UiNavigationMenuContent>
        <ul class="grid w-72 gap-1 p-2">
          <li><UiNavigationMenuLink href="#">Kalender akademik</UiNavigationMenuLink></li>
          <li><UiNavigationMenuLink href="#">Program studi</UiNavigationMenuLink></li>
        </ul>
      </UiNavigationMenuContent>
    </UiNavigationMenuItem>
    <UiNavigationMenuItem><UiNavigationMenuLink href="#">Berita</UiNavigationMenuLink></UiNavigationMenuItem>
  </UiNavigationMenuList>
</UiNavigationMenu>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@unuy/vue/navigation-menu'
```

Komponen: `UiNavigationMenu`, `UiNavigationMenuContent`, `UiNavigationMenuIndicator`, `UiNavigationMenuItem`, `UiNavigationMenuLink`, `UiNavigationMenuList`, `UiNavigationMenuTrigger`, `UiNavigationMenuViewport`

API lengkap (props, events, slots) sama dengan [shadcn-vue Navigation Menu](https://www.shadcn-vue.com/docs/components/navigation-menu); style sudah memakai token UNU.
