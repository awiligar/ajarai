<script lang="ts">
  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import Sanitized from '#lib/components/Sanitized.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    job = $derived(obj.job as App.Job),
    about = $derived(obj.about as App.I18n),
    platforms = $derived(obj.platforms as App.Platform[]),
    platform = $derived(platforms.filter((v) => v.id === job.platform_id)[0])

  const pay = $derived(job.pay_min >= job.pay_max ? `${job.pay_max}` : `${job.pay_min}-${job.pay_max}`)
</script>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n('home.title')}</a></li>
      <li><a href="/platforms">{i18n('platforms')}</a></li>
      <li><a href={`/platforms/${platform.slug}`}>{platform.name}</a></li>
      <li>{job.title[shared.locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="relative hero-content max-w-5xl pt-10 pb-20">
      <div class="lg:flex lg:flex-row-reverse lg:gap-6">
        <aside class="relative">
          <div class="card border-1 border-base-300 bg-base-100 lg:sticky lg:top-[100px] lg:z-5 lg:max-w-sm">
            <div class="p-6">
              <figure class="inline-block overflow-hidden rounded-box border-1 border-base-300">
                <img src={platform.logo_url} alt={platform.name} width="60" height="60" />
              </figure>
            </div>
            <div class="card-body">
              <h1 class="card-title font-mono text-3xl text-info">{pay}<span class="text-sm text-base-content">{`/${job.pay_unit}`}</span></h1>
              <RelativeTime date={!!job.updated_at ? job.updated_at : job.created_at} />
              <ul class="mb-3 flex flex-wrap gap-1">
                <li><span class="badge block badge-soft badge-info first-letter:uppercase">{job.work_type.replaceAll('_', ' ')}</span></li>
                {#each job.tags as tag}
                  <li><span class="badge badge-soft badge-info">{tag.name[shared.locale]}</span></li>
                {/each}
              </ul>
              <div class="card-actions">
                <a class="btn w-full btn-info" href={job.apply_url}>
                  <span>{i18n('apply')}</span>
                </a>
              </div>
            </div>
          </div>
        </aside>
        <article class="prose">
          <h1 class="merriweather mt-4 text-xl font-bold">{job.title[shared.locale]}</h1>
          <Sanitized html={about[shared.locale]} />
          <h2>{i18n('requirements')}</h2>
          <ul>
            {#each job.requirements as requirement}
              <li>{requirement[shared.locale]}</li>
            {/each}
          </ul>
        </article>
      </div>
    </div>
  </section>
</main>
