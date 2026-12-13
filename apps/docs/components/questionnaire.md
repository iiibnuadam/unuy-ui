<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Questionnaire

A step-by-step questionnaire (one question per step) with validation, choices and navigation. Good for satisfaction surveys or lecturer evaluations (EDOM).

<script setup>
import { toast } from '@unuy/vue'
const onSubmit = () => toast.success('Terima kasih, jawaban terkirim')
const items = [
  { name: 'puas', required: true },
  { name: 'saran' },
]
</script>

<Demo>
<UiQuestionnaire :items="items" class="w-full max-w-lg" @submit="onSubmit">
  <UiQuestionnaireProgress />
  <UiQuestionnaireItem name="puas" required>
    <UiQuestionnaireTitle>Seberapa puas dengan layanan akademik?</UiQuestionnaireTitle>
    <UiQuestionnaireChoices>
      <UiQuestionnaireChoice value="1">Kurang</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="2">Cukup</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="3">Puas</UiQuestionnaireChoice>
    </UiQuestionnaireChoices>
    <UiQuestionnaireError />
  </UiQuestionnaireItem>
  <UiQuestionnaireItem name="saran">
    <UiQuestionnaireTitle>Saran perbaikan</UiQuestionnaireTitle>
    <UiQuestionnaireInput placeholder="Tulis saran..." />
  </UiQuestionnaireItem>
  <UiQuestionnaireActions>
    <UiQuestionnairePrevious>Kembali</UiQuestionnairePrevious>
    <UiQuestionnaireNext>Lanjut</UiQuestionnaireNext>
    <UiQuestionnaireSubmit>Kirim</UiQuestionnaireSubmit>
  </UiQuestionnaireActions>
</UiQuestionnaire>
<UiToaster rich-colors />
</Demo>

```vue
<script setup lang="ts">
import { toast } from '@unuy/vue'
const onSubmit = () => toast.success('Terima kasih, jawaban terkirim')
const items = [
  { name: 'puas', required: true },
  { name: 'saran' },
]
</script>

<template>
<UiQuestionnaire :items="items" class="w-full max-w-lg" @submit="onSubmit">
  <UiQuestionnaireProgress />
  <UiQuestionnaireItem name="puas" required>
    <UiQuestionnaireTitle>Seberapa puas dengan layanan akademik?</UiQuestionnaireTitle>
    <UiQuestionnaireChoices>
      <UiQuestionnaireChoice value="1">Kurang</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="2">Cukup</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="3">Puas</UiQuestionnaireChoice>
    </UiQuestionnaireChoices>
    <UiQuestionnaireError />
  </UiQuestionnaireItem>
  <UiQuestionnaireItem name="saran">
    <UiQuestionnaireTitle>Saran perbaikan</UiQuestionnaireTitle>
    <UiQuestionnaireInput placeholder="Tulis saran..." />
  </UiQuestionnaireItem>
  <UiQuestionnaireActions>
    <UiQuestionnairePrevious>Kembali</UiQuestionnairePrevious>
    <UiQuestionnaireNext>Lanjut</UiQuestionnaireNext>
    <UiQuestionnaireSubmit>Kirim</UiQuestionnaireSubmit>
  </UiQuestionnaireActions>
</UiQuestionnaire>
<UiToaster rich-colors />
</template>
```

For a normal form (every field at once) use [`DynamicForm`](./dynamic-form).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle } from '@unuy/vue/questionnaire'
```

Components: `UiQuestionnaire`, `UiQuestionnaireActions`, `UiQuestionnaireChoice`, `UiQuestionnaireChoiceDescription`, `UiQuestionnaireChoices`, `UiQuestionnaireDescription`, `UiQuestionnaireError`, `UiQuestionnaireInput`, `UiQuestionnaireItem`, `UiQuestionnaireNext`, `UiQuestionnairePrevious`, `UiQuestionnaireProgress`, `UiQuestionnaireSkip`, `UiQuestionnaireSubmit`, `UiQuestionnaireTitle`

The full API (props, events, slots) is the same as [shadcn-vue Questionnaire](https://www.shadcn-vue.com/docs/components/questionnaire); styles already use the UNU tokens.
