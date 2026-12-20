import { getAcademyArticles } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token: string | undefined = cookies.get('session')
  let savedAcademyArticles: App.AcademyArticle[] = []
  if (shared.academy.length) {
    savedAcademyArticles = shared.academy
  } else {
    const res = await getAcademyArticles(token)
    savedAcademyArticles = res.data!
  }
  return { academy: savedAcademyArticles }
}