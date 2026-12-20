<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
  import { goto } from '$app/navigation'
  import { fetchLogOut } from '../fetchers'

  let pending = $state(false)

  const onSubmit = async (event: SubmitEvent) => {
    pending = true
    event.preventDefault()
    await fetchLogOut()
    pending = false
    goto('/')
  }
</script>

<form class="flex" onsubmit={onSubmit}>
  <button class="flex-1 cursor-pointer text-start text-error" type="submit">
    {#if pending}
      <span class="loading mr-2 loading-xs loading-spinner"></span>
    {/if}
    <span>{i18n('logOut')}</span>
  </button>
</form>
