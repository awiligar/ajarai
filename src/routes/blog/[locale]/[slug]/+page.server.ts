import { getArticlesBySlug } from '#lib'
import { compile } from 'mdsvex'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ params }) => {
  const res = await getArticlesBySlug(params.slug)
  const articles = res.data!
  const localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }
  const locale = localeMap[params.locale]
  const bodyMdCode = compile(articles[0].body_md[(locale as 'id-ID' | 'en-US')]).code
  return { articles, locale: params.locale, bodyMdCode }
}