<script setup lang="ts">
import { Mail, MapPin, Phone } from "@lucide/vue"
import { computed, reactive } from "vue"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import LandingSection from "./LandingSection.vue"

export interface ContactPayload { name: string, email: string, message: string }
export interface ContactLabels { name: string, email: string, message: string, submit: string }

const props = withDefaults(defineProps<{
  id?: string
  title?: string
  description?: string
  email?: string
  phone?: string
  address?: string
  loading?: boolean
  /** Form text; pass only the keys you change. */
  labels?: Partial<ContactLabels>
}>(), { title: "Hubungi kami" })
const t = computed<ContactLabels>(() => ({ name: "Nama", email: "Email", message: "Pesan", submit: "Kirim pesan", ...props.labels }))

const emit = defineEmits<{ submit: [payload: ContactPayload] }>()
const form = reactive<ContactPayload>({ name: "", email: "", message: "" })
</script>

<template>
  <LandingSection :id="id" :title="title" :description="description">
    <div class="grid gap-10 lg:grid-cols-2">
      <ul class="space-y-5 text-sm">
        <li v-if="email" class="flex items-center gap-3"><Mail class="text-primary size-5" /><a :href="`mailto:${email}`" class="hover:underline">{{ email }}</a></li>
        <li v-if="phone" class="flex items-center gap-3"><Phone class="text-primary size-5" />{{ phone }}</li>
        <li v-if="address" class="flex items-start gap-3"><MapPin class="text-primary size-5 shrink-0" />{{ address }}</li>
        <slot name="info" />
      </ul>
      <form class="bg-card space-y-4 rounded-xl border p-6" @submit.prevent="emit('submit', { ...form })">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2"><Label for="contact-name">{{ t.name }}</Label><Input id="contact-name" v-model="form.name" required autocomplete="name" /></div>
          <div class="space-y-2"><Label for="contact-email">{{ t.email }}</Label><Input id="contact-email" v-model="form.email" type="email" required autocomplete="email" /></div>
        </div>
        <div class="space-y-2"><Label for="contact-message">{{ t.message }}</Label><Textarea id="contact-message" v-model="form.message" rows="5" required /></div>
        <Button type="submit" :loading="loading">{{ t.submit }}</Button>
      </form>
    </div>
  </LandingSection>
</template>
