<script setup lang="ts">
import { ref } from "vue"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { PinInput, PinInputGroup, PinInputSlot } from "@/components/ui/pin-input"
import AuthHeading from "./AuthHeading.vue"

const props = withDefaults(defineProps<{
  length?: number
  /** Where the code was sent, e.g. a masked email. */
  destination?: string
  loading?: boolean
  error?: string | null
}>(), { length: 6 })

const emit = defineEmits<{ submit: [code: string], resend: [] }>()
const code = ref<(number | undefined)[]>([])

function submit() {
  const value = code.value.join("")
  if (value.length === props.length) emit("submit", value)
}
</script>

<template>
  <div class="space-y-6">
    <AuthHeading title="Verifikasi kode" :description="destination ? `Masukkan kode yang dikirim ke ${destination}.` : 'Masukkan kode verifikasi.'" />
    <Alert v-if="error" variant="destructive"><AlertDescription>{{ error }}</AlertDescription></Alert>
    <form class="space-y-4" @submit.prevent="submit">
      <PinInput v-model="code" otp type="number" class="justify-center" @complete="submit">
        <PinInputGroup>
          <PinInputSlot v-for="(_, i) in length" :key="i" :index="i" />
        </PinInputGroup>
      </PinInput>
      <Button type="submit" class="w-full" :loading="loading" :disabled="code.filter(v => v !== undefined).length < length">Verifikasi</Button>
    </form>
    <p class="text-muted-foreground text-center text-sm">
      Tidak menerima kode? <button type="button" class="text-primary hover:underline" @click="emit('resend')">Kirim ulang</button>
    </p>
  </div>
</template>
