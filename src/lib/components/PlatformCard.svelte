<script lang="ts">
  import { formatNumber } from '../utils'

  type Props = {
    platform: App.Platform
  }

  let { platform }: Props = $props()
</script>

<div class="card border-1 border-base-content/10 bg-base-100">
  <div class="p-1 sm:p-6">
    <figure class="inline-block rounded-sm border-1 border-base-300">
      <img src={platform.logo_url} alt={platform.name} width="50" height="50" />
    </figure>
  </div>
  <div class="card-body p-2 sm:p-6">
    <a class="merriweather card-title link link-hover" href={`/platforms/${platform.slug}`}>
      {platform.name}
    </a>
    <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div class="badge badge-soft badge-warning">
        <div class="rating rating-xs">
          <input id={platform.id} name={platform.id} type="radio" class="mask bg-orange-400 mask-star" aria-label="star" checked />
        </div>
        <span>{platform.rating.score}</span>
      </div>
      <a class="link leading-4 link-hover" href={platform.rating.url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
        {`${formatNumber(platform.rating.review_count)} Trustpilot review`}
      </a>
    </div>
    <div class="card-actions"></div>
  </div>
</div>
