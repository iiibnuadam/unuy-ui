<script setup lang="ts">
import { computed } from "vue"
import { Button } from "@/components/ui/button"

const props = withDefaults(defineProps<{
  code?: number | string
  title?: string
  description?: string
  homeHref?: string
}>(), { code: 404, homeHref: "/" })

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
    <p class="text-primary text-7xl font-semibold tabular-nums">{{ code }}</p>
    <div class="space-y-2">
      <h1 class="text-2xl font-semibold">{{ title ?? text[0] }}</h1>
      <p class="text-muted-foreground max-w-md">{{ description ?? text[1] }}</p>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <Button as="a" :href="homeHref">Kembali ke beranda</Button>
      <Button v-if="Number(code) >= 500" variant="outline" @click="$emit('retry')">Coba lagi</Button>
      <slot />
    </div>
  </main>
</template>
