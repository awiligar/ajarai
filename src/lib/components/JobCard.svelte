<script lang="ts">
  import RelativeTime from './RelativeTime.svelte'

  type Props = {
    locale: 'id-ID' | 'en-US'
    platform: App.Platform
    job: App.Job
  }

  let { locale, platform, job }: Props = $props()

  const pay = $derived(job.pay_min === job.pay_max ? `${job.pay_max}` : `${job.pay_min}-${job.pay_max}`)
</script>

<div class="card rounded-xl border-1 border-base-content/10 bg-base-100">
  <div class="m-1 flex items-center justify-between rounded-lg p-1 sm:p-6">
    <figure class="overflow-hidden rounded-sm border-1 border-base-300">
      <img src={platform.logo_url} alt={job.title[locale]} width="50" height="50" />
    </figure>
    <p class="text-right leading-4">
      <span class="text-xl font-semibold text-info">{pay}</span>
      <span class="text-xs">{`${job.pay_currency}`}</span>
      <br />
      <span class="text-xs">{`/${job.pay_unit}`}</span>
    </p>
  </div>
  <a class="card-body link p-2 link-hover sm:p-6" hreflang={locale} href={`/platforms/${platform.slug}/${job.slug}`}>
    <h3 class="merriweather card-title text-sm">{job.title[locale]}</h3>
    <p class="text-xs"><span>{`${platform.name} · `}</span><RelativeTime date={job.created_at} /></p>
    <div class="card-actions"></div>
  </a>
</div>
