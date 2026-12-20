<script lang="ts">
  import { typedInView } from '#typed'
  import i18n from '#lib/i18n/i18n.ts'

  type Props = {
    selectionMap: Record<string, string>
    block: Omit<App.SelectionBlock, 'blocks'>
    locale: 'id-ID' | 'en-US'
  }

  let { selectionMap = $bindable(), block, locale }: Props = $props()

  let b = $derived(block as App.SelectionBlock)

  const aCorrect = $derived(!!selectionMap[b.id] && selectionMap[b.id] === b.correct_answer),
    aIncorrect = $derived(!!selectionMap[b.id] && selectionMap[b.id] !== b.correct_answer),
    aDisabled = $derived(!!selectionMap[b.id] && selectionMap[b.id] === 'b')

  const bCorrect = $derived(!!selectionMap[b.id] && selectionMap[b.id] === b.correct_answer),
    bIncorrect = $derived(!!selectionMap[b.id] && selectionMap[b.id] !== b.correct_answer),
    bDisabled = $derived(!!selectionMap[b.id] && selectionMap[b.id] === 'a')

  const typed = (text: string) => typedInView({ strings: [text], typeSpeed: 2, loop: false })
</script>

<form class="selection-block grid gap-4 sm:grid-cols-2 sm:gap-2">
  <label class="selection-block-radio rounded-box border-1 border-base-300 bg-base-100 p-4 text-sm" for={`${b.type}_${b.id}_a`}>
    <span class="selection-block-label badge border-base-300 badge-sm">
      {b.label_a![locale]}
    </span>
    <span {@attach typed(b.text_a![locale])}></span>
    <input class={[{ 'is-correct': aCorrect }, { 'is-incorrect': aIncorrect }, 'block opacity-0']} type="radio" id={`${b.type}_${b.id}_a`} name={`${b.type}_${b.id}_a`} value="a" disabled={aDisabled} bind:group={selectionMap[b.id]} />
    {#if !!selectionMap[b.id] && selectionMap[b.id] === 'a'}
      <span class={`selection-block-badge badge badge-sm ${b.correct_answer === 'a' ? 'badge-success' : 'badge-error'}`}>
        {#if b.correct_answer === 'a'}
          {i18n[locale].answers.correct}
        {:else}
          {i18n[locale].answers.incorrect}
        {/if}
      </span>
    {/if}
  </label>
  <label class="selection-block-radio rounded-box border-1 border-base-300 bg-base-100 p-4 text-sm" for={`${b.type}_${b.id}_b`}>
    <span class="selection-block-label badge border-base-300 badge-sm">
      {b.label_b![locale]}
    </span>
    <span {@attach typed(b.text_b![locale])}></span>
    <input class={[{ 'is-correct': bCorrect }, { 'is-incorrect': bIncorrect }, 'block opacity-0']} type="radio" id={`${b.type}_${b.id}_b`} name={`${b.type}_${b.id}_b`} value="b" disabled={bDisabled} bind:group={selectionMap[b.id]} />
    {#if !!selectionMap[b.id] && selectionMap[b.id] === 'b'}
      <span class={`selection-block-badge badge badge-sm ${b.correct_answer === 'b' ? 'badge-success' : 'badge-error'}`}>
        {#if b.correct_answer === 'b'}
          {i18n[locale].answers.correct}
        {:else}
          {i18n[locale].answers.incorrect}
        {/if}
      </span>
    {/if}
  </label>
</form>
