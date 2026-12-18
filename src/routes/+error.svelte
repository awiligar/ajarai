<script lang="ts">
  import ExternalLink from '#lib/components/icons/lucide/ExternalLink.svelte'
  import { i18n } from '#lib/shared.svelte.ts'
  import { page } from '$app/state'

  let waking = $state(false)

  const asleep = $derived(page.status >= 500)

  const title = $derived.by(() => {
    if (asleep) {
      return waking ? i18n('errorPage.wakingUp') : i18n('errorPage.serverNapping')
    }
    return page.status === 404 ? i18n('errorPage.pageNotFound') : i18n('errorPage.somethingWentWrong')
  })

  const detail = $derived.by(() => {
    if (asleep) {
      return waking ? i18n('errorPage.retryDescription') : i18n('errorPage.serverNappingDescription')
    }
    return page.status === 404 ? i18n('errorPage.pageNotFoundDescription') : page.error?.message
  })
</script>

<svelte:head>
  <title>{page.status} · AjarAI</title>
</svelte:head>

<main>
  <section class="hero sm:min-h-[calc(100vh-64px)]">
    <div class="hero-content">
      <div class="prose text-center">
        <div aria-live="polite">
          <h1 class="merriweather">{title}</h1>
          <p>{detail}</p>
        </div>
        {#if !asleep}
          <a class="not-prose btn btn-sm" href="/">{i18n('errorPage.backToHome')}</a>
        {:else if !waking}
          <button class="btn btn-sm" onclick={() => location.reload()}>
            <span>{i18n('errorPage.tryAgain')}</span>
          </button>
          <a class="not-prose btn btn-sm" href="https://api.ajarai.my.id/healthz" target="_blank" rel="noopener noreferrer" onclick={() => (waking = true)}>
            <span>{i18n('errorPage.wakeServer')}</span>
            <ExternalLink class="h-4 w-4" />
          </a>
        {:else}
          <button class="not-prose btn btn-sm" onclick={() => location.reload()}>
            <span>{i18n('errorPage.tryAgain')}</span>
          </button>
          <a class="not-prose btn btn-sm" href="https://api.ajarai.my.id/healthz" target="_blank" rel="noopener noreferrer">
            <span>{i18n('errorPage.pingAgain')}</span>
            <ExternalLink class="h-4 w-4" />
          </a>
        {/if}
        <p class="text-xs">{i18n('errorPage.errorStatus', { status: page.status })}</p>
      </div>
    </div>
  </section>
</main>
