<script lang="ts">
  import { shared } from '#lib/shared.svelte.ts'
  import i18n from '#lib/i18n/i18n.ts'

  const onChange = (event: Event & { currentTarget: EventTarget & HTMLInputElement }) => {
    localStorage.setItem('lang', event.currentTarget.value)
    document.documentElement.lang = event.currentTarget.value.split('-')[0]
  }
</script>

<div class="join" role="radiogroup" id="group-language-switcher">
  {#each Object.keys(i18n) as locale}
    <input class="btn join-item btn-xs" type="radio" name="options" id={locale} value={locale} aria-label={locale} bind:group={shared.locale} onchange={onChange} />
  {/each}
</div>
