<script lang="ts">
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import t9n from '#lib/i18n/i18n.ts'
  import Globe from './icons/lucide/Globe.svelte'

  const onChange = (event: Event & { currentTarget: EventTarget & HTMLInputElement }) => {
    localStorage.setItem('lang', event.currentTarget.value)
    document.documentElement.lang = event.currentTarget.value.split('-')[0]
  }
</script>

<div class="flex items-center gap-1 rounded-box border-1 border-base-content/20 bg-base-200 p-1">
  <Globe class="hidden h-[1em] opacity-60 sm:block" />
  <div class="join" role="radiogroup" id="group-language-switcher">
    {#each Object.keys(t9n) as locale}
      {const label = $derived(i18n(`languages.${locale.split('-')[0]}`))}
      <input class="btn join-item font-mono btn-xs" type="radio" name="options" id={locale} value={locale} aria-label={`${label}`} bind:group={shared.locale} onchange={onChange} />
    {/each}
  </div>
</div>
