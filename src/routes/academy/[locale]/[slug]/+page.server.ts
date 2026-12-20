import { getAcademyArticlesBySlug } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const res = await getAcademyArticlesBySlug(params.slug)
  const article = res.data!
  return { article, locale: params.locale, slug: params.slug }
}