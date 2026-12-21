<script lang="ts">
  import { addToast, i18n, shared } from '#lib/shared.svelte.ts'
  import { browser } from '$app/env'
  import { fetchCheckout, fetchOrder } from '../fetchers'
  import { formatPrice, setModal, snakeToCamel } from '../utils'

  let pending = $state(false),
    selectedPlacCode = $state('')

  const onGetPlan = async (planCode: string) => {
    selectedPlacCode = planCode
    pending = true
    const res = await fetchCheckout({ planCode })
    if (res.error) {
      addToast({ message: res.error })
      setModal('membership_modal', 'close')
      return
    }
    pending = false
    setModal('membership_modal', 'close')
    if (browser && window && !!res.data?.redirect_url) {
      localStorage.setItem('order_id', res.data.order_id)
      shared.pendingOrderId = res.data.order_id!
      window.open(res.data?.redirect_url, '_blank', 'noopener,noreferrer')
    }
  }

  const daysLeft = (end: string): string => {
    const now = Date.now()
    const endDate = new Date(end).getTime()
    const remaining = endDate - now
    const daysLeft = Math.max(0, Math.ceil(remaining / (1000 * 60 * 60 * 24)))
    return daysLeft.toString()
  }
  const elapsedProgress = (start: string, end: string): number => {
    const now = Date.now()
    const startDate = new Date(start).getTime()
    const endDate = new Date(end).getTime()
    const totalDuration = endDate - startDate
    const elapsedDuration = now - startDate
    const progress = 100 - (elapsedDuration / totalDuration) * 100
    return Math.max(0, Math.min(100, progress))
  }

  const redactId = (id: string): string => {
    if (id.length <= 8) return id

    return `${id.slice(0, 3)}...${id.slice(-3)}`
  }

  const refreshStatus = async () => {
    let orderId: string | null = null
    if (browser && window) orderId = localStorage.getItem('order_id') ?? null
    pending = true
    if (!!orderId) {
      const res = await fetchOrder({ orderId })
      shared.pendingOrder = res.data!
      await new Promise((resolve) => setTimeout(resolve, 3600))
    }
    pending = false
  }

  const onDone = async () => {
    if (browser && window) localStorage.removeItem('order_id')
    setModal('membership_modal', 'close')
    shared.membershipModalMode = 'membership'
    shared.pendingOrder = null
    shared.pendingOrderId = null
  }
</script>

<dialog id="membership_modal" class="modal">
  <div class="prose-xs modal-box prose">
    {#if shared.membershipModalMode === 'order'}
      <h3 class="merriweather">{i18n('membershipSection.resumeOrder')}</h3>
      {#if !!shared.pendingOrderId && !!shared.pendingOrder}
        <aside class={[{ shimmer: pending }, 'alert', { 'alert-success': shared.pendingOrder?.status === 'paid' }]}>
          <div>
            <h4 class="font-mono text-xs slashed-zero tabular-nums">{`ORDER_ID: ${redactId(shared.pendingOrderId!)}`}</h4>
            <p class="first-letter:uppercase">{shared.pendingOrder?.status}</p>
          </div>
        </aside>
      {/if}
      <div class="modal-action">
        {#if shared.pendingOrder?.status === 'paid'}
          <button type="button" class="btn" onclick={onDone}>
            <span>{i18n('membershipSection.done')}</span>
          </button>
        {:else}
          <button type="button" class="btn" onclick={refreshStatus} disabled={pending}>
            {#if pending}
              <span class="loading loading-xs loading-spinner"></span>
            {/if}
            <span>{i18n('membershipSection.refreshStatus')}</span>
          </button>
        {/if}
      </div>
    {:else if shared.membershipModalMode === 'membership'}
      <h3 class="merriweather">{i18n('membershipSection.title')}</h3>
      {#if !!shared.membership.ends_at}
        <div class="card bg-base-200">
          <div class="card-body">
            <h4 class="card-title font-mono slashed-zero tabular-nums">
              {daysLeft(shared.membership.ends_at!)}
              <span>{' hari lagi'}</span>
            </h4>
            <progress class="progress w-56" value={elapsedProgress(shared.membership.starts_at!, shared.membership.ends_at!)} max="100"></progress>
            <div class="card-actions"></div>
          </div>
        </div>
      {/if}
    {:else}
      <h3 class="merriweather">{i18n('plansSection.heading')}</h3>
      <div class="mt-3 grid gap-1 sm:grid-cols-2">
        <div class="card border-1 border-base-300 bg-base-200 sm:col-span-2">
          <div class="card-body">
            <h3 class="merriweather card-title text-sm">{i18n('plansSection.free')}</h3>
            <ul class="text-xs">
              <li>{i18n('plansSection.freeDescription')}</li>
            </ul>
            <div class="card-actions"></div>
          </div>
        </div>
        {#each shared.plans as plan (plan.id)}
          {const key = $derived(snakeToCamel(plan.code!))}
          <div class="card border-1 border-base-300 bg-base-200">
            <div class="card-body">
              <h3 class="merriweather card-title text-sm">{i18n(`plansSection.${key}`)}</h3>
              <span class="flex-0 font-mono text-xl font-semibold slashed-zero tabular-nums opacity-80">{formatPrice(plan.price_idr)}</span>
              {#if plan.code === 'plus_monthly'}
                <ul class="flex-1 text-xs">
                  <li>{i18n('plansSection.plusMonthlyDescription')}</li>
                </ul>
              {:else}
                <ul class="flex-1 text-xs">
                  <li>{i18n('plansSection.plusYearlyDescription')}</li>
                </ul>
              {/if}
              <div class="card-actions justify-end">
                {#if selectedPlacCode === plan.code && pending}
                  <div class="btn font-mono btn-accent btn-sm">
                    <span class="loading loading-xs loading-spinner"></span>
                  </div>
                {:else}
                  <button type="button" class="btn font-mono btn-accent btn-sm" onclick={() => onGetPlan(plan.code)}>
                    <span>{i18n('plansSection.get')}</span>
                  </button>
                {/if}
              </div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
  <form method="dialog" class="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
