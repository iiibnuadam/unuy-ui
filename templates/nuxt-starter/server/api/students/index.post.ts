export default defineEventHandler(async (event) => {
  const input = await readValidatedBody(event, studentSchema.parse)
  const student: Student = { id: Math.max(0, ...db.students.map(s => s.id)) + 1, createdAt: new Date().toISOString(), ...input }
  db.students.push(student)
  return student
})
