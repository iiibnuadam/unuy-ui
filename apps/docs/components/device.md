# Device

Desktop and mobile frames for screenshots on a landing page.

<Demo center>
  <div class="flex w-full flex-wrap items-end justify-center gap-6">
    <UiDesktopDevice class="w-full max-w-xl" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=70" alt="Dashboard SIAKAD" url="siakad.unu-jogja.ac.id" />
    <UiMobileDevice class="w-40" src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=70" alt="Aplikasi mobile" />
  </div>
</Demo>

```vue
<UiDesktopDevice src="/screenshot.png" alt="Dashboard SIAKAD" url="siakad.unu-jogja.ac.id" />
<UiMobileDevice src="/mobile.png" alt="Aplikasi mobile" />
```

| Component | Props |
|---|---|
| `DesktopDevice` | `src`, `alt`, `url` (text in the address bar) |
| `MobileDevice` | `src`, `alt` |
