<script setup lang="ts">
// Template: product / program landing page built only from landing blocks.
import { BarChart3, BookOpenCheck, ShieldCheck, Smartphone, Users, Zap } from '@lucide/vue'

const links = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
]
const features = [
  { title: 'KRS online', description: 'Mahasiswa mengisi KRS, dosen wali menyetujui dari mana saja.', icon: BookOpenCheck },
  { title: 'Penilaian OBE', description: 'Nilai terhubung ke CPL dan CPMK secara otomatis.', icon: BarChart3 },
  { title: 'Hak akses berbasis peran', description: 'Admin, kaprodi, dosen, mahasiswa — masing-masing melihat yang perlu.', icon: ShieldCheck },
  { title: 'Ramah ponsel', description: 'Semua halaman nyaman dipakai di layar kecil.', icon: Smartphone },
  { title: 'Kolaborasi dosen', description: 'Susun RPKPS dan soal bersama tim pengampu.', icon: Users },
  { title: 'Cepat', description: 'Dibangun dengan Nuxt dan cache yang cermat.', icon: Zap },
]
</script>

<template>
  <div class="bg-background text-foreground">
    <UiLandingNavbar app-name="SIAKAD" :links="links" :cta="{ label: 'Masuk', href: '#' }" />
    <UiHeroSection
      badge="Semester Ganjil 2026/2027"
      title="Sistem akademik yang memudahkan seluruh sivitas"
      description="Dari KRS sampai transkrip, satu aplikasi untuk mahasiswa, dosen, dan pengelola program studi."
      :primary="{ label: 'Mulai sekarang', href: '#' }"
      :secondary="{ label: 'Lihat fitur', href: '#fitur' }"
    />
    <UiStatsSection :stats="[{ value: '4.200+', label: 'Mahasiswa' }, { value: '180+', label: 'Dosen' }, { value: '24', label: 'Program studi' }, { value: '99,9%', label: 'Uptime' }]" />
    <UiFeatureGrid id="fitur" eyebrow="Fitur" title="Semua kebutuhan akademik di satu tempat" :features="features" />
    <UiTestimonialSection
      title="Kata mereka"
      :testimonials="[
        { quote: 'Persetujuan KRS yang dulu seminggu sekarang selesai dua hari.', name: 'Dr. Siti Aminah', role: 'Kaprodi Akuntansi' },
        { quote: 'Input nilai langsung terhubung ke CPL, laporan akreditasi jadi ringan.', name: 'Rizky Pratama, M.Kom.', role: 'Dosen Informatika' },
        { quote: 'Bisa cek jadwal dan nilai dari HP kapan saja.', name: 'Aisyah Putri', role: 'Mahasiswa Manajemen' },
      ]"
    />
    <UiPricingSection
      id="harga"
      title="Paket implementasi"
      :plans="[
        { name: 'Dasar', price: 'Gratis', description: 'Untuk unit kecil', features: ['KRS & jadwal', '1 program studi'], cta: { label: 'Pilih', href: '#' } },
        { name: 'Fakultas', price: 'Rp5 jt', period: 'bulan', description: 'Paling banyak dipakai', features: ['Semua fitur Dasar', 'Penilaian OBE', 'Hingga 8 prodi'], cta: { label: 'Pilih', href: '#' }, highlighted: true },
        { name: 'Universitas', price: 'Hubungi', description: 'Skala penuh', features: ['Semua fitur', 'SSO & integrasi PDDikti', 'Dukungan prioritas'], cta: { label: 'Hubungi kami', href: '#kontak' } },
      ]"
    />
    <UiFaqSection
      id="faq"
      :faqs="[
        { question: 'Apakah bisa login dengan akun kampus?', answer: 'Bisa, melalui SSO UNU.' },
        { question: 'Apakah data bisa diekspor?', answer: 'Semua tabel bisa diekspor ke Excel dan PDF.' },
        { question: 'Bagaimana jika lupa password?', answer: 'Gunakan tautan Lupa password di halaman masuk.' },
      ]"
    />
    <UiCtaSection title="Siap memindahkan proses akademik ke satu aplikasi?" description="Tim kami membantu migrasi data dari sistem lama." :primary="{ label: 'Jadwalkan demo', href: '#kontak' }" />
    <UiContactSection id="kontak" email="tik@unu-jogja.ac.id" phone="(0274) 123456" address="Jl. Ringroad Barat, Gamping, Sleman, Yogyakarta" />
    <UiLandingFooter
      app-name="SIAKAD"
      description="Sistem Informasi Akademik Universitas Nahdlatul Ulama Yogyakarta."
      :columns="[
        { title: 'Produk', links: [{ label: 'Fitur', href: '#fitur' }, { label: 'Harga', href: '#harga' }] },
        { title: 'Bantuan', links: [{ label: 'FAQ', href: '#faq' }, { label: 'Kontak', href: '#kontak' }] },
        { title: 'Kampus', links: [{ label: 'unu-jogja.ac.id', href: 'https://unu-jogja.ac.id' }] },
      ]"
    />
  </div>
</template>
