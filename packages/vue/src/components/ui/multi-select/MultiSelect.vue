<script setup lang="ts">
import { ref } from "vue"
import { Check, ChevronDown, X } from "@lucide/vue"
import { cn } from "cn"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"

interface Option {
  value: string
  label: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string[]
    options: Option[]
    placeholder?: string
    searchPlaceholder?: string
    emptyText?: string
    disabled?: boolean
    /** Maximum number of selected options; others are disabled once reached. */
    max?: number
    invalid?: boolean
    id?: string
    class?: string
  }>(),
  {
    placeholder: "Pilih...",
    searchPlaceholder: "Cari...",
    emptyText: "Tidak ada data",
    disabled: false,
  }
)

const emit = defineEmits<{
  "update:modelValue": [value: string[]]
}>()

const open = ref(false)

function isSelected(value: string): boolean {
  return props.modelValue.includes(value)
}

function toggle(value: string) {
  const current = props.modelValue
  if (!current.includes(value) && props.max !== undefined && current.length >= props.max) return
  const next = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value]
  emit("update:modelValue", next)
}

function remove(value: string) {
  emit(
    "update:modelValue",
    props.modelValue.filter((v) => v !== value)
  )
}
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <button
        type="button"
        role="combobox"
        :aria-expanded="open"
        :id="id"
        :disabled="disabled"
        :aria-invalid="invalid || undefined"
        :class="cn('aria-invalid:border-destructive aria-invalid:ring-destructive/20', props.class)"
        class="w-full min-h-11.5 px-4 py-2 text-sm bg-background border border-input rounded-lg transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 text-left cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
      >
        <template v-if="modelValue.length === 0">
          <div class="flex items-center justify-between">
            <span class="text-muted-foreground">
              {{ placeholder }}
            </span>
            <ChevronDown class="ml-1 h-4 w-4 shrink-0 opacity-50" />
          </div>
        </template>

        <template v-else>
          <span class="flex flex-wrap items-center gap-1 flex-1">
            <span
              v-for="value in modelValue"
              :key="value"
              class="flex items-center gap-1 bg-secondary text-secondary-foreground text-xs px-2 py-0.5 rounded-full font-medium border"
            >
              {{ options.find((o) => o.value === value)?.label ?? value }}
              <span
                role="button"
                tabindex="0"
                class="p-0.5 hover:bg-muted rounded-full transition-colors cursor-pointer"
                @click.stop="remove(value)"
                @keydown.enter.stop="remove(value)"
              >
                <X class="w-2.5 h-2.5" />
              </span>
            </span>
          </span>
        </template>
      </button>
    </PopoverTrigger>
    <PopoverContent class="w-full p-0" align="start">
      <Command>
        <CommandInput :placeholder="searchPlaceholder" />
        <CommandEmpty>{{ emptyText }}</CommandEmpty>
        <CommandGroup class="max-h-64 overflow-auto">
          <CommandItem
            v-for="option in options"
            :key="option.value"
            :value="option.label"
            @select="toggle(option.value)"
          >
            <div
              :class="
                cn(
                  'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                  isSelected(option.value)
                    ? 'bg-primary text-primary-foreground'
                    : 'opacity-50'
                )
              "
            >
              <Check v-if="isSelected(option.value)" class="h-3 w-3" />
            </div>
            {{ option.label }}
          </CommandItem>
        </CommandGroup>
      </Command>
    </PopoverContent>
  </Popover>
</template>
