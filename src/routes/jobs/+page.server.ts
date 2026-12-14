import { getJobs, getPlatforms } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  let savedJobs: App.Job[] = []
  let savedPlatforms: App.Platform[] = []
  if (shared.jobs.length) {
    savedJobs = shared.jobs
  } else {
    const res = await getJobs()
    savedJobs = res.data!
  }
  if (shared.platforms.length) {
    savedPlatforms = shared.platforms
  } else {
    const res = await getPlatforms()
    savedPlatforms = res.data!
  }
  return { jobs: savedJobs, platforms: savedPlatforms }
}