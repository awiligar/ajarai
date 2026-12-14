<script lang="ts">
  import './layout.css'
  import favicon from '#lib/assets/favicon.svg'
  import type { LayoutProps } from './$types'
  import Footer from '#lib/components/Footer.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { onMount } from 'svelte'
  import { HomePageState } from './state.svelte'
  import NavBar from '#lib/components/NavBar.svelte'

  let { children }: LayoutProps = $props(),
    pageState = new HomePageState()

  pageState.startViewTransition()

  onMount(() => {
    shared.locale = pageState.getLang()
  })
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<header class="grid justify-center">
  <aside class="shimmer"><span class="badge badge-soft badge-xs">{i18n('projectStatus')}</span></aside>
</header>
<NavBar />
{@render children()}
<Footer />
