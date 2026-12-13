<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Pin Input

One box per PIN digit (the value is `number[]` with `type="number"`). Used in [`OtpForm`](/blocks/auth).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { PinInput, PinInputGroup, PinInputSlot } from '@unuy/vue/pin-input'
```

Components: `UiPinInput`, `UiPinInputGroup`, `UiPinInputSeparator`, `UiPinInputSlot`

The full API (props, events, slots) is the same as [shadcn-vue Pin Input](https://www.shadcn-vue.com/docs/components/pin-input); styles already use the UNU tokens.
