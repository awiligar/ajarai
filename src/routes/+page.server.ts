import jobs from '#lib/assets/jobs.json'
import { compile } from 'mdsvex'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  const openJobs: App.Job[] = jobs
  const aboutCodes: Record<string, string> = {}
  for (const job of openJobs) {
    aboutCodes[job.id] = compile(job.about.id).code
  }
  return { jobs: openJobs, aboutCodes }
}