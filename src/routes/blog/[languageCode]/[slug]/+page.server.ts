import { getArticlesBySlug } from '#lib'
import { compile } from 'mdsvex'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const res = await getArticlesBySlug(params.slug)
  const article = res.data!
  const localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }
  const locale = localeMap[params.languageCode]
  const bodyMdCode = compile(article.body_md[(locale as 'id-ID' | 'en-US')]).code
  return { article, languageCode: params.languageCode, locale, bodyMdCode, slug: params.slug }
}