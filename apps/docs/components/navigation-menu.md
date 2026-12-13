<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Navigation Menu

Site navigation with submenus (mega menu).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@unuy/vue/navigation-menu'
```

Components: `UiNavigationMenu`, `UiNavigationMenuContent`, `UiNavigationMenuIndicator`, `UiNavigationMenuItem`, `UiNavigationMenuLink`, `UiNavigationMenuList`, `UiNavigationMenuTrigger`, `UiNavigationMenuViewport`

The full API (props, events, slots) is the same as [shadcn-vue Navigation Menu](https://www.shadcn-vue.com/docs/components/navigation-menu); styles already use the UNU tokens.
