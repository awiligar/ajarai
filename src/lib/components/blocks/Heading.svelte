<script lang="ts">
  import { slugify } from '#utils'

  type Props = {
    headingBlock: App.HeadingBlock
    locale: 'en-US' | 'id-ID'
  }

  let { headingBlock, locale }: Props = $props()
</script>

{#if headingBlock.level === 2}
  <h2 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h2>
{:else if headingBlock.level === 3}
  <h3 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h3>
{:else if headingBlock.level === 4}
  <h4 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h4>
{:else if headingBlock.level === 5}
  <h5 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h5>
{:else if headingBlock.level === 6}
  <h6 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h6>
{:else}
  <h1 class="merriweather" id={`${slugify(headingBlock.text[locale])}`}>{headingBlock.text[locale]}</h1>
{/if}
