<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { TermsOfServicePageState } from './state.svelte'

  let pageState = new TermsOfServicePageState()
</script>

<svelte:head>
  <title>Syarat dan Ketentuan – AjarAI</title>
  <meta name="description" content="Baca syarat dan ketentuan penggunaan layanan AjarAI, termasuk akun, paket berbayar, lowongan pihak ketiga, hak kekayaan intelektual, dan tanggung jawab pengguna." />
  <meta name="keywords" content="syarat dan ketentuan AjarAI, ketentuan layanan, akun AjarAI, paket berbayar, lowongan AI trainer" />
  <meta name="author" content="Irhas" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ajarai.my.id/terms-of-service/" />

  <meta property="og:title" content="Syarat dan Ketentuan – AjarAI" />
  <meta property="og:description" content="Ketentuan penggunaan situs dan layanan AjarAI untuk pengguna di Indonesia." />
  <meta property="og:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta property="og:url" content="https://ajarai.my.id/terms-of-service/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Syarat dan Ketentuan – AjarAI" />
  <meta name="twitter:description" content="Ketentuan penggunaan situs dan layanan AjarAI untuk pengguna di Indonesia." />
  <meta name="twitter:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta name="twitter:site" content="@irhasdev" />
</svelte:head>

<main>
  <section class="hero">
    <div class="hero-content max-w-xl py-20">
      <div>
        <h1 id="terms-of-service" class="merriweather font-bold">{i18n('termsOfService')}</h1>
        <ol class="list">
          {#each pageState.termsOfService as tos, i (tos.id)}
            <li class="list-row">
              <div>
                <h2 class="merriweather">{`${i + 1}. ${tos.title[shared.locale]}`}</h2>
                <p>{tos.paragraph[shared.locale]}</p>
              </div>
            </li>
          {/each}
        </ol>
      </div>
    </div>
  </section>
</main>
