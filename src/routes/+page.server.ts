import { compile } from 'mdsvex'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ fetch }) => {
  const res = await fetch('/jobs.json')
  const jobs: App.Job[] = await res.json()
  const aboutCodes: Record<string, string> = {}
  for (const job of jobs) {
    aboutCodes[job.id] = compile(job.about.id).code
  }
  return { jobs, aboutCodes }
}