<script setup lang="ts">
// Campus / admissions page (web-pmb, web-unu style). Copy lives in app/data/campus.ts.
import { img, logo } from '~/data/campus'

const content = useContent()
const c = computed(() => content.value.campus)

useSeoMeta({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  ogImage: img('photo-1541339907198-e08756dedf3f', 1200),
})
</script>

<template>
  <div class="font-sans">
    <UiCampusNavbar :logo-src="logo" :links="c.links" :login="c.login" :cta="c.register" :menu-labels="c.menu">
      <template #actions="{ solid }"><LocaleSwitch :inverted="!solid" /></template>
    </UiCampusNavbar>
    <UiCampusHero v-bind="c.hero" :image="img('photo-1541339907198-e08756dedf3f')" scroll-to="#prodi" />
    <UiCampusSection id="prodi" v-bind="c.sections.why">
      <UiFeatureTiles :items="c.why" />
    </UiCampusSection>
    <UiCampusSection tone="muted" v-bind="c.sections.gallery">
      <UiGalleryCarousel :images="c.gallery" />
    </UiCampusSection>
    <UiCampusSection id="biaya" tone="dark" v-bind="c.sections.fees">
      <UiChecklistMedia :items="c.fees" :image="img('photo-1522202176988-66273c2fd55f', 1200)" dark />
    </UiCampusSection>
    <UiCampusSection id="beasiswa" tone="dark" class="pt-0 lg:pt-0" v-bind="c.sections.scholarships">
      <UiProgramCards :items="c.scholarships" :requirements-label="c.requirementsLabel" />
    </UiCampusSection>
    <UiCampusSection id="testimoni" tone="landing" v-bind="c.sections.quotes" display>
      <UiQuoteCarousel :items="c.quotes" />
    </UiCampusSection>
    <UiCampusFooter :logo-src="logo" :tagline="c.footer.tagline" :columns="c.footerColumns" :contacts="c.contacts" :note="c.footer.note" :contact-title="c.footer.contactTitle" :copyright="c.footer.copyright" />
    <UiStickyCta v-bind="c.stickyCta" />
    <UiWhatsAppFab v-bind="c.whatsapp" class="bottom-20" />
  </div>
</template>
