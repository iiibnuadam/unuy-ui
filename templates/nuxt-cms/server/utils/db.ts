import sanitizeHtml from 'sanitize-html'
// ponytail: in-memory mock so the starter runs without a backend; resets on restart.
// Replace server/api/* with calls to your real API (or delete server/ and set NUXT_PUBLIC_API_BASE).
const titles = [
  'Pendaftaran Beasiswa Unggulan 2027 Dibuka',
  'UNU Yogyakarta Raih Hibah Riset Nasional',
  'Jadwal Pengisian KRS Semester Ganjil',
  'Mahasiswa Informatika Juara Hackathon Nasional',
  'Kuliah Umum: AI untuk Pendidikan',
  'Pengumuman Libur Akhir Semester',
  'Pelatihan Kewirausahaan bagi Mahasiswa Baru',
  'Wisuda Periode Juli Digelar Luring',
  'Kerja Sama Baru dengan Universitas Malaysia',
  'Lomba Esai Hari Santri 2026',
  'Peluncuran Perpustakaan Digital',
  'Seminar Nasional Akuntansi Syariah',
]
const img = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=70&auto=format&fit=crop`
const covers = ['photo-1627556704302-624286467c65', 'photo-1517486808906-6ca8b3f04846', 'photo-1522202176988-66273c2fd55f', 'photo-1524178232363-1fb2b075b655']

export const db = {
  posts: titles.map((title, i): Post => {
    const date = new Date(Date.UTC(2026, 10, 1 + i * 2)).toISOString()
    const published = i % 4 !== 3
    return {
      id: i + 1,
      title,
      slug: slugify(title),
      excerpt: `Ringkasan singkat untuk "${title}". Tampil di kartu berita dan hasil pencarian.`,
      body: `<p>Ini contoh isi berita <strong>${title}</strong>. Ubah lewat halaman admin.</p><h2>Informasi lengkap</h2><p>Paragraf kedua dengan detail kegiatan, tanggal, dan cara mendaftar.</p><ul><li>Poin pertama</li><li>Poin kedua</li></ul>`,
      category: CATEGORIES[i % CATEGORIES.length]!,
      tags: i % 2 ? ['kampus'] : ['mahasiswa', 'info'],
      cover: img(covers[i % covers.length]!),
      status: published ? 'published' : 'draft',
      publishedAt: published ? date : null,
      updatedAt: date,
      author: 'Admin UNU',
    }
  }),
}

export function findPost(id: number) {
  const p = db.posts.find(x => x.id === id)
  if (!p) throw createError({ statusCode: 404, message: 'Berita tidak ditemukan' })
  return p
}

/** Unique slug: "judul", "judul-2", … */
export function uniqueSlug(title: string, exceptId?: number) {
  const base = slugify(title) || 'berita'
  let slug = base
  for (let n = 2; db.posts.some(p => p.slug === slug && p.id !== exceptId); n++) slug = `${base}-${n}`
  return slug
}

/** Rich text comes from the browser: strip scripts, handlers and unknown tags before storing. */
export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'u', 's']),
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt'] },
  })
}
