import { getJobs, getPlatforms } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  let savedPlatforms: App.Platform[] = []
  if (shared.platforms.length) {
    savedPlatforms = shared.platforms
  } else {
    const res = await getPlatforms()
    savedPlatforms = res.data!
  }
  return { platforms: savedPlatforms }
}