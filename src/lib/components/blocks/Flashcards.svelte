<script lang="ts">
  import t9n from '#lib/i18n/i18n.ts'
  import { i18n } from '#lib/shared.svelte.ts'
  import PlayingCard from '../PlayingCard.svelte'

  type Props = {
    locale: 'id-ID' | 'en-US'
    flashcards: App.Flashcard[]
  }

  let { locale, flashcards = $bindable() }: Props = $props()

  const count = $derived(flashcards.length)
  const countFlipped = $derived.by(() => {
    return flashcards.filter((card) => card.flipped).length
  })
</script>

<section class="dot-pattern card w-full bg-base-300">
  {#if !!flashcards && flashcards.length}
    <div class="card-body">
      <h4 class="merriweather card-title">{t9n[locale].flashcardSection.heading}</h4>
      <p>{t9n[locale].flashcardSection.tagline}</p>
      <div class="mx-auto grid gap-2 sm:grid-cols-2">
        {#each flashcards as card (card.id)}
          <PlayingCard bind:flipped={card.flipped}>
            {#snippet front()}
              <div class="p-4 text-sm">
                <span>{card.front[locale]}</span>
              </div>
            {/snippet}
            {#snippet back()}
              <div class="pattern grid items-center p-4 text-sm">
                <span><i>{card.back[locale]}</i></span>
              </div>
            {/snippet}
          </PlayingCard>
        {/each}
      </div>
      <div class="divider">
        <span class="text-xs">{i18n('flashcardSection.count', { count: `${countFlipped}/${count}` })}</span>
      </div>
      <div class="card-actions"></div>
    </div>
  {/if}
</section>
