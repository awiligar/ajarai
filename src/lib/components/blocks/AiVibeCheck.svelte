<script lang="ts">
  import VoteSplitBar, { type Choice } from '../VoteSplitBar.svelte'

  import { fetchVote } from '#fetchers'
  import { typedInView } from '#typed'
  import { getImageSizeFromUrl, scrollToId, snakeToCamel } from '#utils'
  import { randomMascot, keepSharp, type Mascot } from '#lib/mascotPairs.ts'
  import { addToast, i18n } from '#lib/shared.svelte.ts'

  const choices = ['a_much_more_human', 'a_more_human', 'a_slightly_more_human', 'no_difference', 'b_slightly_more_human', 'b_more_human', 'b_much_more_human']
  const flags = ['does_not_sound_human', 'sounds_like_a_template', 'vague_or_generic', 'too_perfect']

  type Props = {
    aiVibeCheck: App.ResolvedAiVibeCheck
  }

  let { aiVibeCheck }: Props = $props()

  const size = $derived(getImageSizeFromUrl(aiVibeCheck.image_url!))

  const newPair = (): Mascot[] => [randomMascot(), randomMascot()]

  let pair = $state.raw(newPair())
  let show = $state(false)
  let pending = $state(false)
  let chosen = $state('')
  let flagA = $state('')
  let flagB = $state('')
  let voted = $state(false)

  const typed = (text: string) => typedInView({ strings: [text], typeSpeed: 2, loop: false })

  const onShow = () => {
    show = true
    scrollToId('pseudonym_a')
  }

  const getChoiceLabel = (pseudonym_a: string, pseudonym_b: string, choice: string): string => {
    const char = choice[0]
    if (char === 'a') {
      const label = `${i18n(`aiVibeCheckChoices.${snakeToCamel(choice)}`)}`
      return `${pseudonym_a}${label.substring(1)}`
    } else if (char === 'b') {
      const label = `${i18n(`aiVibeCheckChoices.${snakeToCamel(choice)}`)}`
      return `${pseudonym_b}${label.substring(1)}`
    } else {
      return `${i18n(`aiVibeCheckChoices.${snakeToCamel(choice)}`)}`
    }
  }

  const onSubmit = async () => {
    pending = true
    const el = document.getElementById('ai_vibe_check_vote')
    el?.classList.add('shimmer')

    try {
      const flags_a = !!flagA ? [flagA] : []
      const flags_b = !!flagB ? [flagB] : []
      const voteRequest: App.Vote = { id: aiVibeCheck.id, locale: aiVibeCheck.locale, choice: chosen, flags_a, flags_b }

      const res = await fetchVote({ voteRequest })
      if (res.error) {
        addToast({ message: res.error })
        return
      }

      addToast({ message: res.message })
    } finally {
      voted = true
      pending = false
      el?.classList.remove('shimmer')
      scrollToId('pseudonym_a')
    }
  }
</script>

<figure>
  <figcaption><cite>{`${i18n('promptBy')} ajarai.my.id`}</cite></figcaption>
  <blockquote>
    <p>{aiVibeCheck.prompt}</p>
  </blockquote>
</figure>
<div class={`grid ${!!aiVibeCheck.image_url ? 'gap-2 sm:grid-cols-2' : 'gap-2'}`}>
  {#if !!aiVibeCheck.image_url}
    <figure class="text-center">
      <img class="mx-auto w-full max-w-xs min-w-0 rounded-box" src={aiVibeCheck.image_url} alt={aiVibeCheck.title} width={size?.width} height={size?.height} />
      <figcaption><cite>{i18n('promptAttachment')}</cite></figcaption>
    </figure>
  {/if}
  <div class="card my-auto rounded-none">
    <div class="card-body">
      <div class="card-actions justify-center">
        <button type="button" class="btn btn-primary" onclick={onShow} disabled={show}>
          <span>{i18n('runPrompt')}</span>
        </button>
      </div>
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
<div class="my-3 grid gap-4 sm:grid-cols-2 sm:gap-2">
  <div class="response-block">
    <h4 id="pseudonym_a" class="merriweather response-block-label jetbrains-mono badge border-base-300 badge-sm">
      {i18n('modelLabel', { pseudonym: aiVibeCheck.pseudonym_a })}
    </h4>
    <div class="w-full rounded-box border-1 border-base-300 bg-base-100 p-4">
      {#if show}
        <p class="jetbrains-mono text-sm"><span {@attach typed(aiVibeCheck.response_a)}></span></p>
      {:else}
        <p class="jetbrains-mono text-sm"><span {@attach typedInView({ strings: [''], typeSpeed: 800, loop: true })}></span></p>
      {/if}
    </div>
  </div>
  <div class="response-block">
    <h4 id="pseudonym_b" class="merriweather response-block-label jetbrains-mono badge border-base-300 badge-sm">
      {i18n('modelLabel', { pseudonym: aiVibeCheck.pseudonym_b })}
    </h4>
    <div class="w-full rounded-box border-1 border-base-300 bg-base-100 p-4">
      {#if show}
        <p class="jetbrains-mono text-sm"><span {@attach typed(aiVibeCheck.response_b)}></span></p>
      {:else}
        <p class="jetbrains-mono text-sm"><span {@attach typedInView({ strings: [''], typeSpeed: 800, loop: true })}></span></p>
      {/if}
    </div>
  </div>
</div>
{#if show}
  <form id="ai_vibe_check_vote" class="card border-1 border-base-300 bg-base-100">
    {#if voted}
      <div class="card-body">
        <VoteSplitBar {aiVibeCheck} vote={chosen as Choice} />
      </div>
    {:else}
      <div class="card-body">
        <h4 class="merriweather card-title">{i18n('aiVibeCheckVoteTitle')}</h4>
        <fieldset class="fieldset">
          <div class="grid gap-1">
            {#each choices as choice}
              <label class="btn justify-start btn-sm" for={choice}>
                <input class="radio radio-xs radio-secondary" id={choice} name={choice} aria-label={choice} type="radio" value={choice} bind:group={chosen} />
                <span>{getChoiceLabel(aiVibeCheck.pseudonym_a, aiVibeCheck.pseudonym_b, choice)}</span>
              </label>
            {/each}
          </div>
        </fieldset>
        <h4 class="merriweather card-title">{i18n('aiVibeCheckFlagTitle')}<span class="text-sm opacity-50">{`(${i18n('optional')})`}</span></h4>
        <fieldset class="fieldset flex flex-wrap gap-1 rounded-box border border-base-300 bg-base-200 p-4">
          <legend class="fieldset-legend">{aiVibeCheck.pseudonym_a}</legend>
          {#each flags as flag}
            <label for={`${flag}_a`} class="btn btn-xs sm:btn-sm" class:btn-secondary={flagA === flag}>
              <input id={`${flag}_a`} name={`${flag}_a`} class="hidden" type="radio" aria-label={flag} value={flag} bind:group={flagA} />
              <span>{i18n(`aiVibeCheckFlags.${snakeToCamel(flag)}`)}</span>
            </label>
          {/each}
        </fieldset>
        <fieldset class="fieldset flex flex-wrap gap-1 rounded-box border border-base-300 bg-base-200 p-4">
          <legend class="fieldset-legend">{aiVibeCheck.pseudonym_b}</legend>
          {#each flags as flag}
            <label for={`${flag}_b`} class="btn btn-xs sm:btn-sm" class:btn-secondary={flagB === flag}>
              <input id={`${flag}_b`} name={`${flag}_b`} class="hidden" type="radio" aria-label={flag} value={flag} bind:group={flagB} />
              <span>{i18n(`aiVibeCheckFlags.${snakeToCamel(flag)}`)}</span>
            </label>
          {/each}
        </fieldset>
        <div class="card-actions justify-end">
          {#if pending}
            <div class="btn btn-secondary">
              <span class="loading loading-sm loading-spinner"></span>
            </div>
          {:else}
            <button type="button" class="btn btn-secondary" onclick={onSubmit}>
              <span>{i18n('submit')}</span>
            </button>
          {/if}
        </div>
      </div>
    {/if}
  </form>
{/if}
