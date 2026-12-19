<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
</script>

<svelte:head>
  <title>{i18n('advertisement')} | AjarAI</title>
</svelte:head>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content">
      <div class="prose prose-sm text-center sm:prose-base">
        <h1 class="merriweather">{i18n('adSection.heading')}</h1>
        <p>{i18n('adSection.tagline')}</p>
      </div>
    </div>
  </section>
</main>
