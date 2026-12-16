<script lang="ts">
  import { compile } from 'mdsvex'
  import Sanitized from '../Sanitized.svelte'

  type Props = {
    block: App.CalloutBlock
    locale: 'en-US' | 'id-ID'
  }

  let { block, locale }: Props = $props()
</script>

<figure>
  <blockquote>
    <Sanitized html={compile((block.text as App.I18n)[locale]).code} />
  </blockquote>
  <figcaption><cite>{block.variant}</cite></figcaption>
</figure>
