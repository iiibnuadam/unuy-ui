<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Textarea

A multi-line text input. Its height follows the content (`field-sizing: content`).

<Demo>
<div class="grid w-full max-w-md gap-2"><UiLabel for="ta">Catatan</UiLabel><UiTextarea id="ta" placeholder="Tulis catatan untuk dosen wali..." /></div>
</Demo>

```vue
<div class="grid w-full max-w-md gap-2"><UiLabel for="ta">Catatan</UiLabel><UiTextarea id="ta" placeholder="Tulis catatan untuk dosen wali..." /></div>
```

Formatted text: [`RichTextEditor`](./rich-text-editor).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Textarea } from '@unuy/vue/textarea'
```

Components: `UiTextarea`

The full API (props, events, slots) is the same as [shadcn-vue Textarea](https://www.shadcn-vue.com/docs/components/textarea); styles already use the UNU tokens.
