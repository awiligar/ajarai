<script lang="ts">
  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    jobs = $derived(obj.jobs as App.Job[]),
    platforms = $derived(obj.platforms as App.Platform[])
</script>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n('home.title')}</a></li>
      <li><a href="/platforms">{i18n('jobs')}</a></li>
    </ul>
  </div>
</header>
<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content w-full max-w-5xl">
      <div class="w-full">
        <h1 class="merriweather text-xl font-bold">{i18n('jobs')}</h1>
        <ul class="flex flex-wrap gap-2 py-6">
          {#each jobs as job (job.id)}
            {const platform = $derived(platforms.filter((v) => v.id === job.platform_id)[0])}
            {const pay = $derived(job.pay_min === job.pay_max ? `${job.pay_max}` : `${job.pay_min}-${job.pay_max}`)}
            <li class="w-full rounded-box border-1 border-base-content/10 bg-base-100 sm:max-w-xs">
              <div class="p-10">
                <figure class="inline-block overflow-hidden rounded-box border-1 border-base-300 bg-base-100">
                  <img src={platform.logo_url} alt={job.title['en-US']} width="50" height="50" />
                </figure>
              </div>
              <div class="p-6">
                <h3 class="merriweather font-lg font-bold">{job.title[shared.locale]}</h3>
                <div class="flex items-center gap-2 opacity-80">
                  <span class="text-sm">{platform.name}</span>
                  <span class="text-xs font-thin">{'•'}</span>
                  <RelativeTime class="text-sm" date={job.created_at} />
                </div>
                <p class="leading-0">
                  <span class="text-2xl text-info">{pay}</span>
                  <span class="text-sm">{`${job.pay_currency}`}</span>
                  <br />
                  <span class="text-xs">{`/${job.pay_unit}`}</span>
                </p>
              </div>
              <div class="flex justify-end p-6">
                <a class="btn btn-ghost" href={`/platforms/${platform.slug}/${job.slug}`}>
                  <span>{'→'}</span>
                </a>
              </div>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
</main>
