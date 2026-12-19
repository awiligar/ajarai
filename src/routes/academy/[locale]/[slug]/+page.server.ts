import { getAcademyArticlesBySlug } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const res = await getAcademyArticlesBySlug(params.slug)
  const articles = res.data!
  return { articles, locale: params.locale, slug: params.slug }
}