<script lang="ts">
  import NestedBlock from './NestedBlock.svelte'

  type Props = {
    answered: boolean
    blocks: App.Block[]
    locale: 'id-ID' | 'en-US'
  }

  let { answered, blocks, locale }: Props = $props()
</script>

{#each blocks as nestedBlock (nestedBlock.id)}
  {#if !nestedBlock.showAfterAnswered || answered}
    <NestedBlock {locale} block={nestedBlock} />
  {/if}
{/each}
