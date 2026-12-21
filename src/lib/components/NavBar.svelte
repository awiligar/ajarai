<script lang="ts">
  import { shared } from '#lib/shared.svelte.ts'
  import BrandLogo from './BrandLogo.svelte'
  import FormLogOut from './FormLogOut.svelte'
  import FormMagicLink from './FormMagicLink.svelte'
  import MembershipStatus from './MembershipStatus.svelte'
</script>

<nav class="navbar sticky top-0 z-20 border-b-1 border-base-300 bg-base-200">
  <div class="navbar-start">
    <a class="btn btn-ghost" href="/">
      <BrandLogo class="h-8 w-8" />
      <span class="merriweather hidden text-xl font-thin sm:block">AjarAI</span>
    </a>
  </div>
  <div class="navbar-end">
    <div class="flex items-center gap-2">
      {#if !!shared.user.email}
        <MembershipStatus />
        <button class={['btn btn-circle', { 'opacity-0': shared.pendingAuth }]} popovertarget="popover-1" style="anchor-name:--anchor-1">
          <span>{shared.user.email[0]}</span>
        </button>
        <ul class="menu dropdown dropdown-end w-52 rounded-box bg-base-100 shadow-sm" popover id="popover-1" style="position-anchor:--anchor-1">
          <li><button disabled><span class="text-base-content">{shared.user.email}</span></button></li>
          <li><FormLogOut /></li>
        </ul>
      {:else}
        <FormMagicLink />
      {/if}
    </div>
  </div>
</nav>
