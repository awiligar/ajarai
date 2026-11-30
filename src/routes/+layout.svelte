<script lang="ts">
  import './layout.css'
  import favicon from '#lib/assets/favicon.svg'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
<footer class="footer footer-center bg-base-300 p-4 text-base-content sm:footer-horizontal">
  <aside>
    <p>© {new Date().getFullYear()} <a href="https://ajarai.my.id">ajarai.my.id</a></p>
  </aside>
</footer>
