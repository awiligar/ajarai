import { requestMagicLink } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ request }) => {
  const { email } = await request.json()
  const res = await requestMagicLink(email)
  return Response.json(res)
}