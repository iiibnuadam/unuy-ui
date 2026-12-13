<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Stepper

The steps of a process (e.g. PMB admission).

<script setup>
const steps = [{ step: 1, title: 'Biodata' }, { step: 2, title: 'Berkas' }, { step: 3, title: 'Pembayaran' }]
</script>

<Demo>
<UiStepper :default-value="2" class="flex w-full max-w-lg items-start gap-2">
  <UiStepperItem v-for="s in steps" :key="s.step" :step="s.step" class="relative flex flex-1 flex-col items-center gap-2">
    <UiStepperTrigger class="flex flex-col items-center gap-2">
      <UiStepperIndicator>{{ s.step }}</UiStepperIndicator>
      <UiStepperTitle>{{ s.title }}</UiStepperTitle>
    </UiStepperTrigger>
    <UiStepperSeparator v-if="s.step !== steps.length" class="absolute top-4 right-[calc(-50%+20px)] left-[calc(50%+20px)]" />
  </UiStepperItem>
</UiStepper>
</Demo>

```vue
<script setup lang="ts">
const steps = [{ step: 1, title: 'Biodata' }, { step: 2, title: 'Berkas' }, { step: 3, title: 'Pembayaran' }]
</script>

<template>
<UiStepper :default-value="2" class="flex w-full max-w-lg items-start gap-2">
  <UiStepperItem v-for="s in steps" :key="s.step" :step="s.step" class="relative flex flex-1 flex-col items-center gap-2">
    <UiStepperTrigger class="flex flex-col items-center gap-2">
      <UiStepperIndicator>{{ s.step }}</UiStepperIndicator>
      <UiStepperTitle>{{ s.title }}</UiStepperTitle>
    </UiStepperTrigger>
    <UiStepperSeparator v-if="s.step !== steps.length" class="absolute top-4 right-[calc(-50%+20px)] left-[calc(50%+20px)]" />
  </UiStepperItem>
</UiStepper>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Stepper, StepperIndicator, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@unuy/vue/stepper'
```

Components: `UiStepper`, `UiStepperDescription`, `UiStepperIndicator`, `UiStepperItem`, `UiStepperSeparator`, `UiStepperTitle`, `UiStepperTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Stepper](https://www.shadcn-vue.com/docs/components/stepper); styles already use the UNU tokens.
