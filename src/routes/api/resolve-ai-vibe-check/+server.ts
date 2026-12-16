import { resolveAiVibeCheck } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ request }) => {
  type Request = { locale: 'id-ID' | 'en-US'; selection: 'random' | 'least_voted' | 'mixed' }
  const { locale, selection }: Request = await request.json()
  const res = await resolveAiVibeCheck(locale, selection)
  return Response.json(res)
}