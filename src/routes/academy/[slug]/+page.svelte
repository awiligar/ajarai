<script lang="ts">
  import Sanitized from '#lib/components/Sanitized.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'
  import { compile } from 'mdsvex'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    articles = $derived(obj.articles as App.AcademyArticle[])
</script>

<header class="flex justify-center px-4 pt-10">
  <div class="breadcrumbs text-xs">
    <ul>
      <li><a href="/">{i18n('home.title')}</a></li>
      <li><a href="/platforms">{i18n('academy')}</a></li>
      <li>{articles[0].title[shared.locale]}</li>
    </ul>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content pt-10 pb-20">
      <article class="prose">
        <h1 class="merriweather">{articles[0].title[shared.locale]}</h1>
        {#each articles[0].blocks as block (block.id)}
          {#if block.type === 'markdown'}
            <Sanitized html={compile((block as App.MarkdownBlock).text[shared.locale]).code} />
          {:else if block.type === 'paragraph'}
            <p>{(block as App.ParagraphBlock).text[shared.locale]}</p>
          {:else if block.type === 'heading'}
            <h2>{(block as App.HeadingBlock).text[shared.locale]}</h2>
          {:else}
            <code class="jetbrains-mono">{block.type}</code>
          {/if}
        {/each}
      </article>
    </div>
  </section>
</main>
