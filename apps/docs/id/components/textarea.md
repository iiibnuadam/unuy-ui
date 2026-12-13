<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Textarea

Input teks multi-baris. Tinggi mengikuti isi (`field-sizing: content`).

<Demo>
<div class="grid w-full max-w-md gap-2"><UiLabel for="ta">Catatan</UiLabel><UiTextarea id="ta" placeholder="Tulis catatan untuk dosen wali..." /></div>
</Demo>

```vue
<div class="grid w-full max-w-md gap-2"><UiLabel for="ta">Catatan</UiLabel><UiTextarea id="ta" placeholder="Tulis catatan untuk dosen wali..." /></div>
```

Teks berformat: [`RichTextEditor`](./rich-text-editor).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Textarea } from '@unuy/vue/textarea'
```

Komponen: `UiTextarea`

API lengkap (props, events, slots) sama dengan [shadcn-vue Textarea](https://www.shadcn-vue.com/docs/components/textarea); style sudah memakai token UNU.
