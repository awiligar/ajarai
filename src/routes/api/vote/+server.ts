import { vote } from '#lib/index.ts'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ request }) => {
  type Request = { voteRequest: App.Vote }
  const { voteRequest }: Request = await request.json()
  const res = await vote(voteRequest)
  return Response.json(res)
}