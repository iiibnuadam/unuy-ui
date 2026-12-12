// ponytail: in-memory mock so the starter runs without a backend; resets on restart.
// Replace server/api/* with calls to your real API (or delete server/ and set NUXT_PUBLIC_API_BASE).
const names = ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari', 'Muhammad Iqbal', 'Aisyah Putri', 'Fajar Nugroho', 'Nadia Rahma']
const statuses: StudentStatus[] = ['active', 'active', 'active', 'leave', 'graduated']

export const db = {
  students: Array.from({ length: 36 }, (_, i): Student => ({
    id: i + 1,
    nim: `2${2 + (i % 4)}010${String(i + 1).padStart(3, '0')}`,
    name: names[i % names.length]!,
    email: `mhs${i + 1}@student.unu-jogja.ac.id`,
    prodi: PRODI[i % PRODI.length]!,
    angkatan: 2022 + (i % 4),
    status: statuses[i % statuses.length]!,
    createdAt: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(),
  })),
}

export function findStudent(id: number) {
  const s = db.students.find(x => x.id === id)
  if (!s) throw createError({ statusCode: 404, message: 'Mahasiswa tidak ditemukan' })
  return s
}
