<script lang="ts">
  import { addToast, i18n, shared } from '#lib/shared.svelte.ts'
  import { formatPrice, setModal, snakeToCamel } from '../utils'

  const onGetPlan = () => {
    setModal('plans_modal', 'close')
    addToast({ message: i18n('projectStatus') })
  }
</script>

<dialog id="plans_modal" class="modal modal-bottom sm:modal-middle">
  {#if !!shared.plans}
    <div class="prose-xs modal-box prose">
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
              <p class="text-xl font-semibold opacity-80">{formatPrice(plan.price_idr)}</p>
              {#if plan.code === 'plus_monthly'}
                <ul class="text-xs">
                  <li>{i18n('plansSection.plusMonthlyDescription')}</li>
                </ul>
              {:else}
                <ul class="text-xs">
                  <li>{i18n('plansSection.plusYearlyDescription')}</li>
                </ul>
              {/if}
              <div class="card-actions justify-end">
                <button type="button" class="btn btn-sm" onclick={onGetPlan}>
                  <span>{i18n('plansSection.get')}</span>
                </button>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/if}
  <form method="dialog" class="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
