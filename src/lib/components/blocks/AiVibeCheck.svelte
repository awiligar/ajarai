<script lang="ts">
  import { typedInView } from '#typed'
  import { getImageSizeFromUrl } from '#utils'
  import { randomMascot, keepSharp, type Mascot } from '#lib/mascotPairs.ts'
  import { i18n } from '#lib/shared.svelte.ts'

  type Props = {
    aiVibeCheck: App.ResolvedAiVibeCheck
  }

  let { aiVibeCheck }: Props = $props()

  const size = $derived(getImageSizeFromUrl(aiVibeCheck.image_url!))

  const newPair = (): Mascot[] => [randomMascot(), randomMascot()]

  let pair = $state.raw(newPair())
  let show = $state(false)

  const typed = (text: string) => typedInView({ strings: [text], typeSpeed: 2, loop: false })
</script>

<figure>
  <figcaption><cite>{`${i18n('promptBy')} ajarai.my.id`}</cite></figcaption>
  <blockquote>
    <p>{aiVibeCheck.prompt}</p>
  </blockquote>
</figure>
<div class="card rounded-none">
  <div class="card-body">
    <div class="card-actions justify-center">
      <button type="button" class="btn btn-primary" onclick={() => (show = true)}>
        <span>{i18n('runPrompt')}</span>
      </button>
    </div>
  </div>
</div>
<div class="grid grid-cols-2 justify-between">
  {#each pair as mascot}
    <div class="mx-auto">
      <canvas class="canvas-mascot block" {@attach (canvas) => keepSharp(canvas, mascot)}></canvas>
    </div>
  {/each}
  <div class="mx-auto">
    <span class="jetbrains-mono text-center">{aiVibeCheck.pseudonym_a}</span>
  </div>
  <div class="mx-auto">
    <span class="jetbrains-mono text-center">{aiVibeCheck.pseudonym_b}</span>
  </div>
</div>
{#if !!aiVibeCheck.image_url}
  <figure class="text-center">
    <img class="mx-auto max-w-xs rounded-box" src={aiVibeCheck.image_url} alt={aiVibeCheck.title} width={size?.width} height={size?.height} />
    <figcaption><cite>{i18n('promptAttachment')}</cite></figcaption>
  </figure>
{/if}
<div class="my-3 grid gap-4 sm:grid-cols-2 sm:gap-2">
  <div class="response-block">
    <span class="response-block-label jetbrains-mono badge border-base-300">{aiVibeCheck.pseudonym_a}</span>
    <div class="w-full rounded-box border-1 border-base-300 bg-base-100 p-4">
      {#if show}
        <p class="jetbrains-mono text-sm"><span {@attach typed(aiVibeCheck.response_a)}></span></p>
      {:else}
        <p class="jetbrains-mono text-sm"><span {@attach typedInView({ strings: [''], typeSpeed: 800, loop: true })}></span></p>
      {/if}
    </div>
  </div>
  <div class="response-block">
    <span class="response-block-label jetbrains-mono badge border-base-300">{aiVibeCheck.pseudonym_b}</span>
    <div class="w-full rounded-box border-1 border-base-300 bg-base-100 p-4">
      {#if show}
        <p class="jetbrains-mono text-sm"><span {@attach typed(aiVibeCheck.response_b)}></span></p>
      {:else}
        <p class="jetbrains-mono text-sm"><span {@attach typedInView({ strings: [''], typeSpeed: 800, loop: true })}></span></p>
      {/if}
    </div>
  </div>
</div>
