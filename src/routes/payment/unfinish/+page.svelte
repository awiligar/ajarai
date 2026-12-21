<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()
</script>

<svelte:head>
  <title>{data.statusCode} · AjarAI</title>
</svelte:head>

<main>
  <section class="hero">
    <div class="hero-content py-20">
      <div class="prose-xs prose">
        <h1 class="merriweather first-letter:uppercase">{data.transactionStatus}</h1>
        <pre class="not-prose"><code>status_code:</code></pre>
        <pre class="not-prose"><code>{data.statusCode}</code></pre>
        <pre class="not-prose"><code>transaction_status:</code></pre>
        <pre class="not-prose"><code>{data.transactionStatus}</code></pre>
        <pre class="not-prose"><code>order_id:</code></pre>
        <pre class="not-prose break-all whitespace-pre-wrap"><code>{data.orderId}</code></pre>
        <div class="mt-3 flex justify-end">
          <a type="button" class="not-prose btn" href="/">
            <span>{i18n('errorPage.backToHome')}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</main>
