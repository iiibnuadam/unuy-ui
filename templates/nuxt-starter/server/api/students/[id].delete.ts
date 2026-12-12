export default defineEventHandler((event) => {
  const student = findStudent(Number(getRouterParam(event, 'id')))
  db.students = db.students.filter(s => s.id !== student.id)
  return { ok: true }
})
