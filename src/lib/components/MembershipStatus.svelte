<script lang="ts">
  import { addToast, i18n, shared } from '#lib/shared.svelte.ts'
  import { browser } from '$app/env'
  import { fetchMembership, fetchOrder, fetchPlans } from '../fetchers'
  import { setModal } from '../utils'
  import Gem from './icons/lucide/Gem.svelte'

  const openMembershipModal = (mode: 'order' | 'membership' | 'plans') => {
    shared.membershipModalMode = mode
    setModal('membership_modal', 'open')
  }

  const onPlusUser = async () => {
    if (!shared.membership.ends_at) {
      const res = await fetchMembership()
      if (res.error || !res.data) {
        addToast({ message: res.error ?? 'Failed to load membership' })
        return
      }
      shared.membership = res.data
    }
    openMembershipModal('membership')
  }

  const onOrderId = async (orderId: string | null) => {
    if (!!orderId) {
      shared.pendingOrderId = orderId
      const orderRes = await fetchOrder({ orderId })
      if (!!orderRes.data) shared.pendingOrder = orderRes.data
      openMembershipModal('order')
    }
  }

  const onFreeUser = async () => {
    if (!shared.plans.length) {
      const plansRes = await fetchPlans()
      if (plansRes.error || !plansRes.data) {
        addToast({ message: plansRes.error ?? 'Failed to load plans' })
        return
      }
      shared.plans = plansRes.data
    }

    if (shared.plans.length) {
      openMembershipModal('plans')
    }
  }

  const onMembership = async () => {
    // 1. Pending order? Resume it.
    let orderId: string | null = null
    if (browser && window) orderId = localStorage.getItem('order_id') ?? null
    if (!!orderId) {
      await onOrderId(orderId)
      return
    }

    // 2. Otherwise show plans (fetch if not cached).
    if (shared.user.is_plus) {
      await onPlusUser()
    } else {
      await onFreeUser()
    }
  }
</script>

<button class="btn font-mono btn-accent btn-xs" onclick={onMembership}>
  {#if shared.user.is_plus}
    <Gem class="h-3 w-3" />
  {:else}
    <span><i>{i18n('membershipSection.upgrade')}</i></span>
  {/if}
</button>
