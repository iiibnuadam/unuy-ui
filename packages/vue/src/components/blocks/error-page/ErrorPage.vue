<script setup lang="ts">
import { ArrowLeft } from "@lucide/vue"
import { computed } from "vue"
import type { IllustrationName } from "@/components/ui/illustration"
import { Button } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"

const props = withDefaults(defineProps<{
  code?: number | string
  title?: string
  description?: string
  homeHref?: string
  homeLabel?: string
  /** Illustration by name (e.g. `locked` for 403, `connection-error` for 500); replaces the big code number. */
  illustration?: IllustrationName
  /** Your own picture URL; replaces the big code number. */
  image?: string
}>(), { code: 404, homeHref: "/", homeLabel: "Kembali ke beranda" })

defineEmits<{ retry: [] }>()

const copy: Record<string, [string, string]> = {
  401: ["Sesi berakhir", "Silakan masuk kembali untuk melanjutkan."],
  403: ["Akses ditolak", "Anda tidak memiliki izin untuk membuka halaman ini."],
  404: ["Halaman tidak ditemukan", "Halaman yang Anda cari tidak ada atau sudah dipindahkan."],
  500: ["Terjadi kesalahan", "Ada masalah di server kami. Coba lagi beberapa saat lagi."],
  503: ["Sedang dalam pemeliharaan", "Kami sedang melakukan pemeliharaan. Silakan kembali nanti."],
}
const text = computed(() => copy[String(props.code)] ?? copy[500]!)
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center justify-center gap-6 p-6 text-center">
    <img v-if="image" :src="image" alt="" class="w-48 max-w-full">
    <Illustration v-else-if="illustration" :name="illustration" class="w-56" />
    <p v-else class="text-primary text-7xl font-semibold tabular-nums">{{ code }}</p>
    <div class="space-y-2">
      <h1 class="text-2xl font-semibold">{{ title ?? text[0] }}</h1>
      <p class="text-muted-foreground max-w-md">{{ description ?? text[1] }}</p>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <Button as="a" :href="homeHref"><ArrowLeft /> {{ homeLabel }}</Button>
      <Button v-if="Number(code) >= 500" variant="outline" @click="$emit('retry')">Coba lagi</Button>
      <slot />
    </div>
  </main>
</template>
