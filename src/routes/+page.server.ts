import { getAcademyArticles, getJobs, getPlatforms } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  let savedJobs: App.Job[] = []
  let savedPlatforms: App.Platform[] = []
  let savedAcademyArticles: App.AcademyArticle[] = []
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
  if (shared.academy.length) {
    savedAcademyArticles = shared.academy
  } else {
    const res = await getAcademyArticles()
    savedAcademyArticles = res.data!
  }
  return { jobs: savedJobs, platforms: savedPlatforms, academy: savedAcademyArticles }
}