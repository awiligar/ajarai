import { getArticles } from '#lib'
import { shared } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  let savedArticles: App.Article[] = []

  if (shared.articles.length) {
    savedArticles = shared.articles
  } else {
    const res = await getArticles()
    savedArticles = res.data!
  }

  return { articles: savedArticles }
}