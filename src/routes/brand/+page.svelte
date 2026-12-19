<script lang="ts">
  import BrandLogo from '#lib/components/BrandLogo.svelte'
  import { i18n } from '#lib/shared.svelte.ts'
</script>

<svelte:head>
  <title>{i18n('brand')} | AjarAI</title>
</svelte:head>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content pt-10 pb-20">
      <div class="prose prose-sm text-center sm:prose-base">
        <h1 class="merriweather">{i18n('brandSection.heading')}</h1>
        <p>{i18n('brandSection.tagline')}</p>
        <h2 class="merriweather">Logo</h2>
        <BrandLogo class="mx-auto" />
        <h2 class="merriweather">{i18n('brandSection.colors')}</h2>
        <div class="mx-auto grid grid-cols-4 gap-1">
          <button type="button" class="not-prose btn bg-base-100">{'A'}</button>
          <button type="button" class="not-prose btn bg-base-200">{'A'}</button>
          <button type="button" class="not-prose btn bg-base-300">{'A'}</button>
          <button type="button" class="not-prose btn btn-neutral">{'A'}</button>
          <button type="button" class="not-prose btn btn-primary">{'A'}</button>
          <button type="button" class="not-prose btn btn-secondary">{'A'}</button>
          <button type="button" class="not-prose btn btn-accent">{'A'}</button>
          <button type="button" class="not-prose btn btn-info">{'A'}</button>
          <button type="button" class="not-prose btn btn-success">{'A'}</button>
          <button type="button" class="not-prose btn btn-warning">{'A'}</button>
          <button type="button" class="not-prose btn btn-error">{'A'}</button>
        </div>
        <h2 class="merriweather">{i18n('brandSection.font')}</h2>
        <ul class="text-left">
          <li><span class="jetbrains-mono">JetBrains-Mono</span></li>
          <li><span class="merriweather">Merriweather</span></li>
          <li>Roboto Serif</li>
        </ul>
      </div>
    </div>
  </section>
</main>
