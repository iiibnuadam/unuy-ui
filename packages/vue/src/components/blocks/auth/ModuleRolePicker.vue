<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { ArrowLeft, ArrowUp, ChevronRight, Database, ShieldCheck } from "@lucide/vue"
import { cn } from "cn"
import { computed, watch } from "vue"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { unuLogo } from "@/lib/unu-logo"

export interface PickerRole {
  value: string
  label: string
  description?: string
}

export interface PickerModule {
  id: string
  name: string
  /** Short code shown under the name, e.g. "SKD". */
  code?: string
  icon?: Component
  roles: PickerRole[]
}

export interface ModuleRolePickerLabels {
  session: string
  modules: string
  roles: string
  empty: string
  /** "{n} Role" badge; `{n}` is replaced by the number of roles. */
  roleCount: string
  back: string
  submit: string
}

const props = withDefaults(defineProps<{
  modules: PickerModule[]
  title?: string
  userName?: string
  userEmail?: string
  /** Logo URL. Default: the UNU Yogyakarta emblem. */
  logoSrc?: string
  loading?: boolean
  /** Hide the "Kembali" button. */
  hideBack?: boolean
  labels?: Partial<ModuleRolePickerLabels>
  class?: HTMLAttributes["class"]
}>(), {
  title: "Sistem Akademik UNU Yogyakarta",
  logoSrc: unuLogo,
})

const emit = defineEmits<{
  submit: [value: { module: PickerModule, role: PickerRole }]
  back: []
}>()

const moduleId = defineModel<string>("module")
const roleValue = defineModel<string>("role")

const t = computed<ModuleRolePickerLabels>(() => ({
  session: "Sesi akun aktif:",
  modules: "Pilih Modul",
  roles: "Pilih Hak Akses / Peran",
  empty: "Pilih salah satu modul untuk menampilkan hak akses Anda.",
  roleCount: "{n} Role",
  back: "Kembali",
  submit: "Masuk ke Modul",
  ...props.labels,
}))

const current = computed(() => props.modules.find(m => m.id === moduleId.value))
const role = computed(() => current.value?.roles.find(r => r.value === roleValue.value))

// A role belongs to one module: picking another module clears it.
watch(moduleId, () => {
  if (!current.value?.roles.some(r => r.value === roleValue.value))
    roleValue.value = undefined
})

function submit() {
  if (current.value && role.value)
    emit("submit", { module: current.value, role: role.value })
}

const option = "bg-card focus-visible:ring-ring/50 flex w-full items-center gap-4 rounded-xl border border-transparent p-4 text-left shadow-2xs transition-colors outline-none hover:border-border focus-visible:ring-3 data-[state=checked]:border-primary data-[state=checked]:ring-1 data-[state=checked]:ring-primary"
</script>

<template>
  <form
    data-slot="module-role-picker"
    :class="cn('bg-card text-card-foreground mx-auto w-full max-w-4xl rounded-2xl border p-6 shadow-sm sm:p-10', props.class)"
    @submit.prevent="submit"
  >
    <header class="flex flex-col items-center gap-3 text-center">
      <slot name="logo">
        <span class="bg-accent/50 flex size-14 items-center justify-center rounded-xl border">
          <img :src="logoSrc" alt="" class="size-10 object-contain">
        </span>
      </slot>
      <h1 class="text-2xl font-bold">{{ title }}</h1>
      <p v-if="userName || userEmail" class="text-muted-foreground flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm">
        {{ t.session }}
        <span v-if="userName" class="bg-muted text-foreground rounded-md px-2 py-0.5 font-semibold">{{ userName }}</span>
        <span v-if="userEmail">({{ userEmail }})</span>
      </p>
    </header>

    <Separator class="my-8" />

    <div class="grid gap-8 md:grid-cols-2">
      <section>
        <h2 id="mrp-modules" class="text-primary mb-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
          <Database class="size-4" aria-hidden="true" /> {{ t.modules }}
        </h2>
        <div role="radiogroup" aria-labelledby="mrp-modules" class="bg-muted/40 space-y-2 rounded-2xl border p-2">
          <button
            v-for="m in modules"
            :key="m.id"
            type="button"
            role="radio"
            :aria-checked="moduleId === m.id"
            :data-state="moduleId === m.id ? 'checked' : 'unchecked'"
            :class="cn(option, 'group')"
            @click="moduleId = m.id"
          >
            <span class="bg-muted text-muted-foreground group-data-[state=checked]:bg-accent group-data-[state=checked]:text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
              <component :is="m.icon ?? Database" class="size-5" aria-hidden="true" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-semibold">{{ m.name }}</span>
              <span v-if="m.code" class="text-muted-foreground block text-xs font-semibold uppercase">{{ m.code }}</span>
            </span>
            <span class="group-data-[state=checked]:bg-primary group-data-[state=checked]:text-primary-foreground shrink-0 rounded-md px-2 py-0.5 text-xs font-bold uppercase">
              {{ t.roleCount.replace("{n}", String(m.roles.length)) }}
            </span>
          </button>
        </div>
      </section>

      <section>
        <h2 id="mrp-roles" class="text-primary mb-3 flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
          <ShieldCheck class="size-4" aria-hidden="true" /> {{ t.roles }}
        </h2>
        <div v-if="!current" class="text-muted-foreground flex min-h-48 flex-col items-center justify-center gap-4 rounded-2xl border p-8 text-center text-sm font-medium">
          <ArrowUp class="text-primary size-5 md:hidden" aria-hidden="true" />
          <ArrowLeft class="text-primary hidden size-5 md:block" aria-hidden="true" />
          <p class="max-w-60">{{ t.empty }}</p>
        </div>
        <div v-else role="radiogroup" aria-labelledby="mrp-roles" class="bg-muted/40 space-y-2 rounded-2xl border p-2">
          <button
            v-for="r in current.roles"
            :key="r.value"
            type="button"
            role="radio"
            :aria-checked="roleValue === r.value"
            :data-state="roleValue === r.value ? 'checked' : 'unchecked'"
            :class="cn(option, 'group')"
            @click="roleValue = r.value"
          >
            <span class="border-input group-data-[state=checked]:border-primary flex size-5 shrink-0 items-center justify-center rounded-full border-2" aria-hidden="true">
              <span class="bg-primary size-2.5 rounded-full opacity-0 group-data-[state=checked]:opacity-100" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-semibold">{{ r.label }}</span>
              <span v-if="r.description" class="text-muted-foreground block text-sm">{{ r.description }}</span>
            </span>
          </button>
        </div>
      </section>
    </div>

    <Separator class="my-8" />

    <div class="flex gap-3">
      <Button v-if="!hideBack" type="button" variant="outline" size="lg" @click="emit('back')">{{ t.back }}</Button>
      <Button type="submit" size="lg" class="flex-1" :disabled="!role" :loading="loading">
        {{ t.submit }} <ChevronRight aria-hidden="true" />
      </Button>
    </div>
  </form>
</template>
