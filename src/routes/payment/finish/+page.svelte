<script lang="ts">
  import { onMount } from 'svelte'
  import type { PageData } from './$types'
  import { browser } from '$app/env'
  import { fetchOrder } from '#lib/fetchers/index.ts'
  import { addToast, i18n, shared } from '#lib/shared.svelte.ts'

  let { data }: { data: PageData } = $props()

  const onSettlement = async () => {
    if (data.transactionStatus === 'settlement') {
      let orderId: string | null = null
      if (browser && window) orderId = localStorage.getItem('order_id') ?? ''
      if (!!orderId) {
        const res = await fetchOrder({ orderId })
        if (res.error) {
          addToast({ message: res.error })
          return
        }
        addToast({ message: res.message })
        shared.pendingOrder = res.data!
        if (shared.pendingOrder.status === 'paid') shared.user.is_plus = true
      }
    }
  }

  onMount(() => onSettlement())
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
        <pre class="not-prose"><code>action:</code></pre>
        <pre class="not-prose"><code>{data.action}</code></pre>
        <div class="mt-3 flex justify-end">
          <a type="button" class="not-prose btn" href="/">
            <span>{i18n('errorPage.backToHome')}</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</main>
