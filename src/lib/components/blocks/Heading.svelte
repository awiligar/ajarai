<script lang="ts">
  import { slugify } from '#utils'

  type Props = {
    block: App.HeadingBlock
    locale: 'en-US' | 'id-ID'
  }

  let { block, locale }: Props = $props()
</script>

{#if block.level === 2}
  <h2 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h2>
{:else if block.level === 3}
  <h3 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h3>
{:else if block.level === 4}
  <h4 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h4>
{:else if block.level === 5}
  <h5 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h5>
{:else if block.level === 6}
  <h6 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h6>
{:else}
  <h1 class="merriweather" id={`${slugify(block.text[locale])}`}>{block.text[locale]}</h1>
{/if}
