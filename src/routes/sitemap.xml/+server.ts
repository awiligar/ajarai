import { error } from "@sveltejs/kit"
import { getAcademyArticles } from "#lib"

export async function GET({ setHeaders }) {
  const res = await getAcademyArticles()
  if (!res.data) error(503, "Could not load articles")

  setHeaders({
    "Cache-Control": "max-age=0, s-max-age=600",
    "Content-Type": "application/xml",
  })

  const urls = res.data
    .map((article) => {
      const lastmod = new Date(
        article.published_at ?? article.created_at,
      ).toISOString()

      return `<url>
    <loc>https://ajarai.my.id/academy/en/${article.slug}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    })
    .join("\n  ")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ajarai.my.id/</loc>
  </url>
  ${urls}
</urlset>`

  return new Response(xml)
}