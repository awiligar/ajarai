<script lang="ts">
  import { addToast, i18n, shared } from '#lib/shared.svelte.ts'
  import { fetchMagicLink } from '../fetchers'
  import UserRound from './icons/lucide/UserRound.svelte'

  let pending = $state(false)
  let sent = $state(false)

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault()

    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)

    const email = formData.get('email') as string

    pending = true

    try {
      const res = await fetchMagicLink({ email })

      if (res.error) {
        addToast({ message: res.error })
        return
      }

      sent = true
      addToast({ message: res.message! })
    } catch (error) {
      console.error('Failed to send magic link:', error)

      addToast({
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      })
    } finally {
      pending = false
    }
  }
</script>

<button class={['btn btn-circle', { 'opacity-0': shared.pendingAuth }]} popovertarget="popover-1" style="anchor-name:--anchor-1">
  <UserRound class="h-5 w-5" />
</button>
<div class="dropdown dropdown-end w-80 rounded-box bg-base-100 shadow-sm" popover id="popover-1" style="position-anchor:--anchor-1">
  {#if sent}
    <div class="card">
      <div class="card-body">
        <h2 class="card-title">{i18n('formMagicLink.checkInbox')}</h2>
        <p>{i18n('formMagicLink.clickInstruction')}</p>
      </div>
    </div>
  {:else}
    <form class="card" onsubmit={onSubmit}>
      <div class="card-body">
        <h2 class="card-title">{i18n('formMagicLink.getLink')}</h2>
        <p>{i18n('formMagicLink.emailInstruction')}</p>
        <fieldset class="fieldset">
          <label class="floating-label">
            <span>{i18n('formMagicLink.yourEmail')}</span>
            <input type="email" name="email" placeholder="mail@site.com" class="input input-md" autocomplete="email" required />
          </label>
        </fieldset>
        <div class="card-actions justify-end">
          <button type="submit" class="btn btn-primary" disabled={pending}>
            {#if pending}
              <span class="loading loading-sm loading-spinner"></span>
              <span>{i18n('formMagicLink.label.sending')}</span>
            {:else}
              <span>{i18n('formMagicLink.label.send')}</span>
            {/if}
          </button>
        </div>
      </div>
    </form>
  {/if}
</div>
