<script lang="ts">
  import Sanitized from '#lib/components/Sanitized.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    job = $derived(obj.job as App.Job),
    about = $derived(obj.about as App.I18n),
    platforms = $derived(obj.platforms as App.Platform[]),
    platform = $derived(platforms.filter((v) => v.id === job.platform_id)[0])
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
    <div class="hero-content max-w-5xl pt-10 pb-20">
      <div>
        <figure class="inline-block overflow-hidden rounded-box border-1 border-base-content/10 bg-base-100">
          <img src={platform.logo_url} alt={platform.name} width="60" height="60" />
        </figure>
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
