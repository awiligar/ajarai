import { order } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  type Request = { orderId: string }
  const { orderId } = await request.json() as Request
  const res = await order(orderId, token)
  return Response.json(res)
}