<script lang="ts">
  import { getImageSizeFromUrl } from '../utils'

  type Props = {
    locale: 'id-ID' | 'en-US'
    article: App.AcademyArticle
  }

  let { locale, article }: Props = $props()

  const size: App.Size = $derived(getImageSizeFromUrl(article.cover_url!)!)
  const href = $derived(`/academy/${locale.split('-')[0]}/${article.slug}`)
</script>

<div class="card rounded-xl border-1 border-base-content/10 bg-base-100">
  <figure class="p-1 sm:p-6">
    {#if !!article.cover_url}
      <img class="rounded-box" src={article.cover_url} alt={article.title[locale]} width={size.width} height={size.height} />
    {:else}
      <img class="rounded-box" src="https://ajarai.my.id/og-image.jpg" alt={article.title[locale]} />
    {/if}
  </figure>
  <a class="card-body link p-2 link-hover sm:p-6" hreflang={locale} {href}>
    <h3 class="merriweather line-clamp-2 text-sm">{article.title[locale]}</h3>
    <p class="text-xs">{article.excerpt![locale]}</p>
    <div class="card-actions"></div>
  </a>
</div>
