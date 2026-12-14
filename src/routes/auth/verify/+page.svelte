<script lang="ts">
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'

  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { fetchMe } from '#lib/fetchers/index.ts'

  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    token = $derived(obj.token as string)

  const onToken = async () => {
    if (!!token) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const res = await fetchMe()
      shared.user = res as App.User
      goto('/')
    }
  }

  onMount(() => onToken())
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
