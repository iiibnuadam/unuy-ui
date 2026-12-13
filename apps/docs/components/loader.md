# Loader

A waiting screen for work the user has to wait for: SSO login, switching module/role, a big import. For buttons use the `loading` prop of `Button`; for page content use `Skeleton`.

<script setup>
import { useLoader } from '@unuy/vue'
const loader = useLoader()
function demo() {
  loader.wrap(() => new Promise(r => setTimeout(r, 1500)), { title: 'Menyiapkan Sesi', description: 'Menghubungkan akun Google Anda dengan sistem...' })
}
</script>

<Demo>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <div class="rounded-xl border"><UiLoader title="Memproses Login Google" description="Menghubungkan akun Google Anda dengan sistem..." /></div>
    <div class="rounded-xl border"><UiLoader variant="illustration" description="Mohon tunggu terlebih dahulu..." /></div>
  </div>
  <div class="mt-4 flex justify-center">
    <UiButton variant="outline" @click="demo">Coba loader layar penuh</UiButton>
  </div>
  <UiLoaderProvider />
</Demo>

```vue
<!-- Inside a page / card -->
<UiLoader title="Memproses Login Google" description="Menghubungkan akun Google Anda dengan sistem..." />
<UiLoader variant="illustration" description="Mohon tunggu terlebih dahulu..." />

<!-- SSO callback page: full screen -->
<UiLoader fullscreen title="Menyiapkan Sesi" />
```

## Global loader

Mount `LoaderProvider` once in `app.vue` (the starters already do), then call it from anywhere:

```ts
const loader = useLoader()

// shows, then hides, also when it fails
await loader.wrap(() => authService.switchRole(role), { title: 'Menyiapkan Sesi' })

// or by hand
loader.show('Mengimpor data')
try { await importFile(file) }
finally { loader.hide() }
```

Nested calls are safe: the loader hides only after the last `hide()`.

## Props

| Prop | Type | Default |
|---|---|---|
| `variant` | `'logo'` (UNU emblem in a spinning ring + bar) · `'illustration'` (the `tasks` picture) | `'logo'` |
| `title` | `string` | `'Mohon Tunggu'` |
| `description` | `string` | — |
| `fullscreen` | `boolean` — covers the whole screen | `false` |
| `logoSrc` | `string` — another logo inside the ring | UNU emblem |
| default slot | buttons, e.g. "Batal" (cancel) | — |

`LoaderProvider` takes `variant`. `useLoader()` returns `show(title | { title, description })`, `hide()`, `wrap(fn, options)`.

## Import

```ts
import { Loader, LoaderProvider, useLoader } from '@unuy/vue/loader'
```
