<script setup lang="ts">
// Product / program landing page. Copy lives in app/data/product.ts.
// Sections are independent blocks: delete, reorder or duplicate them freely.
import type { ContactPayload } from '@unuy/vue/blocks/landing'
import { toast } from '@unuy/vue/sonner'
import { product as p } from '~/data/product'

useSeoMeta({
  title: p.seo.title,
  description: p.seo.description,
  ogTitle: p.seo.title,
  ogDescription: p.seo.description,
})

const sending = ref(false)
async function sendContact(payload: ContactPayload) {
  sending.value = true
  try {
    await $fetch('/api/contact', { method: 'POST', body: payload })
    toast.success('Pesan terkirim. Kami akan membalas lewat email.')
  }
  catch (e: any) {
    toast.error(e?.data?.data?.issues?.[0]?.message ?? 'Pesan gagal dikirim, coba lagi.')
  }
  finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="bg-background text-foreground">
    <UiLandingNavbar :app-name="p.name" :links="p.links" :cta="{ label: 'Masuk', href: '#' }" />
    <UiHeroSection v-bind="p.hero" />
    <UiStatsSection :stats="p.stats" />
    <UiFeatureGrid id="fitur" eyebrow="Fitur" title="Semua kebutuhan akademik di satu tempat" :features="p.features" />
    <UiTestimonialSection title="Kata mereka" :testimonials="p.testimonials" />
    <UiPricingSection id="harga" title="Paket implementasi" :plans="p.plans" />
    <UiFaqSection id="faq" :faqs="p.faqs" />
    <UiCtaSection title="Siap memindahkan proses akademik ke satu aplikasi?" description="Tim kami membantu migrasi data dari sistem lama." :primary="{ label: 'Jadwalkan demo', href: '#kontak' }" />
    <UiContactSection id="kontak" v-bind="p.contact" :loading="sending" @submit="sendContact" />
    <UiLandingFooter :app-name="p.name" :description="p.footer.description" :columns="p.footer.columns" />
  </div>
</template>
