<script lang="ts">
  import { onMount } from 'svelte'

  import { i18n } from '#lib/shared.svelte.ts'

  import type { PageData } from './$types'
  import { VerifyPageState } from './state.svelte'

  let pageState = new VerifyPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    error = $derived(obj.error as string),
    message = $derived(obj.message as string),
    token = $derived(obj.token as string)

  onMount(() => {
    pageState.onVerify(token, error, message)
  })
</script>

<main>
  <section class="hero min-h-screen">
    <div class="hero-content">
      <div class="max-w-xs text-center">
        <div class="btn btn-circle btn-ghost">
          <span class="loading loading-md loading-spinner"></span>
        </div>
        <p class="py-6">{i18n('verificationInstruction')}</p>
      </div>
    </div>
  </section>
</main>
