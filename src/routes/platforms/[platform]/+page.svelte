<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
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
      <div>
        <figure class="inline-block overflow-hidden rounded-box border-1 border-base-content/10 bg-base-100">
          <img src={platform.logo_url} alt={platform.name} width="60" height="60" />
        </figure>
        <h1 class="merriweather mt-4 text-2xl font-bold">{platform.name}</h1>
        <p class="py-6 text-sm opacity-80">{platform.overview[shared.locale]}</p>
      </div>
    </div>
  </section>
</main>
