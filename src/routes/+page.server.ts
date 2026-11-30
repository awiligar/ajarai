// import { compile } from 'mdsvex'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ fetch }) => {
  // const res = await fetch('https://ajarai.my.id/jobs.json')
  // const jobs: App.Job[] = await res.json()
  // const aboutCodes: Record<string, string> = {}
  // for (const job of jobs) {
  //   aboutCodes[job.id] = compile(job.about.id).code
  // }
  return { message: "Hello World!" }
}