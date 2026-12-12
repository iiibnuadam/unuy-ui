export default defineEventHandler(() => {
  const count = (status: StudentStatus) => db.students.filter(s => s.status === status).length
  return {
    total: db.students.length,
    active: count('active'),
    leave: count('leave'),
    graduated: count('graduated'),
    recent: [...db.students].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
  }
})
