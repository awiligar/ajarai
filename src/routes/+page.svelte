<script lang="ts">
  import { onMount } from 'svelte'

  import { fetchMe } from '#fetchers'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { formatNumber } from '#utils'

  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import Flower2 from '#icons/lucide/Flower2.svelte'
  import FlaskConical from '#icons/lucide/FlaskConical.svelte'
  import MessagesCircle from '#icons/lucide/MessagesCircle.svelte'
  import NotebookPen from '#icons/lucide/NotebookPen.svelte'
  import Sprout from '#icons/lucide/Sprout.svelte'
  import ToyBrick from '#icons/lucide/ToyBrick.svelte'

  import type { LayoutData } from './$types'
  import { AcademyPageState } from './academy/state.svelte'

  let { data }: { data: LayoutData } = $props(),
    academyPageState = new AcademyPageState()

  const obj = $derived(data as any),
    jobs = $derived(obj.jobs as App.Job[]),
    platforms = $derived(obj.platforms as App.Platform[])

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
  <secton class="hero bg-base-200">
    <div class="hero-content max-w-xl md:max-w-3xl">
      <div class="text-center sm:p-10">
        <h1 class="merriweather text-3xl font-bold md:text-5xl">{i18n('home.hero.heading')}</h1>
        <p class="py-6 text-sm">{i18n('home.hero.tagline')}</p>
        <a class="btn btn-soft btn-primary btn-sm" href="/academy">
          <span>{i18n('home.hero.cta')}</span>
        </a>
      </div>
    </div>
  </secton>
  <secton class="hero bg-base-200">
    <div class="hero-content w-full max-w-4xl pb-20">
      <div class="w-full">
        <header class="my-6">
          <h1 class="merriweather text-xl font-bold">{i18n('academy')}</h1>
        </header>
        <ul class="list">
          {#each academyPageState.topics as topic, i (topic.id)}
            <li class="list-row" class:hidden={i > 0}>
              {#if topic.heading === 'coreSkills'}
                <Flower2 />
              {:else if topic.heading === 'technicalPath'}
                <ToyBrick />
              {:else if topic.heading === 'domainExpertPath'}
                <FlaskConical />
              {:else if topic.heading === 'interviewPrep'}
                <MessagesCircle />
              {:else if topic.heading === 'testYourself'}
                <NotebookPen />
              {:else}
                <Sprout />
              {/if}
              <div>
                {#if topic.required}
                  <h3 class="merriweather font-bold">
                    {i18n(`topics.${topic.heading}`)}
                    <span class="font-thin text-error">*</span>
                  </h3>
                {:else}
                  <h3 class="merriweather font-bold">{i18n(`topics.${topic.heading}`)}</h3>
                {/if}
              </div>
              <p class="list-col-wrap text-xs">{i18n(`topics.${topic.tagline}`)}</p>
              <button class="btn btn-xs">
                <span>{i18n('comingSoon')}</span>
              </button>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
  <secton class="hero bg-base-200">
    <div class="hero-content w-full max-w-3xl">
      <div class="w-full">
        <h2 class="merriweather text-xl font-bold">{i18n('jobs')}</h2>
        <ul class="flex flex-wrap gap-2 py-6">
          {#each jobs as job (job.id)}
            {@const platform = platforms.filter((v) => v.id === job.platform_id)[0]}
            {@const pay = job.pay_min === job.pay_max ? `${job.pay_max}` : `${job.pay_min}-${job.pay_max}`}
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
                <a class="btn btn-ghost" href={job.apply_url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                  <span>{'→'}</span>
                </a>
              </div>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
  <secton class="hero bg-base-200">
    <div class="hero-content w-full max-w-3xl">
      <div class="w-full">
        <h2 class="merriweather text-xl font-bold">{i18n('platforms')}</h2>
        <ul class="list py-6">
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
              <button class="btn btn-ghost" type="button">
                <span>{'→'}</span>
              </button>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </secton>
</main>
