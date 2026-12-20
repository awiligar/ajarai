<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { getImageSizeFromUrl } from '#lib/utils/index.ts'
  import type { PageData } from './$types'

  const coverFallback = 'http://ajarai.my.id/og-image.jpg'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    articles = $derived(obj.articles as App.Article[])
</script>

<svelte:head>
  <title>{i18n('blog')} | AjarAI</title>
</svelte:head>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content w-full pb-20">
      <div class="prose prose-sm sm:prose-base">
        <h1 class="merriweather">{i18n('blogSection.heading')}</h1>
        <p>{i18n('blogSection.tagline')}</p>
        <ul class="not-prose">
          {#each articles as article (article.id)}
            {const href = $derived(`/blog/${shared.locale.split('-')[0]}/${article.slug}`)}
            {const size: App.Size = $derived(getImageSizeFromUrl(article.cover_url!)!)}
            <li>
              <div class="card bg-base-100">
                <figure>
                  {#if !!article.cover_url}
                    <img src={article.cover_url} alt={article.title[shared.locale]} width={size.width} height={size.height} />
                  {:else}
                    <img src={coverFallback} alt={article.title[shared.locale]} />
                  {/if}
                </figure>
                <a class="card-body link link-hover" hreflang={shared.locale} {href}>
                  <h2 class="merriweather card-title line-clamp-2 text-sm">{article.title[shared.locale]}</h2>
                  <p class="text-xs">{article.excerpt[shared.locale]}</p>
                  <div class="card-actions"></div>
                </a>
              </div>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
</main>
