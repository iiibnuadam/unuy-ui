<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input Otp

Input kode OTP (vue-input-otp). Untuk angka per kotak tanpa paste-handling khusus ada juga [`PinInput`](./pin-input).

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@unuy/vue/input-otp'
```

Komponen: `UiInputOTP`, `UiInputOTPGroup`, `UiInputOTPSeparator`, `UiInputOTPSlot`

API lengkap (props, events, slots) sama dengan [shadcn-vue Input Otp](https://www.shadcn-vue.com/docs/components/input-otp); style sudah memakai token UNU.
