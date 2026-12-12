<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ZodTypeAny } from "zod"
import type { FieldConfig } from "./types"
import { toTypedSchema } from "@vee-validate/zod"
import { cn } from "cn"
import { Field as VeeField, useForm } from "vee-validate"
import { defineAsyncComponent } from "vue"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { FileUpload } from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { MultiSelect } from "@/components/ui/multi-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

// TipTap is ~400 KB: load it only when a form has a richtext field.
const RichTextEditor = defineAsyncComponent(() => import("@/components/ui/rich-text-editor/RichTextEditor.vue"))

const props = withDefaults(defineProps<{
  fields: FieldConfig[]
  /** Zod object schema for validation. */
  schema?: ZodTypeAny
  initialValues?: Record<string, any>
  /** 1 or 2 columns on md+ screens. */
  columns?: 1 | 2
  submitText?: string
  cancelText?: string
  /** Hide built-in buttons (render your own in the `actions` slot). */
  hideActions?: boolean
  loading?: boolean
  class?: HTMLAttributes["class"]
}>(), { columns: 1, submitText: "Simpan", cancelText: "Batal" })

const emit = defineEmits<{
  submit: [values: Record<string, any>]
  cancel: []
}>()

const form = useForm({
  validationSchema: props.schema ? toTypedSchema(props.schema) : undefined,
  initialValues: props.initialValues,
})

const onSubmit = form.handleSubmit(values => emit("submit", values as Record<string, any>))

defineExpose({ form })
</script>

<template>
  <form data-slot="dynamic-form" :class="cn('space-y-6', props.class)" novalidate @submit="onSubmit">
    <div :class="cn('grid grid-cols-1 gap-4', columns === 2 && 'md:grid-cols-2')">
      <template v-for="f in fields" :key="f.name">
        <VeeField v-if="!f.showIf || f.showIf(form.values)" v-slot="{ field, errors, handleChange, value }" :name="f.name">
          <Field
            :data-invalid="!!errors.length || undefined"
            :orientation="f.type === 'checkbox' || f.type === 'switch' ? 'horizontal' : 'vertical'"
            :class="f.colSpan === 2 && 'md:col-span-2'"
          >
            <FieldLabel v-if="f.label && f.type !== 'checkbox' && f.type !== 'switch'" :for="f.name">{{ f.label }}</FieldLabel>

            <slot v-if="f.type === 'custom'" :name="`field-${f.name}`" :field="field" :value="value" :handle-change="handleChange" :errors="errors" />
            <Textarea v-else-if="f.type === 'textarea'" :id="f.name" :name="field.name" :model-value="value ?? ''" :rows="f.rows ?? 4" :placeholder="f.placeholder" :disabled="f.disabled" :aria-invalid="!!errors.length" @update:model-value="handleChange" @blur="field.onBlur" />
            <Select v-else-if="f.type === 'select'" :model-value="value" :disabled="f.disabled" @update:model-value="handleChange">
              <SelectTrigger :id="f.name" class="w-full" :aria-invalid="!!errors.length"><SelectValue :placeholder="f.placeholder ?? 'Pilih...'" /></SelectTrigger>
              <SelectContent>
                <SelectItem v-for="o in f.options" :key="o.value" :value="o.value">{{ o.label }}</SelectItem>
              </SelectContent>
            </Select>
            <MultiSelect v-else-if="f.type === 'multiselect'" :model-value="value ?? []" :options="f.options ?? []" :placeholder="f.placeholder" :disabled="f.disabled" @update:model-value="handleChange" />
            <RadioGroup v-else-if="f.type === 'radio'" :model-value="value" :disabled="f.disabled" @update:model-value="handleChange">
              <label v-for="o in f.options" :key="o.value" class="flex items-center gap-2 text-sm">
                <RadioGroupItem :value="o.value" /> {{ o.label }}
              </label>
            </RadioGroup>
            <template v-else-if="f.type === 'checkbox' || f.type === 'switch'">
              <component :is="f.type === 'checkbox' ? Checkbox : Switch" :id="f.name" :model-value="!!value" :disabled="f.disabled" @update:model-value="handleChange" />
              <FieldLabel v-if="f.label" :for="f.name" class="font-normal">{{ f.label }}</FieldLabel>
            </template>
            <DatePicker v-else-if="f.type === 'date'" :model-value="value" :placeholder="f.placeholder" :disabled="f.disabled" @update:model-value="handleChange" />
            <FileUpload v-else-if="f.type === 'file'" :model-value="value ?? []" :accept="f.accept" :multiple="f.multiple" :disabled="f.disabled" @update:model-value="handleChange" />
            <RichTextEditor v-else-if="f.type === 'richtext'" :model-value="value ?? ''" :placeholder="f.placeholder" :disabled="f.disabled" @update:model-value="handleChange" />
            <Input v-else :id="f.name" :name="field.name" :model-value="value ?? ''" :type="f.type" :placeholder="f.placeholder" :disabled="f.disabled" :aria-invalid="!!errors.length" @update:model-value="handleChange" @blur="field.onBlur" />

            <FieldDescription v-if="f.description">{{ f.description }}</FieldDescription>
            <FieldError v-if="errors.length">{{ errors[0] }}</FieldError>
          </Field>
        </VeeField>
      </template>
    </div>

    <slot name="actions" :submitting="form.isSubmitting.value">
      <div v-if="!hideActions" class="flex justify-end gap-2">
        <Button type="button" variant="outline" @click="emit('cancel')">{{ cancelText }}</Button>
        <Button type="submit" :loading="loading || form.isSubmitting.value">{{ submitText }}</Button>
      </div>
    </slot>
  </form>
</template>
