<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Switch

An on/off switch for settings that apply at once. The default size is 44×24 (Preline); `size="sm"` is the small one; `icons` shows ✕/✓ inside the switch.

<Demo>
<div class="grid gap-4">
  <div class="flex items-center gap-2"><UiSwitch id="sw" default-value /><UiLabel for="sw">Tampilkan nilai ke mahasiswa</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw2" default-value icons /><UiLabel for="sw2">HTTPS Redirect</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw3" size="sm" /><UiLabel for="sw3">Mode ringkas</UiLabel></div>
</div>
</Demo>

```vue
<div class="grid gap-4">
  <div class="flex items-center gap-2"><UiSwitch id="sw" default-value /><UiLabel for="sw">Tampilkan nilai ke mahasiswa</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw2" default-value icons /><UiLabel for="sw2">HTTPS Redirect</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw3" size="sm" /><UiLabel for="sw3">Mode ringkas</UiLabel></div>
</div>
```

For a settings page full of switches use the [Settings](/blocks/settings) block.

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Switch } from '@unuy/vue/switch'
```

Components: `UiSwitch`

The full API (props, events, slots) is the same as [shadcn-vue Switch](https://www.shadcn-vue.com/docs/components/switch); styles already use the UNU tokens.
