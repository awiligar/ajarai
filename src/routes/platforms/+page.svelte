<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { formatNumber } from '#utils'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[])
</script>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n('home.title')}</a></li>
      <li><a href="/platforms">{i18n('platforms')}</a></li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content pt-10 pb-20">
      <ul class="list">
        {#each platforms as platform (platform.id)}
          <li class="list-row">
            <figure class="overflow-hidden rounded-box border-1 border-base-300 bg-base-100">
              <img src={platform.logo_url} alt={platform.name} width="50" height="50" />
            </figure>
            <div>
              <a class="merriweather link text-lg font-bold link-hover" href={platform.website_url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                {platform.name}
              </a>
              <div class="flex items-center gap-2">
                <div class="badge badge-soft badge-warning">
                  <div class="rating rating-xs">
                    <input id={platform.id} name={platform.id} type="radio" class="mask bg-orange-400 mask-star" aria-label="star" checked />
                  </div>
                  <span>{platform.rating.score}</span>
                </div>
                <a class="link text-xs link-hover" href={platform.rating.url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                  {`${formatNumber(platform.rating.review_count)} Trustpilot review`}
                </a>
              </div>
            </div>
            <p class="list-col-wrap text-sm opacity-80">{platform.tagline[shared.locale]}</p>
            <a class="btn btn-ghost" type="button" href={`/platforms/${platform.slug}`}>
              <span>{'→'}</span>
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>
</main>
