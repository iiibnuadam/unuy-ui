<script setup lang="ts">
// Product / program landing page. Copy lives in app/data/product.ts.
// Sections are independent blocks: delete, reorder or duplicate them freely.
import type { ContactPayload } from '@unuy/vue/blocks/landing'
import { toast } from '@unuy/vue/sonner'

const content = useContent()
const p = computed(() => content.value.product)

useSeoMeta({
  title: () => p.value.seo.title,
  description: () => p.value.seo.description,
  ogTitle: () => p.value.seo.title,
  ogDescription: () => p.value.seo.description,
})

const sending = ref(false)
async function sendContact(payload: ContactPayload) {
  sending.value = true
  try {
    await $fetch('/api/contact', { method: 'POST', body: payload })
    toast.success(p.value.contactToast.sent)
  }
  catch (e: any) {
    toast.error(e?.data?.data?.issues?.[0]?.message ?? p.value.contactToast.failed)
  }
  finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="bg-background text-foreground">
    <UiLandingNavbar :app-name="p.name" :links="p.links" :cta="p.login" :menu-labels="p.menu">
      <template #actions><LocaleSwitch /></template>
    </UiLandingNavbar>
    <UiHeroSection v-bind="p.hero" />
    <UiStatsSection :stats="p.stats" />
    <UiFeatureGrid id="fitur" v-bind="p.featuresHeading" :features="p.features" />
    <UiTestimonialSection :title="p.testimonialsTitle" :testimonials="p.testimonials" />
    <UiPricingSection id="harga" :title="p.plansTitle" :popular-label="p.popularLabel" :plans="p.plans" />
    <UiFaqSection id="faq" :title="p.faqTitle" :faqs="p.faqs" />
    <UiCtaSection v-bind="p.cta" />
    <UiContactSection id="kontak" v-bind="p.contact" :loading="sending" @submit="sendContact" />
    <UiLandingFooter :app-name="p.name" :description="p.footer.description" :columns="p.footer.columns" />
  </div>
</template>
