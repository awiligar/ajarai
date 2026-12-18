<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    articles = $derived(obj.articles as App.Article[])
</script>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content w-full">
      <div class="prose max-w-md">
        <h1 class="merriweather text-5xl font-bold">{i18n('blog')}</h1>
        <ul class="not-prose">
          {#each articles as article (article.id)}
            {@const href = `/blog/${shared.locale.split('-')[0]}/${article.slug}`}
            <li>
              <div class="card bg-base-100">
                <figure>
                  <img src={article.cover_url} alt={article.title[shared.locale]} />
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
