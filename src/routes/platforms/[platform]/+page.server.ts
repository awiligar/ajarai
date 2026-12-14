import { getPlatform } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const res = await getPlatform(params.platform)
  const platform = res.data!
  return { platform }
}