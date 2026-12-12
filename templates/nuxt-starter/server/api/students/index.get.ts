// GET /api/students?page=1&pageSize=10&q=ahmad&prodi=Informatika
export default defineEventHandler((event) => {
  const { page = 1, pageSize = 10, q = '', prodi = '' } = getQuery(event) as StudentQuery
  const term = String(q).toLowerCase()
  const rows = db.students
    .filter(s => (!prodi || s.prodi === prodi) && `${s.nim} ${s.name}`.toLowerCase().includes(term))
    .sort((a, b) => b.id - a.id)
  const start = (Number(page) - 1) * Number(pageSize)
  return { data: rows.slice(start, start + Number(pageSize)), total: rows.length } satisfies Paginated<Student>
})
