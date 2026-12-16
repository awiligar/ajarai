<script lang="ts">
  import { compile } from 'mdsvex'
  import Sanitized from '../Sanitized.svelte'
  import Heading from './Heading.svelte'

  type Props = {
    block: App.Block
    locale: 'id-ID' | 'en-US'
  }

  let { block, locale }: Props = $props()
</script>

{#if block.type === 'markdown'}
  <Sanitized html={compile((block as App.MarkdownBlock).text[locale]).code} />
{:else if block.type === 'paragraph'}
  <p>{(block.text as App.I18n)[locale]}</p>
{:else if block.type === 'heading'}
  <Heading block={block as App.HeadingBlock} {locale} />
{/if}
