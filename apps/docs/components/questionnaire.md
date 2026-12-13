<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Questionnaire

Kuesioner bertahap (satu pertanyaan per langkah) dengan validasi, pilihan, dan navigasi. Cocok untuk survei kepuasan atau EDOM.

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

Untuk form biasa (semua field sekaligus) pakai [`DynamicForm`](./dynamic-form).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireError, QuestionnaireInput, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle } from '@unuy/vue/questionnaire'
```

Komponen: `UiQuestionnaire`, `UiQuestionnaireActions`, `UiQuestionnaireChoice`, `UiQuestionnaireChoiceDescription`, `UiQuestionnaireChoices`, `UiQuestionnaireDescription`, `UiQuestionnaireError`, `UiQuestionnaireInput`, `UiQuestionnaireItem`, `UiQuestionnaireNext`, `UiQuestionnairePrevious`, `UiQuestionnaireProgress`, `UiQuestionnaireSkip`, `UiQuestionnaireSubmit`, `UiQuestionnaireTitle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Questionnaire](https://www.shadcn-vue.com/docs/components/questionnaire); style sudah memakai token UNU.
