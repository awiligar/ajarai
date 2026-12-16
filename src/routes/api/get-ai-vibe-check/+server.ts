import { getAiVibeCheck } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ request }) => {
  type Request = { id: string; locale: 'id-ID' | 'en-US' }
  const { id, locale }: Request = await request.json()
  const res = await getAiVibeCheck(id, locale)
  return Response.json(res)
}