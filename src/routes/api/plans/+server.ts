import { getPlans } from '#lib'

export const GET = async () => {
  const res = await getPlans()
  return Response.json(res)
}