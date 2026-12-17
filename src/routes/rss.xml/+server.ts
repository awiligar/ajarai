import { error } from '@sveltejs/kit'
import { getAcademyArticles } from '#lib'

const escapeXml = (value: unknown = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export async function GET({ setHeaders }) {
  const res = await getAcademyArticles()

  if (!res.data) {
    error(503, 'Could not load articles')
  }

  setHeaders({
    'Cache-Control': 'max-age=0, s-max-age=600',
    'Content-Type': 'application/xml; charset=utf-8'
  })

  const articles = [...res.data]
    .map((article) => ({
      ...article,
      date: new Date(
        article.published_at ?? article.created_at
      )
    }))
    .filter((article) => !Number.isNaN(article.date.getTime()))
    .sort((a, b) => b.date.getTime() - a.date.getTime())

  const items = articles
    .map((article) => {
      const link = `https://ajarai.my.id/academy/en/${encodeURIComponent(article.slug)}`

      return `
    <item>
      <title>${escapeXml(article.title?.['en-US'] ?? 'Untitled')}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(article.excerpt?.['en-US'] ?? '')}</description>
      <pubDate>${article.date.toUTCString()}</pubDate>
    </item>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AjarAI Academy</title>
    <link>https://ajarai.my.id/</link>
    <description>Latest articles from AjarAI Academy</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link
      href="https://ajarai.my.id/rss-academy.xml"
      rel="self"
      type="application/rss+xml"
    />
    ${items}
  </channel>
</rss>`

  return new Response(xml)
}