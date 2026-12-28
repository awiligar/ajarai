<script lang="ts">
  import ExternalLink from '#lib/components/icons/lucide/ExternalLink.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { formatNumber } from '#lib/utils/index.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platform = $derived(obj.platform as App.Platform)
</script>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n('home.title')}</a></li>
      <li><a href="/platforms">{i18n('platforms')}</a></li>
      <li>{platform.name}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content max-w-3xl pt-10 pb-20">
      <article class="prose">
        <div class="my-8 flex justify-between">
          <figure class="not-prose inline-block overflow-hidden rounded-box border-1 border-base-content/10 bg-base-100">
            <img src={platform.logo_url} alt={platform.name} width="60" height="60" />
          </figure>
          <a class="btn btn-square" href={!!platform.referral_url ? platform.referral_url : platform.website_url} rel="noopener noreferrer" aria-describedby="open-in-new-tab">
            <ExternalLink class="h-4 w-4" />
          </a>
        </div>
        <h1 class="merriweather">{platform.name}</h1>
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
        <p>{platform.business_model}</p>
        <h2>{i18n('overview')}</h2>
        <p>{platform.overview[shared.locale]}</p>
      </article>
    </div>
  </section>
</main>
