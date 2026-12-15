import { getAcademyArticles } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  let savedAcademyArticles: App.AcademyArticle[] = []
  if (shared.academy.length) {
    savedAcademyArticles = shared.academy
  } else {
    const res = await getAcademyArticles()
    savedAcademyArticles = res.data!
  }
  return { academy: savedAcademyArticles }
}