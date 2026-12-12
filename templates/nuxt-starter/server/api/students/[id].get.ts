export default defineEventHandler(event => findStudent(Number(getRouterParam(event, 'id'))))
