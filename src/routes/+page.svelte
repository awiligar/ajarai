<script lang="ts">
  import { onMount } from 'svelte'

  import { fetchMe } from '#fetchers'
  import { masonry } from '#lib/masonry.ts'
  import { i18n, shared } from '#lib/shared.svelte.ts'

  import AcademyCard from '#lib/components/AcademyCard.svelte'
  import JobCard from '#lib/components/JobCard.svelte'
  import PlatformCard from '#lib/components/PlatformCard.svelte'
  import BookOpenCheck from '#icons/lucide/BookOpenCheck.svelte'

  import { AcademyPageState } from './academy/state.svelte'
  import { HomePageState } from './state.svelte'
  import type { LayoutData } from './$types'

  let pageState = new HomePageState(),
    { data }: { data: LayoutData } = $props(),
    academyPageState = new AcademyPageState()

  const obj = $derived(data as any),
    jobs = $derived(obj.jobs as App.Job[]),
    platforms = $derived(obj.platforms as App.Platform[]),
    academyArticles = $derived(obj.academy as App.AcademyArticle[]),
    foundations = $derived(academyArticles.filter((a) => a.category.slug === 'foundation'))

  const onUser = async () => {
    if (!shared.user.id) {
      const res = await fetchMe()
      shared.user = res as App.User
    }
    shared.pending = false
  }

  onMount(() => {
    onUser()
  })
</script>

<svelte:head>
  <title>AjarAI – Panduan & Lowongan AI Trainer untuk Orang Indonesia</title>
  <meta name="description" content="Belajar jadi AI trainer dari nol. Pahami dasarnya, tahu kenapa pelamar ditolak atau diterima, hindari kesalahan umum, dan temukan lowongan pilihan khusus untuk orang Indonesia." />
  <meta name="keywords" content="AI trainer, AI trainer Indonesia, kerja AI trainer, lowongan AI trainer, kerja dari rumah, kerja remote, belajar AI, cara jadi AI trainer, tips lolos seleksi AI trainer, data annotator, kerja online Indonesia" />
  <meta name="author" content="Irhas" />
  <link rel="canonical" href="https://ajarai.my.id/" />

  <meta property="og:title" content="AjarAI – Jalan Masuk Kerja AI Trainer untuk Orang Indonesia" />
  <meta property="og:description" content="Panduan dasar, alasan pelamar lolos atau gagal, dan lowongan AI trainer pilihan yang butuh orang Indonesia." />
  <meta property="og:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta property="og:url" content="https://ajarai.my.id/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="AjarAI – Jalan Masuk Kerja AI Trainer untuk Orang Indonesia" />
  <meta name="twitter:description" content="Panduan dasar, alasan pelamar lolos atau gagal, dan lowongan AI trainer pilihan yang butuh orang Indonesia." />
  <meta name="twitter:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta name="twitter:site" content="@irhasdev" />
</svelte:head>

<main>
  <secton class="hero">
    <div class="hero-content max-w-xl md:max-w-3xl">
      <div class="prose prose-sm text-center sm:prose-base sm:p-10">
        <h1 class="merriweather">{i18n('home.hero.heading')}</h1>
        <p class="">{i18n('home.hero.tagline')}</p>
        <a class="not-prose btn btn-soft btn-primary btn-sm" href="/academy">
          <BookOpenCheck class="h-5 w-5" />
          <span>{i18n('home.hero.cta')}</span>
        </a>
      </div>
    </div>
  </secton>
  <secton class="hero">
    <div class="hero-content w-full max-w-4xl pb-20">
      <div class="prose prose-sm w-full max-w-full sm:prose-base" {@attach pageState.trackheroContentWidth}>
        <h2 class="merriweather">{i18n('academy')}</h2>
        <p>
          <strong>{`${i18n(`topics.${academyPageState.topics[0].heading}`)}:`}</strong>
          <span>{i18n(`topics.${academyPageState.topics[0].tagline}`)}</span>
        </p>
        <ul class="not-prose flex flex-wrap" {@attach masonry(pageState.options)}>
          {#each foundations as article (article.id)}
            {const width = $derived(!!pageState.colWidth ? `${pageState.colWidth}px` : 'calc(50% - 4px)')}
            <li class="p-1" style:width>
              <AcademyCard {article} locale={shared.locale} />
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
  <secton class="hero">
    <div class="hero-content w-full max-w-4xl pb-20">
      <div class="prose prose-sm w-full max-w-full sm:prose-base">
        <h2 class="merriweather">{i18n('jobs')}</h2>
        <p>{i18n('jobsTagline')}</p>
        <ul class="not-prose flex flex-wrap" {@attach masonry(pageState.options)}>
          {#each jobs as job (job.id)}
            {const platform = $derived(platforms.filter((v) => v.id === job.platform_id)[0])}
            {const width = $derived(!!pageState.colWidth ? `${pageState.colWidth}px` : 'calc(50% - 4px)')}
            <li class="p-1" style:width>
              <JobCard {platform} {job} locale={shared.locale} />
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
  <secton class="hero">
    <div class="hero-content w-full max-w-4xl pb-20">
      <div class="prose prose-sm w-full max-w-full sm:prose-base">
        <h2 class="merriweather">{i18n('platforms')}</h2>
        <p>{i18n('platformsTagline')}</p>
        <ul class="not-prose w-full" {@attach masonry(pageState.options)}>
          {#each platforms as platform (platform.id)}
            {const width = $derived(!!pageState.colWidth ? `${pageState.colWidth}px` : 'calc(50% - 4px)')}
            <li class="p-1" style:width>
              <PlatformCard {platform} />
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
</main>
