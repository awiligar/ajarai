<script lang="ts">
  import Sanitized from '#lib/components/Sanitized.svelte'
  import i18n from '#lib/i18n/i18n.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }

  const obj = $derived(data as any),
    articles = $derived(obj.articles as App.Article[]),
    locale = $derived(localeMap[obj.locale as string] as 'id-ID' | 'en-US'),
    bodyMdCode = $derived(obj.bodyMdCode as string)
</script>

<svelte:head>
  <title>{`${articles[0].title[locale]} | AjarAI`}</title>
  <meta name="description" content={articles[0].description![locale]} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={`https://ajarai.my.id/blog/${locale.split('-')[0]}/${articles[0].slug}`} />
  <link rel="alternate" hreflang="en-US" href={`https://ajarai.my.id/blog/en/${articles[0].slug}`} />
  <link rel="alternate" hreflang="id-ID" href={`https://ajarai.my.id/blog/id/${articles[0].slug}`} />
  <link rel="alternate" hreflang="x-default" href={`https://ajarai.my.id/blog/en/${articles[0].slug}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="AjarAI" />
  <meta property="og:title" content={articles[0].title[locale]} />
  <meta property="og:description" content={articles[0].excerpt![locale]} />
  <meta property="og:url" content={`https://ajarai.my.id/blog/${locale.split('-')[0]}/${articles[0].slug}`} />
  <meta property="og:image" content={articles[0].cover_url} />
  <meta property="og:image:alt" content={articles[0].title[locale]} />
  <meta property="og:locale" content={locale.replace('-', '_')} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={articles[0].title[locale]} />
  <meta name="twitter:description" content={articles[0].excerpt![locale]} />
  <meta name="twitter:image" content={articles[0].cover_url} />
  <meta property="article:published_time" content={`${!!articles[0].published_at ? articles[0].published_at! : articles[0].created_at}`} />
  <meta property="article:modified_time" content={articles[0].updated_at} />
  <meta property="article:section" content={articles[0].category.name[locale]} />
</svelte:head>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n[locale].home.title}</a></li>
      <li><a href="/blog">{i18n[locale].blog}</a></li>
      <li>{locale.split('-')[0]}</li>
      <li>{articles[0].title[locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content pt-10 pb-20">
      <article class="prose prose-sm sm:prose-base">
        <figure class="overflow-hidden rounded-box">
          <img src={articles[0].cover_url} alt={articles[0].title[locale]} />
        </figure>
        <h1 class="merriweather">{articles[0].title[locale]}</h1>
        <Sanitized html={bodyMdCode} />
      </article>
    </div>
  </section>
</main>
