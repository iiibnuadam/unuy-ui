export default defineEventHandler(async (event) => {
  const student = findStudent(Number(getRouterParam(event, 'id')))
  return Object.assign(student, await readValidatedBody(event, studentSchema.parse))
})
