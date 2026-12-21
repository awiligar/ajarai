import { getMembership } from '#lib'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  const res = await getMembership(token)
  return Response.json(res)
}