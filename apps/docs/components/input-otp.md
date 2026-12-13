<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input Otp

A one-time code input (vue-input-otp). For one digit per box without special paste handling there is also [`PinInput`](./pin-input).

<script setup>
import { ref } from 'vue'
const otp = ref('')
</script>

<Demo>
<UiInputOTP v-model="otp" :maxlength="6">
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="0" /><UiInputOTPSlot :index="1" /><UiInputOTPSlot :index="2" />
  </UiInputOTPGroup>
  <UiInputOTPSeparator />
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="3" /><UiInputOTPSlot :index="4" /><UiInputOTPSlot :index="5" />
  </UiInputOTPGroup>
</UiInputOTP>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const otp = ref('')
</script>

<template>
<UiInputOTP v-model="otp" :maxlength="6">
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="0" /><UiInputOTPSlot :index="1" /><UiInputOTPSlot :index="2" />
  </UiInputOTPGroup>
  <UiInputOTPSeparator />
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="3" /><UiInputOTPSlot :index="4" /><UiInputOTPSlot :index="5" />
  </UiInputOTPGroup>
</UiInputOTP>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@unuy/vue/input-otp'
```

Components: `UiInputOTP`, `UiInputOTPGroup`, `UiInputOTPSeparator`, `UiInputOTPSlot`

The full API (props, events, slots) is the same as [shadcn-vue Input Otp](https://www.shadcn-vue.com/docs/components/input-otp); styles already use the UNU tokens.
