<script lang="ts">
  import { onMount } from 'svelte'
  import { compile } from 'mdsvex'
  import Heading from '#blocks/Heading.svelte'
  import Sanitized from '#lib/components/Sanitized.svelte'
  import i18n from '#lib/i18n/i18n.ts'
  import type { PageData } from './$types'
  import { AcademyArticlePageState } from './state.svelte'

  const localeMap: Record<string, string> = { en: 'en-US', id: 'id-ID' }

  let { data }: { data: PageData } = $props(),
    pageState = new AcademyArticlePageState()

  const obj = $derived(data as any),
    locale = $derived(localeMap[obj.locale as string] as 'id-ID' | 'en-US'),
    articles = $derived(obj.articles as App.AcademyArticle[])

  onMount(() => {
    pageState.buildSelectionMap(articles[0])
  })
</script>

<svelte:head>
  <title>{`${articles[0].title[locale]} | AjarAI`}</title>
  <meta name="description" content={articles[0].description![locale]} />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={`https://ajarai.my.id/academy/${locale.split('-')[0]}/${articles[0].slug}`} />
  <link rel="alternate" hreflang="en-US" href={`https://ajarai.my.id/academy/en/${articles[0].slug}`} />
  <link rel="alternate" hreflang="id-ID" href={`https://ajarai.my.id/academy/id/${articles[0].slug}`} />
  <link rel="alternate" hreflang="x-default" href={`https://ajarai.my.id/academy/en/${articles[0].slug}`} />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="AjarAI" />
  <meta property="og:title" content={articles[0].title[locale]} />
  <meta property="og:description" content={articles[0].excerpt![locale]} />
  <meta property="og:url" content={`https://ajarai.my.id/academy/${locale.split('-')[0]}/${articles[0].slug}`} />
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
  {#each articles[0].tags as tag}
    <meta property="article:tag" content={tag} />
  {/each}
</svelte:head>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n[locale].home.title}</a></li>
      <li><a href="/academy">{i18n[locale].academy}</a></li>
      <li>{locale.split('-')[0]}</li>
      <li>{articles[0].title[locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content pt-10 pb-20">
      <article class="prose">
        <figure class="overflow-hidden rounded-box">
          <img src={articles[0].cover_url} alt={articles[0].title[locale]} />
        </figure>
        <h1 class="merriweather">{articles[0].title[locale]}</h1>
        {#each articles[0].blocks as block (block.id)}
          {#if block.type === 'markdown'}
            <Sanitized html={compile((block as App.MarkdownBlock).text[locale]).code} />
          {:else if block.type === 'paragraph'}
            <p>{(block as App.ParagraphBlock).text[locale]}</p>
          {:else if block.type === 'heading'}
            <Heading headingBlock={block as App.HeadingBlock} {locale} />
          {:else if block.type === 'selection'}
            <form class="selection-block grid gap-4 sm:grid-cols-2 sm:gap-2">
              <label class="selection-block-radio rounded-box border-1 border-base-300 bg-base-100 p-4 text-sm" for={`${block.type}_${block.id}_a`}>
                <span class="selection-block-label badge badge-sm">{(block as App.SelectionBlock).label_a![locale]}</span>
                {(block as App.SelectionBlock).text_a![locale]}
                <input
                  class="block opacity-0"
                  class:is-correct={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === block.correct_answer}
                  class:is-incorrect={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] !== block.correct_answer}
                  type="radio"
                  id={`${block.type}_${block.id}_a`}
                  name={`${block.type}_${block.id}_a`}
                  value="a"
                  disabled={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === 'b'}
                  bind:group={pageState.selectionMap[block.id]}
                />
                {#if !!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === 'a'}
                  <span class={`selection-block-badge badge badge-sm ${block.correct_answer === 'a' ? 'badge-success' : 'badge-error'}`}>
                    {#if block.correct_answer === 'a'}
                      {i18n[locale].answers.correct}
                    {:else}
                      {i18n[locale].answers.incorrect}
                    {/if}
                  </span>
                {/if}
              </label>
              <label class="selection-block-radio rounded-box border-1 border-base-300 bg-base-100 p-4 text-sm" for={`${block.type}_${block.id}_b`}>
                <span class="selection-block-label badge badge-sm">{(block as App.SelectionBlock).label_b![locale]}</span>
                {(block as App.SelectionBlock).text_b![locale]}
                <input
                  class="block opacity-0"
                  class:is-correct={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === block.correct_answer}
                  class:is-incorrect={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] !== block.correct_answer}
                  type="radio"
                  id={`${block.type}_${block.id}_b`}
                  name={`${block.type}_${block.id}_b`}
                  value="b"
                  disabled={!!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === 'a'}
                  bind:group={pageState.selectionMap[block.id]}
                />
                {#if !!pageState.selectionMap[block.id] && pageState.selectionMap[block.id] === 'b'}
                  <span class={`selection-block-badge badge badge-sm ${block.correct_answer === 'b' ? 'badge-success' : 'badge-error'}`}>
                    {#if block.correct_answer === 'b'}
                      {i18n[locale].answers.correct}
                    {:else}
                      {i18n[locale].answers.incorrect}
                    {/if}
                  </span>
                {/if}
              </label>
            </form>
          {:else}
            <p><code class="jetbrains-mono">{block.type}</code></p>
          {/if}
        {/each}
      </article>
    </div>
  </section>
</main>
