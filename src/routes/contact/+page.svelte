<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
</script>

<svelte:head>
  <title>{i18n('contact')} | AjarAI</title>
</svelte:head>

<main>
  <section class="hero min-h-[calc(100vh-88px)]">
    <div class="hero-content">
      <div class="prose prose-sm text-center sm:prose-base">
        <h1 class="merriweather">{i18n('contactSection.heading')}</h1>
        <p>{i18n('contactSection.tagline')}</p>
        <fieldset class="fieldset inline-block bg-base-100 p-4">
          <legend class="fieldset-legend">{i18n('contactSection.devEmail')}</legend>
          <label class="input" for="developer_email">
            <input id="developer_email" name="developer_email" type="text" value="irhasm@outlook.com" readonly />
          </label>
        </fieldset>
      </div>
    </div>
  </section>
</main>
