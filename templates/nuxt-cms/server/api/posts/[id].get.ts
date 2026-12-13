export default defineEventHandler(event => findPost(Number(getRouterParam(event, 'id'))))
