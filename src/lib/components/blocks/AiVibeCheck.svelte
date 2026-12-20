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

  let { aiVibeCheck = $bindable() }: Props = $props()

  const size = $derived(getImageSizeFromUrl(aiVibeCheck.image_url!))

  const newPair = (): Mascot[] => [randomMascot(), randomMascot()]

  let pair = $state.raw(newPair())
  let show = $state(false)
  let pending = $state(false)
  let chosen = $state('')
  let flagA = $state('')
  let flagB = $state('')
  let voted = $state(false)
  let newResults = $state<App.Results>()
  let flagsAMap = $state<Record<string, number>>({})
  let flagsBMap = $state<Record<string, number>>({})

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

  const getVoteTitle = (results: App.Results, chosen: string): string => {
    if (results.total_votes < 4) return i18n('aiVibeCheckResults.needMoreReviews')
    const aSum = results.choices.a_much_more_human + results.choices.a_more_human + results.choices.a_slightly_more_human
    const bSum = results.choices.b_much_more_human + results.choices.b_more_human + results.choices.b_slightly_more_human
    const dominant = aSum > bSum ? 'a' : 'b'
    const dominantPseudonym = dominant === 'a' ? aiVibeCheck.pseudonym_a : aiVibeCheck.pseudonym_b
    const dominantPercent = dominant === 'a' ? Math.round((aSum / results.total_votes) * 100) : Math.round((bSum / results.total_votes) * 100)
    if (chosen[0] === dominant) {
      return i18n('aiVibeCheckResults.likeYou', { percent: dominantPercent, pseudonym: dominantPseudonym })
    } else {
      return i18n('aiVibeCheckResults.pickThisTime', { percent: dominantPercent, pseudonym: dominantPseudonym })
    }
  }

  const getFlags = (side: 'a' | 'b', results: App.Results): Record<string, number> => {
    let flag: Record<string, number> = {}
    if (side === 'a') {
      if (results.flags.a.does_not_sound_human > 0) flag['does_not_sound_human'] = results.flags.a.does_not_sound_human
      if (results.flags.a.sounds_like_a_template > 0) flag['sounds_like_a_template'] = results.flags.a.sounds_like_a_template
      if (results.flags.a.vague_or_generic > 0) flag['vague_or_generic'] = results.flags.a.vague_or_generic
      if (results.flags.a.too_perfect > 0) flag['too_perfect'] = results.flags.a.too_perfect
    } else {
      if (results.flags.b.does_not_sound_human > 0) flag['does_not_sound_human'] = results.flags.b.does_not_sound_human
      if (results.flags.b.sounds_like_a_template > 0) flag['sounds_like_a_template'] = results.flags.b.sounds_like_a_template
      if (results.flags.b.vague_or_generic > 0) flag['vague_or_generic'] = results.flags.b.vague_or_generic
      if (results.flags.b.too_perfect > 0) flag['too_perfect'] = results.flags.b.too_perfect
    }
    return flag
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
      newResults = res.data!
      flagsAMap = getFlags('a', newResults)
      flagsBMap = getFlags('b', newResults)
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
        <h4 class="merriweather card-title">
          {getVoteTitle(newResults!, chosen)}
        </h4>
        <VoteSplitBar pseudonym_a={aiVibeCheck.pseudonym_a} pseudonym_b={aiVibeCheck.pseudonym_b} bind:newResults={newResults!} vote={chosen as Choice} />
        <p>{i18n('aiVibeCheckResults.sum', { sum: newResults!.total_votes })}</p>
        {#if Object.keys(flagsAMap).length > 0}
          <div class="alert">
            <div>
              <h5 class="merriweather font-bold">{i18n('aiVibeCheckResults.flagTitle', { pseudonym: aiVibeCheck.pseudonym_a })}</h5>
              <p class="quote line-clamp-1"><i>{`${aiVibeCheck.response_a.split(/\s+/).slice(0, 7).join(' ')}...`}</i></p>
              <div class="flex flex-wrap">
                {#each Object.keys(flagsAMap) as flag}
                  <div class="badge badge-sm">
                    <p>
                      {i18n(`aiVibeCheckFlags.${snakeToCamel(flag)}`)}
                      <span class="font-semibold text-info">{flagsAMap[flag]}</span>
                    </p>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/if}
        {#if Object.keys(flagsBMap).length > 0}
          <div class="alert">
            <div>
              <h5 class="merriweather font-bold">{i18n('aiVibeCheckResults.flagTitle', { pseudonym: aiVibeCheck.pseudonym_b })}</h5>
              <p class="quote line-clamp-1"><i>{`${aiVibeCheck.response_b.split(/\s+/).slice(0, 7).join(' ')}...`}</i></p>
              <div class="flex flex-wrap">
                {#each Object.keys(flagsBMap) as flag}
                  <div class="badge badge-sm">
                    <p>
                      {i18n(`aiVibeCheckFlags.${snakeToCamel(flag)}`)}
                      <span class="font-semibold text-info">{flagsBMap[flag]}</span>
                    </p>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/if}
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
            <label for={`${flag}_a`} class={['btn btn-xs', { 'btn-secondary': flagA === flag }, 'sm:btn-sm']}>
              <input id={`${flag}_a`} name={`${flag}_a`} class="hidden" type="radio" aria-label={flag} value={flag} bind:group={flagA} />
              <span>{i18n(`aiVibeCheckFlags.${snakeToCamel(flag)}`)}</span>
            </label>
          {/each}
        </fieldset>
        <fieldset class="fieldset flex flex-wrap gap-1 rounded-box border border-base-300 bg-base-200 p-4">
          <legend class="fieldset-legend">{aiVibeCheck.pseudonym_b}</legend>
          {#each flags as flag}
            <label for={`${flag}_b`} class={['btn btn-xs', { 'btn-secondary': flagB === flag }, 'sm:btn-sm']}>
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
