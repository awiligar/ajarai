<script lang="ts">
  import i18n from '#lib/i18n/i18n.ts'

  type Props = {
    locale: 'id-ID' | 'en-US'
    value: number
    block: App.RangeBlock
  }

  let { locale, value = $bindable(), block }: Props = $props()

  let revealed = $state(false),
    score = $derived(value / 25 + 1),
    className = $state(['range'])

  const onReveal = () => {
    if (score === block.correct_score) {
      className = ['range', 'range-success']
    } else {
      className = ['range']
    }
    revealed = true
  }

  $effect(() => {
    if (revealed) onReveal()
  })
</script>

<figure>
  <figcaption>{i18n[locale].rangeSection.instruction}</figcaption>
  <blockquote>
    <p>{block.prompt[locale]}</p>
  </blockquote>
</figure>
<figure>
  <figcaption>{i18n[locale].rangeSection.response}</figcaption>
  <blockquote>
    <p>{block.response[locale]}</p>
  </blockquote>
</figure>
<p>
  <strong>{i18n[locale].rangeSection.scoreQuestion}</strong>
  {#if block.variant === 'accuracy'}
    <span>{i18n[locale].rangeSection.accuracy}</span>
  {:else}
    <span>{i18n[locale].rangeSection.adherence}</span>
  {/if}
</p>
<div class="w-full">
  <input type="range" min="0" max="100" bind:value class={[...className, 'w-full']} step="25" />
  <div class="mt-2 flex justify-between px-2.5 font-mono text-xs">
    <span>|</span>
    <span>|</span>
    <span>|</span>
    <span>|</span>
    <span>|</span>
  </div>
  <div class="mt-2 flex justify-between px-2.5 font-mono text-xs">
    <span>1</span>
    <span>2</span>
    <span>3</span>
    <span>4</span>
    <span>5</span>
  </div>
</div>

<aside class="relative">
  {#if !revealed}
    <button type="button" class="btn absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2" onclick={onReveal}>
      <span>{i18n[locale].rangeSection.seeExplanation}</span>
    </button>
    <div class="absolute inset-0 z-5 bg-base-100/30 backdrop-blur-md"></div>
  {/if}
  <p>{block.explanation![locale]}</p>
</aside>
