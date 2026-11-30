<script lang="ts">
  import Sanitized from '#lib/components/Sanitized.svelte'
  import { formatRelativeUtcDate } from '#lib/utils/index.ts'
  import { onMount } from 'svelte'
  import type { LayoutData } from './$types'
  import { HomePageState } from './state.svelte'

  let { data }: { data: LayoutData } = $props(),
    pageState = new HomePageState()

  const obj = $derived(data as any),
    jobs = $derived(obj.jobs as App.Job[]),
    aboutCodes = $derived(obj.aboutCodes as Record<string, string>)

  onMount(() => {
    for (const job of jobs) {
      pageState.setAboutStyle(`about-${job.id}`)
    }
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

<header></header>
<main>
  <secton class="hero min-h-screen bg-base-200">
    <div class="hero-content text-center">
      <div class="max-w-xl">
        <h1 class="merriweather text-5xl font-bold">Jalan Masuk Kerja AI Trainer untuk Orang Indonesia</h1>
        <p class="py-6">Belajar jadi AI trainer dari nol. Pahami dasarnya, ketahui alasan pelamar diterima atau ditolak, hindari kesalahan umum, dan temukan lowongan pilihan yang memang butuh orang Indonesia.</p>
        <div class="badge badge-warning">Sedang dikembangkan</div>
      </div>
    </div>
  </secton>
  <section class="hero min-h-screen">
    <div class="hero-content max-w-3xl">
      <div>
        <h2 id="latest-job-openings" class="merriweather px-4 text-3xl font-bold">Lowongan terbaru</h2>
        <ul class="list py-6">
          {#each jobs as job (job.id)}
            {@const href = !!job.referalLink ? job.referalLink : job.url}
            <li class="list-row">
              <div>
                <p class="text-sm leading-5">
                  {job.payment.amount}
                  {job.payment.currency}
                  {job.payment.unit.id}
                </p>
                <a class="link text-lg font-bold link-hover" {href} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                  {job.title.id}
                </a>
                <div class="flex gap-3 opacity-60">
                  <p class="font-semibold">{job.platform}</p>
                  <span>•</span>
                  <time datetime={job.posted}>{formatRelativeUtcDate(job.posted, 'id')}</time>
                </div>
                <ul class="flex flex-wrap gap-2 pt-2">
                  {#each job.tags as tag}
                    <li class="badge badge-sm badge-info">{tag}</li>
                  {/each}
                </ul>
              </div>
              <div id={`about-${job.id}`} class="list-col-wrap space-y-2">
                <Sanitized html={aboutCodes[job.id]} />
              </div>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
</main>
<footer class="footer footer-center bg-base-300 p-4 text-base-content sm:footer-horizontal">
  <aside>
    <p>© {new Date().getFullYear()} <a href="https://ajarai.my.id">ajarai.my.id</a></p>
  </aside>
</footer>
