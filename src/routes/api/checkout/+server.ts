import { checkout } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  type Request = { planCode: string }
  const { planCode }: Request = await request.json()
  const res = await checkout(planCode, token)
  return Response.json(res)
}