<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Pin Input

Kotak PIN per digit (nilai `number[]` jika `type="number"`). Dipakai di [`OtpForm`](/id/blocks/auth).

<Demo>
<UiPinInput id="pin" placeholder="○" type="number">
  <UiPinInputGroup>
    <UiPinInputSlot v-for="(_, i) in 4" :key="i" :index="i" />
  </UiPinInputGroup>
</UiPinInput>
</Demo>

```vue
<UiPinInput id="pin" placeholder="○" type="number">
  <UiPinInputGroup>
    <UiPinInputSlot v-for="(_, i) in 4" :key="i" :index="i" />
  </UiPinInputGroup>
</UiPinInput>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { PinInput, PinInputGroup, PinInputSlot } from '@unuy/vue/pin-input'
```

Komponen: `UiPinInput`, `UiPinInputGroup`, `UiPinInputSeparator`, `UiPinInputSlot`

API lengkap (props, events, slots) sama dengan [shadcn-vue Pin Input](https://www.shadcn-vue.com/docs/components/pin-input); style sudah memakai token UNU.
