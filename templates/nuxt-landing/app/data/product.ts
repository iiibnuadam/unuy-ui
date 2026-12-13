// All copy for the product landing page (pages/index.vue). Edit text here, not in the page.
import { BarChart3, BookOpenCheck, ShieldCheck, Smartphone, Users, Zap } from '@lucide/vue'

export const product = {
  name: 'SIAKAD',
  seo: {
    title: 'Sistem Informasi Akademik',
    description: 'Dari KRS sampai transkrip, satu aplikasi untuk mahasiswa, dosen, dan pengelola program studi.',
  },
  links: [
    { label: 'Fitur', href: '#fitur' },
    { label: 'Harga', href: '#harga' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Kontak', href: '#kontak' },
  ],
  login: { label: 'Masuk', href: '#' },
  menu: { open: 'Buka menu', close: 'Tutup menu' },
  hero: {
    badge: 'Semester Ganjil 2026/2027',
    title: 'Sistem akademik yang memudahkan seluruh sivitas',
    description: 'Dari KRS sampai transkrip, satu aplikasi untuk mahasiswa, dosen, dan pengelola program studi.',
    primary: { label: 'Mulai sekarang', href: '#kontak' },
    secondary: { label: 'Lihat fitur', href: '#fitur' },
  },
  stats: [
    { value: '4.200+', label: 'Mahasiswa' },
    { value: '180+', label: 'Dosen' },
    { value: '24', label: 'Program studi' },
    { value: '99,9%', label: 'Uptime' },
  ],
  features: [
    { title: 'KRS online', description: 'Mahasiswa mengisi KRS, dosen wali menyetujui dari mana saja.', icon: BookOpenCheck },
    { title: 'Penilaian OBE', description: 'Nilai terhubung ke CPL dan CPMK secara otomatis.', icon: BarChart3 },
    { title: 'Hak akses berbasis peran', description: 'Admin, kaprodi, dosen, mahasiswa: masing-masing melihat yang perlu.', icon: ShieldCheck },
    { title: 'Ramah ponsel', description: 'Semua halaman nyaman dipakai di layar kecil.', icon: Smartphone },
    { title: 'Kolaborasi dosen', description: 'Susun RPKPS dan soal bersama tim pengampu.', icon: Users },
    { title: 'Cepat', description: 'Dibangun dengan Nuxt dan cache yang cermat.', icon: Zap },
  ],
  featuresHeading: { eyebrow: 'Fitur', title: 'Semua kebutuhan akademik di satu tempat' },
  testimonialsTitle: 'Kata mereka',
  testimonials: [
    { quote: 'Persetujuan KRS yang dulu seminggu sekarang selesai dua hari.', name: 'Dr. Siti Aminah', role: 'Kaprodi Akuntansi' },
    { quote: 'Input nilai langsung terhubung ke CPL, laporan akreditasi jadi ringan.', name: 'Rizky Pratama, M.Kom.', role: 'Dosen Informatika' },
    { quote: 'Bisa cek jadwal dan nilai dari HP kapan saja.', name: 'Aisyah Putri', role: 'Mahasiswa Manajemen' },
  ],
  plansTitle: 'Paket implementasi',
  popularLabel: 'Populer',
  plans: [
    { name: 'Dasar', price: 'Gratis', description: 'Untuk unit kecil', features: ['KRS & jadwal', '1 program studi'], cta: { label: 'Pilih', href: '#kontak' } },
    { name: 'Fakultas', price: 'Rp5 jt', period: 'bulan', description: 'Paling banyak dipakai', features: ['Semua fitur Dasar', 'Penilaian OBE', 'Hingga 8 prodi'], cta: { label: 'Pilih', href: '#kontak' }, highlighted: true },
    { name: 'Universitas', price: 'Hubungi', description: 'Skala penuh', features: ['Semua fitur', 'SSO & integrasi PDDikti', 'Dukungan prioritas'], cta: { label: 'Hubungi kami', href: '#kontak' } },
  ],
  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    { question: 'Apakah bisa login dengan akun kampus?', answer: 'Bisa, melalui SSO UNU.' },
    { question: 'Apakah data bisa diekspor?', answer: 'Semua tabel bisa diekspor ke Excel dan PDF.' },
    { question: 'Bagaimana jika lupa password?', answer: 'Gunakan tautan Lupa password di halaman masuk.' },
  ],
  cta: { title: 'Siap memindahkan proses akademik ke satu aplikasi?', description: 'Tim kami membantu migrasi data dari sistem lama.', primary: { label: 'Jadwalkan demo', href: '#kontak' } },
  contactToast: { sent: 'Pesan terkirim. Kami akan membalas lewat email.', failed: 'Pesan gagal dikirim, coba lagi.' },
  contact: {
    title: 'Hubungi kami',
    labels: { name: 'Nama', email: 'Email', message: 'Pesan', submit: 'Kirim pesan' },
    email: 'tik@unu-jogja.ac.id', phone: '(0274) 123456', address: 'Jl. Ringroad Barat, Gamping, Sleman, Yogyakarta',
  },
  footer: {
    description: 'Sistem Informasi Akademik Universitas Nahdlatul Ulama Yogyakarta.',
    columns: [
      { title: 'Produk', links: [{ label: 'Fitur', href: '#fitur' }, { label: 'Harga', href: '#harga' }] },
      { title: 'Bantuan', links: [{ label: 'FAQ', href: '#faq' }, { label: 'Kontak', href: '#kontak' }] },
      { title: 'Kampus', links: [{ label: 'Halaman PMB', href: '/kampus' }, { label: 'unu-jogja.ac.id', href: 'https://unu-jogja.ac.id' }] },
    ],
  },
}
