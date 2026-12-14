<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { PrivacyPolicyPageState } from './state.svelte'

  let pageState = new PrivacyPolicyPageState()
</script>

<svelte:head>
  <title>Kebijakan Privasi – AjarAI</title>
  <meta name="description" content="Pelajari bagaimana AjarAI mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda serta hak Anda atas data tersebut." />
  <meta name="keywords" content="kebijakan privasi AjarAI, privasi data, perlindungan data pribadi, cookies, hak privasi" />
  <meta name="author" content="Irhas" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ajarai.my.id/privacy-policy/" />

  <meta property="og:title" content="Kebijakan Privasi – AjarAI" />
  <meta property="og:description" content="Informasi tentang pengumpulan, penggunaan, penyimpanan, dan perlindungan data pengguna di AjarAI." />
  <meta property="og:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta property="og:url" content="https://ajarai.my.id/privacy-policy/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kebijakan Privasi – AjarAI" />
  <meta name="twitter:description" content="Informasi tentang pengumpulan, penggunaan, penyimpanan, dan perlindungan data pengguna di AjarAI." />
  <meta name="twitter:image" content="https://ajarai.my.id/og-image.jpg" />
  <meta name="twitter:site" content="@irhasdev" />
</svelte:head>

<main>
  <section class="hero">
    <div class="hero-content max-w-xl py-20">
      <div>
        <h1 id="privacy-policy" class="merriweather font-bold">{i18n('privacyPolicy')}</h1>
        <ol class="list">
          {#each pageState.privacyPolicy as policy, i (policy.id)}
            <li class="list-row">
              <div>
                <h2 class="merriweather">{`${i + 1}. ${policy.title[shared.locale]}`}</h2>
                <p>{policy.paragraph[shared.locale]}</p>
              </div>
            </li>
          {/each}
        </ol>
      </div>
    </div>
  </section>
</main>
