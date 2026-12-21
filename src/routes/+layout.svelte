<script lang="ts">
  import './layout.css'

  import { onMount } from 'svelte'

  import favicon from '#lib/assets/favicon.svg'
  import Footer from '#lib/components/Footer.svelte'
  import NavBar from '#lib/components/NavBar.svelte'
  import MembershipModal from '#lib/components/MembershipModal.svelte'
  import Toasts from '#lib/components/Toasts.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'

  import { HomePageState } from './state.svelte'

  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props(),
    pageState = new HomePageState()

  pageState.startViewTransition()

  onMount(() => {
    shared.locale = pageState.getLang()
    pageState.onAuth()
  })
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<MembershipModal />
<Toasts />
<header class="grid justify-center">
  <aside class="shimmer"><span class="badge badge-soft badge-xs">{i18n('projectStatus')}</span></aside>
</header>
<NavBar />
{@render children()}
<Footer />
