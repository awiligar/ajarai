<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { ClassValue } from 'svelte/elements'

  type Props = {
    flipped?: boolean
    width?: string
    label?: string
    front?: Snippet
    back?: Snippet
    class?: ClassValue
  }

  let { flipped = $bindable(false), width = '15rem', label = 'Playing card', front, back, class: className }: Props = $props()
</script>

<button type="button" class={['playing-card', { flipped }, className]} style:width aria-pressed={flipped} aria-label="{label}, {flipped ? 'back' : 'front'} showing. Flip" onclick={() => (flipped = !flipped)}>
  <span class="inner">
    <span class="face front">
      {#if front}{@render front()}{:else}<span class="pip">♠</span>{/if}
    </span>
    <span class="face back">
      {#if back}{@render back()}{:else}<span class="pattern"></span>{/if}
    </span>
  </span>
</button>
