import { compile } from 'mdsvex/compile'
import { getJob, getPlatforms } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const about: App.I18n = { 'id-ID': '', 'en-US': '' }
  let savedPlatforms: App.Platform[] = []
  if (shared.platforms.length) {
    savedPlatforms = shared.platforms
  } else {
    const res = await getPlatforms()
    savedPlatforms = res.data!
  }
  const res = await getJob(params.job)
  const job = res.data!
  about['id-ID'] = compile(job.about['id-ID']).code
  about['en-US'] = compile(job.about['en-US']).code
  return { job, platforms: savedPlatforms, about }
}