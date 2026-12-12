<script setup lang="ts">
// Template: campus / admissions landing (web-pmb, web-unu, ortu-asuh style), built from campus blocks.
import { Briefcase, Globe2, GraduationCap, Lightbulb, Mail, MapPin, Phone, Rocket, Users } from '@lucide/vue'

const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`
const logo = 'https://siakad.digitalunuy.id/_nuxt/logo-unu.C3zdkWrt.svg'

const links = [
  { label: 'Program Studi', href: '#prodi' },
  { label: 'Biaya', href: '#biaya' },
  { label: 'Beasiswa', href: '#beasiswa' },
  { label: 'Testimoni', href: '#testimoni' },
]
const why = [
  { title: 'Kurikulum berbasis industri', description: 'Materi disusun bersama mitra industri, jadi yang kamu pelajari langsung terpakai.', icon: Briefcase },
  { title: 'Jaringan global', description: 'Kolaborasi dengan kampus dan perusahaan di lebih dari 20 negara.', icon: Globe2 },
  { title: 'Dosen praktisi', description: 'Belajar dari dosen yang aktif di dunia kerja dan riset.', icon: Users },
  { title: 'Inkubator startup', description: 'Pendampingan ide bisnis sampai pendanaan awal.', icon: Rocket },
  { title: 'Riset & inovasi', description: 'Hibah riset mahasiswa setiap semester.', icon: Lightbulb },
  { title: 'Peringkat 375 dunia', description: 'Diakui WURI sebagai kampus inovatif.', icon: GraduationCap },
]
const fees = [
  { title: 'UKT mulai Rp 2,5 juta per semester', description: 'Tanpa uang gedung dan biaya tersembunyi.' },
  { title: 'Bisa dicicil', description: 'Pembayaran UKT bisa dibagi menjadi 3 kali per semester.' },
  { title: 'Fasilitas lengkap', description: 'Laboratorium, perpustakaan digital, dan coworking space.' },
]
const scholarships = [
  { title: 'Beasiswa Prestasi', badge: 'Gratis 100%', subtitle: 'Jalur rapor & lomba', benefits: ['Bebas UKT 8 semester', 'Uang saku bulanan', 'Mentoring karier'], requirements: ['Rata-rata rapor ≥ 85', 'Juara lomba tingkat provinsi'] },
  { title: 'KIP Kuliah', badge: 'Pemerintah', subtitle: 'Jalur ekonomi', benefits: ['Bebas UKT', 'Biaya hidup'], requirements: ['Terdaftar DTKS', 'Lulus seleksi'] },
  { title: 'Beasiswa Santri', badge: 'Diskon 50%', subtitle: 'Jalur pesantren', benefits: ['Potongan UKT 50%', 'Pembinaan keagamaan'], requirements: ['Surat keterangan pesantren'] },
  { title: 'Beasiswa Yayasan', badge: 'Diskon 25%', subtitle: 'Jalur umum', benefits: ['Potongan UKT 25%', 'Program magang'], requirements: ['Lulus tes seleksi'] },
]
const quotes = [
  { quote: 'Proyek-proyek di kelas bikin portofolio saya siap sebelum lulus.', name: 'Rizky Pratama', role: 'Software Engineer di Gojek', tag: 'Informatika', avatar: 'https://i.pravatar.cc/120?img=12' },
  { quote: 'Dosennya praktisi, jadi diskusinya selalu nyambung dengan dunia kerja.', name: 'Siti Nurhaliza', role: 'Auditor di PwC', tag: 'Akuntansi', avatar: 'https://i.pravatar.cc/120?img=47' },
  { quote: 'Inkubator kampus membantu startup saya mendapat pendanaan pertama.', name: 'Ahmad Fauzi', role: 'Founder Tanikita', tag: 'Manajemen', avatar: 'https://i.pravatar.cc/120?img=33' },
]
const gallery = [
  { src: img('photo-1627556704302-624286467c65', 800), alt: 'Wisuda', caption: 'Wisuda 2025' },
  { src: img('photo-1522202176988-66273c2fd55f', 800), alt: 'Diskusi kelompok', caption: 'Belajar kolaboratif' },
  { src: img('photo-1524178232363-1fb2b075b655', 800), alt: 'Kelas', caption: 'Kelas interaktif' },
  { src: img('photo-1517486808906-6ca8b3f04846', 800), alt: 'Perpustakaan', caption: 'Perpustakaan' },
  { src: img('photo-1541339907198-e08756dedf3f', 800), alt: 'Kampus', caption: 'Kampus terpadu' },
]
const footerColumns = [
  { title: 'Tautan Singkat', links: [{ label: 'Beranda', href: '#' }, { label: 'Biaya', href: '#biaya' }, { label: 'Beasiswa', href: '#beasiswa' }] },
  { title: 'Program Studi', links: [{ label: 'Informatika', href: '#' }, { label: 'Akuntansi', href: '#' }, { label: 'Manajemen', href: '#' }] },
]
const contacts = [
  { icon: Phone, text: '0812-0000-0000', href: 'tel:081200000000' },
  { icon: Mail, text: 'pmb@unu-jogja.ac.id', href: 'mailto:pmb@unu-jogja.ac.id' },
  { icon: MapPin, text: 'Jl. Ringroad Barat, Gamping, Sleman, DIY' },
]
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
