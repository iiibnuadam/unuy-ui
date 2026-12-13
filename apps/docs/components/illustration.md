# Illustration

The standard UNU illustrations (the "UNU line" style: green line art on a soft background, red/yellow for failure/warning). They ship in the package, so there is no need to copy PNGs into `public/` anymore. Each picture loads separately, only when used.

<script setup>
import { illustrationNames } from '@unuy/vue'
</script>

<Demo>
  <div class="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
    <div v-for="n in illustrationNames" :key="n" class="flex flex-col items-center gap-2 rounded-xl border p-4">
      <UiIllustration :name="n" class="w-36" />
      <code class="text-xs">{{ n }}</code>
    </div>
  </div>
</Demo>

```vue
<UiIllustration name="documents" />
<UiIllustration name="success" class="w-36" />
```

## When to use

| Name | For | Already used by |
|---|---|---|
| `empty` | no data in a table/list yet | `EmptyState`, `DataTable` |
| `search` | a search or filter found nothing | `EmptyState variant="search"`, `DataTable :search-active` |
| `documents` | pick a filter first, no documents yet, import | — |
| `tasks` | no tasks, please wait | `Loader variant="illustration"` |
| `locked` | feature locked, no access | — (`ErrorPage :code="403" illustration="locked"`) |
| `success` | saved / sent successfully | — (`useConfirm({ illustration: 'success' })`) |
| `error` | failed | — |
| `warning` | check before going on | — |
| `danger` | dangerous or blocked action | — |
| `document-warning` | a document with problems (import result, validation) | — |
| `document-parse` | a document being read / processed by AI | — |
| `connection-error` | login or connection failed (SSO callback) | — |

## Props

| Prop | Type | Default |
|---|---|---|
| `name` | one of `illustrationNames` | — |
| `alt` | `string` — fill it only when the text next to it does not explain the picture | `''` (decorative) |
| `class` | size: the width decides, the ratio stays 5:4 | `w-50` |

::: tip Don't copy the old images
Older repos keep their own copies (`NotFound.png`, `EmptyInbox.png`, `NoDocuments.svg`, `Done.png`, …). Replace them with `<UiIllustration>` or `<UiEmptyState>`. The old styles (gray Storyset, flat icons) are no longer used.
:::

## Import

```ts
import { Illustration, illustrationNames, type IllustrationName } from '@unuy/vue/illustration'
```
