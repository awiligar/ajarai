import { getAcademyArticlesBySlug } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params, cookies }) => {
  const token: string | undefined = cookies.get('session')
  const res = await getAcademyArticlesBySlug(params.slug, token)
  const article = res.data!
  return { article, languageCode: params.languageCode, slug: params.slug }
}