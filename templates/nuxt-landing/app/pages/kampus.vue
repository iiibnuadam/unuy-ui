<script setup lang="ts">
// Campus / admissions page (web-pmb, web-unu style). Copy lives in app/data/campus.ts.
import { contacts, fees, footerColumns, gallery, img, links, logo, quotes, scholarships, why } from '~/data/campus'

useSeoMeta({
  title: 'Penerimaan Mahasiswa Baru',
  description: 'Kuliah yang menyiapkan kariermu sejak semester pertama. Daftar PMB UNU Yogyakarta.',
  ogImage: img('photo-1541339907198-e08756dedf3f', 1200),
})
</script>

<template>
  <div class="font-sans">
    <UiCampusNavbar :logo-src="logo" :links="links" :login="{ label: 'Masuk', href: '#' }" :cta="{ label: 'Daftar', href: '#' }" />
    <UiCampusHero
      badge="Pendaftaran Gelombang 1 dibuka"
      title="Kuliah yang menyiapkan kariermu sejak semester pertama"
      description="Professional Hub & Future Oriented University. Belajar langsung dari praktisi, terhubung dengan industri, siap kerja saat lulus."
      :image="img('photo-1541339907198-e08756dedf3f')"
      :primary="{ label: 'Daftar Sekarang', href: '#' }"
      :secondary="{ label: 'Lihat Program Studi', href: '#prodi' }"
      scroll-to="#prodi"
    />
    <UiCampusSection id="prodi" title="Kenapa harus kuliah di UNU Yogyakarta?" description="Persiapan nyata, dari pembelajaran berbasis industri sampai jaringan global.">
      <UiFeatureTiles :items="why" />
    </UiCampusSection>
    <UiCampusSection tone="muted" title="Kampus terbaik untuk berkembang dan berinovasi">
      <UiGalleryCarousel :images="gallery" />
    </UiCampusSection>
    <UiCampusSection id="biaya" tone="dark" title="Kuliah berkualitas, biaya terjangkau" description="Pendidikan berkualitas tinggi dengan biaya yang masuk akal.">
      <UiChecklistMedia :items="fees" :image="img('photo-1522202176988-66273c2fd55f', 1200)" dark />
    </UiCampusSection>
    <UiCampusSection id="beasiswa" tone="dark" class="pt-0 lg:pt-0" title="Dapatkan kesempatan kuliah dengan beasiswa">
      <UiProgramCards :items="scholarships" />
    </UiCampusSection>
    <UiCampusSection id="testimoni" tone="landing" title="Cerita alumni setelah lulus" display>
      <UiQuoteCarousel :items="quotes" />
    </UiCampusSection>
    <UiCampusFooter
      :logo-src="logo"
      :tagline="['Professional Hub & Future Oriented University.', 'Peringkat 375 Dunia versi WURI.']"
      :columns="footerColumns"
      :contacts="contacts"
      note="Penerimaan Mahasiswa Baru 2026"
    />
    <UiStickyCta text="Pendaftaran Gelombang 1 ditutup 31 Maret" :cta="{ label: 'Daftar Sekarang', href: '#' }" />
    <UiWhatsAppFab phone="6281200000000" message="Halo, saya ingin bertanya tentang pendaftaran." class="bottom-20" />
  </div>
</template>
