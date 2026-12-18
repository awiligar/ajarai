<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'

  type Side = 'a' | 'no_difference' | 'b'

  export type Choice = 'a_much_more_human' | 'a_more_human' | 'a_slightly_more_human' | 'no_difference' | 'b_slightly_more_human' | 'b_more_human' | 'b_much_more_human'

  type Props = {
    pseudonym_a: string
    pseudonym_b: string
    newResults: App.Results
    vote?: Choice
  }

  let { pseudonym_a, pseudonym_b, newResults = $bindable(), vote }: Props = $props()

  const voteSide = $derived<Side | undefined>(vote === undefined || vote === 'no_difference' ? vote : vote.startsWith('a_') ? 'a' : 'b')

  const counts = $derived.by(() => {
    const c = newResults.choices
    return [c.a_much_more_human + c.a_more_human + c.a_slightly_more_human, c.no_difference, c.b_much_more_human + c.b_more_human + c.b_slightly_more_human]
  })

  const total = $derived(counts[0] + counts[1] + counts[2])

  const percents = $derived.by(() => {
    if (total === 0) return [0, 0, 0]

    const raw = counts.map((n) => (n * 100) / total)
    const rounded = raw.map(Math.floor)
    const left = 100 - rounded.reduce((sum, n) => sum + n, 0)

    raw
      .map((n, i) => ({ i, remainder: n - rounded[i] }))
      .sort((x, y) => y.remainder - x.remainder)
      .slice(0, left)
      .forEach(({ i }) => rounded[i]++)

    return rounded
  })

  const sides = $derived.by(() => {
    const [a, , b] = counts

    const color = (own: number, other: number) => (own > other ? { bar: 'bg-secondary', text: 'text-secondary' } : { bar: 'bg-neutral', text: 'text-neutral' })

    return [
      { key: 'a', label: pseudonym_a, ...color(a, b), align: 'text-left' },
      { key: 'no_difference', label: i18n('aiVibeCheckChoices.noDifference'), bar: 'bg-base-content/30', text: 'text-base-content/70', align: 'text-center' },
      { key: 'b', label: pseudonym_b, ...color(b, a), align: 'text-right' }
    ]
  })
</script>

<div class="mx-auto w-full max-w-md">
  <div class={['flex h-5 gap-2 overflow-hidden rounded-full', total === 0 && 'bg-base-300']} aria-hidden="true">
    {#each sides as side, i (side.key)}
      {#if counts[i] > 0}
        <div class={['basis-0', side.bar]} style={`flex-grow: ${counts[i]};`}></div>
      {/if}
    {/each}
  </div>
  <div class="mt-4 grid grid-cols-3 text-lg text-sm">
    {#each sides as side, i (side.key)}
      <div class={side.align}>
        <div class={['font-semibold', side.text]}>
          <span>{side.label}</span>
          <br />
          {#if voteSide === side.key}
            <span class="mr-1 badge badge-xs badge-success">{i18n('you')}</span>
          {/if}
        </div>
        <div class="font-bold">{percents[i]}%</div>
      </div>
    {/each}
  </div>
</div>
