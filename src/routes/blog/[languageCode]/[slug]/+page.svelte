<script lang="ts">
  import Sanitized from '#lib/components/Sanitized.svelte'
  import i18n from '#lib/i18n/i18n.ts'
  import { getImageSizeFromUrl } from '#lib/utils/index.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const coverFallback = 'http://ajarai.my.id/og-image.jpg',
    localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }

  const obj = $derived(data as any),
    slug = $derived(obj.slug as string),
    article = $derived(obj.article as App.Article),
    languageCode = $derived(obj.languageCode as string),
    locale = $derived(localeMap[languageCode] as 'id-ID' | 'en-US'),
    bodyMdCode = $derived(obj.bodyMdCode as string),
    cover = $derived(!!article.cover_url ? article.cover_url : coverFallback),
    size = $derived(getImageSizeFromUrl(article.cover_url!))
</script>

<svelte:head>
  <title>{`${article.title[locale]} | AjarAI`}</title>
  <meta name="description" content={article.description![locale]} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={`https://ajarai.my.id/blog/${languageCode}/${slug}`} />
  <link rel="alternate" hreflang="en-US" href={`https://ajarai.my.id/blog/en/${slug}`} />
  <link rel="alternate" hreflang="id-ID" href={`https://ajarai.my.id/blog/id/${slug}`} />
  <link rel="alternate" hreflang="x-default" href={`https://ajarai.my.id/blog/en/${slug}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="AjarAI" />
  <meta property="og:title" content={article.title[locale]} />
  <meta property="og:description" content={article.excerpt![locale]} />
  <meta property="og:url" content={`https://ajarai.my.id/blog/${languageCode}/${slug}`} />
  <meta property="og:image" content={cover} />
  <meta property="og:image:alt" content={article.title[locale]} />
  <meta property="og:locale" content={locale.replace('-', '_')} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={article.title[locale]} />
  <meta name="twitter:description" content={article.excerpt![locale]} />
  <meta name="twitter:image" content={cover} />
  <meta property="article:published_time" content={`${!!article.published_at ? article.published_at! : article.created_at}`} />
  <meta property="article:modified_time" content={article.updated_at} />
  <meta property="article:section" content={article.category.name[locale]} />
</svelte:head>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n[locale].home.title}</a></li>
      <li><a href="/blog">{i18n[locale].blog}</a></li>
      <li>{locale.split('-')[0]}</li>
      <li>{article.title[locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content pt-10 pb-20">
      <article class="prose prose-sm sm:prose-base">
        <figure class="overflow-hidden rounded-box">
          <img src={article.cover_url} alt={article.title[locale]} width={size?.width} height={size?.height} />
        </figure>
        <h1 class="merriweather">{article.title[locale]}</h1>
        <Sanitized html={bodyMdCode} />
      </article>
    </div>
  </section>
</main>
