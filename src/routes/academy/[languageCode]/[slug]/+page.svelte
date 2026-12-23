<script lang="ts">
  import { onMount } from 'svelte'
  import { compile } from 'mdsvex'
  import { getImageSizeFromUrl } from '#utils'
  import AiVibeCheck from '#blocks/AiVibeCheck.svelte'
  import Callout from '#blocks/Callout.svelte'
  import Flashcards from '#blocks/Flashcards.svelte'
  import Heading from '#blocks/Heading.svelte'
  import NestedBlocks from '#blocks/NestedBlocks.svelte'
  import Quiz from '#blocks/Quiz.svelte'
  import Range from '#blocks/Range.svelte'
  import Selection from '#blocks/Selection.svelte'
  import Sanitized from '#lib/components/Sanitized.svelte'
  import i18n from '#lib/i18n/i18n.ts'
  import type { PageData } from './$types'
  import { AcademyArticlePageState } from './state.svelte'

  const coverFallback = 'http://ajarai.my.id/og-image.jpg',
    localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }

  let { data }: { data: PageData } = $props(),
    pageState = new AcademyArticlePageState()

  const obj = $derived(data as any),
    slug = $derived(obj.slug as string),
    languageCode = $derived(obj.languageCode as string),
    locale = $derived(localeMap[languageCode] as 'id-ID' | 'en-US'),
    article = $derived(obj.article as App.AcademyArticle),
    cover = $derived(!!article.cover_url ? article.cover_url : coverFallback),
    size = $derived(getImageSizeFromUrl(article.cover_url!))

  onMount(() => {
    pageState.buildSelectionMap(article)
    pageState.buildAiVibeChecksMap(locale, article)
    pageState.buildFlashcardsMap(article)
    pageState.buildRangeMap(article)
  })
</script>

<svelte:head>
  <title>{`${article.title[locale]} | AjarAI`}</title>
  <meta name="description" content={article.description![locale]} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={`https://ajarai.my.id/academy/${languageCode}/${slug}`} />
  <link rel="alternate" hreflang="en-US" href={`https://ajarai.my.id/academy/en/${slug}`} />
  <link rel="alternate" hreflang="id-ID" href={`https://ajarai.my.id/academy/id/${slug}`} />
  <link rel="alternate" hreflang="x-default" href={`https://ajarai.my.id/academy/en/${slug}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="AjarAI" />
  <meta property="og:title" content={article.title[locale]} />
  <meta property="og:description" content={article.excerpt![locale]} />
  <meta property="og:url" content={`https://ajarai.my.id/academy/${languageCode}/${slug}`} />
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
  {#each article.tags as tag}
    <meta property="article:tag" content={tag} />
  {/each}
</svelte:head>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n[locale].home.title}</a></li>
      <li><a href="/academy">{i18n[locale].academy}</a></li>
      <li>{locale.split('-')[0]}</li>
      <li>{article.title[locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="relative hero-content pt-10 pb-20">
      {#if article.content_truncated}
        <aside class="absolute bottom-20 z-10 badge badge-soft badge-sm badge-primary">
          <span>{i18n[locale].needMembershipAccess}</span>
        </aside>
      {/if}
      <article class={['prose', { 'fade-out-bottom': article.content_truncated }]}>
        <figure class="overflow-hidden rounded-box">
          {#if !!article.cover_url}
            <img src={article.cover_url} alt={article.title[locale]} width={size?.width} height={size?.height} />
          {:else}
            <img src={coverFallback} alt={article.title[locale]} />
          {/if}
        </figure>
        <h1 class="merriweather">{article.title[locale]}</h1>
        {#each article.blocks as block (block.id)}
          {#if block.type === 'markdown'}
            <Sanitized html={compile((block as App.MarkdownBlock).text[locale]).code} />
          {:else if block.type === 'paragraph'}
            <p>{(block as App.ParagraphBlock).text[locale]}</p>
          {:else if block.type === 'heading'}
            <Heading block={block as App.HeadingBlock} {locale} />
          {:else if block.type === 'selection'}
            <Selection bind:selectionMap={pageState.selectionMap} {locale} block={block as Omit<App.SelectionBlock, 'blocks'>} />
            <NestedBlocks answered={!!pageState.selectionMap[block.id]} blocks={block.blocks as App.Block[]} {locale} />
            {#if !pageState.selectionMap[block.id]}
              <p class="jetbrains-mono shimmer"><code>{i18n[locale].answers.waiting}</code></p>
            {/if}
          {:else if block.type === 'callout'}
            <Callout {locale} block={block as App.CalloutBlock} />
          {:else if block.type === 'ai_vibe_check'}
            {#if !!pageState.aiVibeChecksMap[block.id]}
              <AiVibeCheck bind:aiVibeCheck={pageState.aiVibeChecksMap[block.id]} />
            {/if}
          {:else if block.type === 'flashcards'}
            <Flashcards {locale} bind:flashcards={pageState.flashcardsMap[block.id]} />
          {:else if block.type === 'quiz'}
            <Quiz block={block as App.QuizBlock} {locale} bind:answer={pageState.answersMap[block.id]} />
          {:else if block.type === 'range'}
            <Range {locale} block={block as App.RangeBlock} bind:value={pageState.rangeMap[block.id]} />
          {:else}
            <p><code class="jetbrains-mono">{block.type}</code></p>
          {/if}
        {/each}
      </article>
    </div>
  </section>
</main>
