<script lang="ts">
  import { compile } from 'mdsvex'
  import Sanitized from '../Sanitized.svelte'
  import Info from '../icons/lucide/Info.svelte'
  import LightBulb from '../icons/lucide/LightBulb.svelte'
  import CircleExclamationPoint from '../icons/lucide/CircleExclamationPoint.svelte'

  type Props = {
    block: App.CalloutBlock
    locale: 'en-US' | 'id-ID'
  }

  let { block, locale }: Props = $props()

  let alertVariant = $derived.by(() => {
    if (block.variant === 'info') {
      return 'alert-info'
    } else if (block.variant === 'tip') {
      return 'alert-success'
    } else if (block.variant === 'warning') {
      return 'alert-warning'
    } else {
      return 'alert-neutral'
    }
  })

  let btnVariant = $derived.by(() => {
    if (block.variant === 'info') {
      return 'btn-info'
    } else if (block.variant === 'tip') {
      return 'btn-success'
    } else if (block.variant === 'warning') {
      return 'btn-warning'
    } else {
      return 'btn-neutral'
    }
  })
</script>

<div class={['not-prose', 'alert', alertVariant]}>
  <div class={['btn', 'hidden', 'btn-circle', 'btn-ghost', btnVariant, 'sm:flex']}>
    {#if block.variant === 'info'}
      <Info class="h-5 w-5 text-info-content" />
    {:else if block.variant === 'tip'}
      <LightBulb class="h-5 w-5 text-success-content" />
    {:else if block.variant === 'warning'}
      <CircleExclamationPoint class="h-5 w-5 text-warning-content" />
    {:else}
      <span>{block.variant}</span>
    {/if}
  </div>
  <div>
    <div class={['btn', 'mb-3', 'btn-circle', 'btn-ghost', btnVariant, 'sm:hidden']}>
      {#if block.variant === 'info'}
        <Info class="h-5 w-5 text-info-content" />
      {:else if block.variant === 'tip'}
        <LightBulb class="h-5 w-5 text-success-content" />
      {:else if block.variant === 'warning'}
        <CircleExclamationPoint class="h-5 w-5 text-warning-content" />
      {:else}
        <span>{block.variant}</span>
      {/if}
    </div>
    <Sanitized html={compile((block.text as App.I18n)[locale]).code} />
  </div>
</div>
