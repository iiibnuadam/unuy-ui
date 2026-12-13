// All copy for the campus / PMB page (pages/kampus.vue). Edit text here, not in the page.
// ponytail: Unsplash + pravatar placeholders. Put your own photos in public/ and use "/foto.jpg".
import { Briefcase, Globe2, GraduationCap, Lightbulb, Mail, MapPin, Phone, Rocket, Users } from '@lucide/vue'

export const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`
export const logo = '/img/logo-unu.png'

export const campus = {
  seo: {
    title: 'Penerimaan Mahasiswa Baru',
    description: 'Kuliah yang menyiapkan kariermu sejak semester pertama. Daftar PMB UNU Yogyakarta.',
  },
  login: { label: 'Masuk', href: '#' },
  menu: { open: 'Buka menu', close: 'Tutup menu' },
  register: { label: 'Daftar', href: '#' },
  hero: {
    badge: 'Pendaftaran Gelombang 1 dibuka',
    title: 'Kuliah yang menyiapkan kariermu sejak semester pertama',
    description: 'Professional Hub & Future Oriented University. Belajar langsung dari praktisi, terhubung dengan industri, siap kerja saat lulus.',
    primary: { label: 'Daftar Sekarang', href: '#' },
    secondary: { label: 'Lihat Program Studi', href: '#prodi' },
  },
  sections: {
    why: { title: 'Kenapa harus kuliah di UNU Yogyakarta?', description: 'Persiapan nyata, dari pembelajaran berbasis industri sampai jaringan global.' },
    gallery: { title: 'Kampus terbaik untuk berkembang dan berinovasi' },
    fees: { title: 'Kuliah berkualitas, biaya terjangkau', description: 'Pendidikan berkualitas tinggi dengan biaya yang masuk akal.' },
    scholarships: { title: 'Dapatkan kesempatan kuliah dengan beasiswa' },
    quotes: { title: 'Cerita alumni setelah lulus' },
  },
  footer: {
    tagline: ['Professional Hub & Future Oriented University.', 'Peringkat 375 Dunia versi WURI.'],
    note: 'Penerimaan Mahasiswa Baru 2026',
    contactTitle: 'Kontak',
    copyright: '© 2026 UNU Yogyakarta. Hak cipta dilindungi.',
  },
  stickyCta: { text: 'Pendaftaran Gelombang 1 ditutup 31 Maret', cta: { label: 'Daftar Sekarang', href: '#' } },
  whatsapp: { phone: '6281200000000', message: 'Halo, saya ingin bertanya tentang pendaftaran.' },
  links: [
    { label: 'Program Studi', href: '#prodi' },
    { label: 'Biaya', href: '#biaya' },
    { label: 'Beasiswa', href: '#beasiswa' },
    { label: 'Testimoni', href: '#testimoni' },
  ],
  why: [
    { title: 'Kurikulum berbasis industri', description: 'Materi disusun bersama mitra industri, jadi yang kamu pelajari langsung terpakai.', icon: Briefcase },
    { title: 'Jaringan global', description: 'Kolaborasi dengan kampus dan perusahaan di lebih dari 20 negara.', icon: Globe2 },
    { title: 'Dosen praktisi', description: 'Belajar dari dosen yang aktif di dunia kerja dan riset.', icon: Users },
    { title: 'Inkubator startup', description: 'Pendampingan ide bisnis sampai pendanaan awal.', icon: Rocket },
    { title: 'Riset & inovasi', description: 'Hibah riset mahasiswa setiap semester.', icon: Lightbulb },
    { title: 'Peringkat 375 dunia', description: 'Diakui WURI sebagai kampus inovatif.', icon: GraduationCap },
  ],
  fees: [
    { title: 'UKT mulai Rp 2,5 juta per semester', description: 'Tanpa uang gedung dan biaya tersembunyi.' },
    { title: 'Bisa dicicil', description: 'Pembayaran UKT bisa dibagi menjadi 3 kali per semester.' },
    { title: 'Fasilitas lengkap', description: 'Laboratorium, perpustakaan digital, dan coworking space.' },
  ],
  requirementsLabel: 'Syarat:',
  scholarships: [
    { title: 'Beasiswa Prestasi', badge: 'Gratis 100%', subtitle: 'Jalur rapor & lomba', benefits: ['Bebas UKT 8 semester', 'Uang saku bulanan', 'Mentoring karier'], requirements: ['Rata-rata rapor ≥ 85', 'Juara lomba tingkat provinsi'] },
    { title: 'KIP Kuliah', badge: 'Pemerintah', subtitle: 'Jalur ekonomi', benefits: ['Bebas UKT', 'Biaya hidup'], requirements: ['Terdaftar DTKS', 'Lulus seleksi'] },
    { title: 'Beasiswa Santri', badge: 'Diskon 50%', subtitle: 'Jalur pesantren', benefits: ['Potongan UKT 50%', 'Pembinaan keagamaan'], requirements: ['Surat keterangan pesantren'] },
    { title: 'Beasiswa Yayasan', badge: 'Diskon 25%', subtitle: 'Jalur umum', benefits: ['Potongan UKT 25%', 'Program magang'], requirements: ['Lulus tes seleksi'] },
  ],
  quotes: [
    { quote: 'Proyek-proyek di kelas bikin portofolio saya siap sebelum lulus.', name: 'Rizky Pratama', role: 'Software Engineer di Gojek', tag: 'Informatika', avatar: 'https://i.pravatar.cc/120?img=12' },
    { quote: 'Dosennya praktisi, jadi diskusinya selalu nyambung dengan dunia kerja.', name: 'Siti Nurhaliza', role: 'Auditor di PwC', tag: 'Akuntansi', avatar: 'https://i.pravatar.cc/120?img=47' },
    { quote: 'Inkubator kampus membantu startup saya mendapat pendanaan pertama.', name: 'Ahmad Fauzi', role: 'Founder Tanikita', tag: 'Manajemen', avatar: 'https://i.pravatar.cc/120?img=33' },
  ],
  gallery: [
    { src: img('photo-1627556704302-624286467c65', 800), alt: 'Wisuda', caption: 'Wisuda 2025' },
    { src: img('photo-1522202176988-66273c2fd55f', 800), alt: 'Diskusi kelompok', caption: 'Belajar kolaboratif' },
    { src: img('photo-1524178232363-1fb2b075b655', 800), alt: 'Kelas', caption: 'Kelas interaktif' },
    { src: img('photo-1517486808906-6ca8b3f04846', 800), alt: 'Perpustakaan', caption: 'Perpustakaan' },
    { src: img('photo-1541339907198-e08756dedf3f', 800), alt: 'Kampus', caption: 'Kampus terpadu' },
  ],
  footerColumns: [
    { title: 'Tautan Singkat', links: [{ label: 'Beranda', href: '#' }, { label: 'Biaya', href: '#biaya' }, { label: 'Beasiswa', href: '#beasiswa' }] },
    { title: 'Program Studi', links: [{ label: 'Informatika', href: '#' }, { label: 'Akuntansi', href: '#' }, { label: 'Manajemen', href: '#' }] },
  ],
  contacts: [
    { icon: Phone, text: '0812-0000-0000', href: 'tel:081200000000' },
    { icon: Mail, text: 'pmb@unu-jogja.ac.id', href: 'mailto:pmb@unu-jogja.ac.id' },
    { icon: MapPin, text: 'Jl. Ringroad Barat, Gamping, Sleman, DIY' },
  ],
}
