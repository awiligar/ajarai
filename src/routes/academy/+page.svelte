<script lang="ts">
  import FlaskConical from '#lib/components/icons/lucide/FlaskConical.svelte'
  import Flower2 from '#lib/components/icons/lucide/Flower2.svelte'
  import MessagesCircle from '#lib/components/icons/lucide/MessagesCircle.svelte'
  import NotebookPen from '#lib/components/icons/lucide/NotebookPen.svelte'
  import Sprout from '#lib/components/icons/lucide/Sprout.svelte'
  import ToyBrick from '#lib/components/icons/lucide/ToyBrick.svelte'
  import { onMount } from 'svelte'
  import type { PageData } from './$types'
  import { AcademyPageState } from './state.svelte'
  import { i18n, shared } from '#lib/shared.svelte.ts'

  let pageState = new AcademyPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    academy = $derived(obj.academy as App.AcademyArticle[])

  onMount(() => {
    pageState.onModuleCount(academy)
  })
</script>

<secton class="hero bg-base-200">
  <div class="hero-content w-full max-w-4xl py-20">
    <div class="w-full">
      <header class="my-6">
        <h1 class="merriweather text-xl font-bold">{i18n('academy')}</h1>
      </header>
      <ul class="list">
        {#each pageState.topics as topic (topic.id)}
          <li class="list-row">
            {#if topic.heading === 'coreSkills'}
              <Flower2 class="hidden sm:block" />
            {:else if topic.heading === 'technicalPath'}
              <ToyBrick class="hidden sm:block" />
            {:else if topic.heading === 'domainExpertPath'}
              <FlaskConical class="hidden sm:block" />
            {:else if topic.heading === 'interviewPrep'}
              <MessagesCircle class="hidden sm:block" />
            {:else if topic.heading === 'testYourself'}
              <NotebookPen class="hidden sm:block" />
            {:else}
              <Sprout class="hidden sm:block" />
            {/if}
            <div>
              {#if topic.required}
                <h3 class="merriweather font-bold">
                  {i18n(`topics.${topic.heading}`)}
                  <span class="font-thin text-error">*</span>
                </h3>
              {:else}
                <h3 class="merriweather font-bold">{i18n(`topics.${topic.heading}`)}</h3>
              {/if}
            </div>
            <div class="list-col-wrap text-xs">
              <span>{i18n(`topics.${topic.tagline}`)}</span>
              {#if academy.filter((v) => v.category.slug === topic.category).length}
                <div class="my-3 rounded-box bg-base-100">
                  <ul class="menu w-full">
                    {#each academy.filter((v) => v.category.slug === topic.category) as article (article.id)}
                      {const href = $derived(`/academy/${shared.locale.split('-')[0]}/${article.slug}`)}
                      <li>
                        <a class="w-full" hreflang={shared.locale} {href}>
                          {article.title[shared.locale]}
                        </a>
                      </li>
                    {/each}
                  </ul>
                </div>
              {/if}
            </div>
            {#if topic.moduleCount < 1}
              <div class="grid justify-end whitespace-nowrap">
                <button class="btn btn-xs">
                  <span>{i18n('comingSoon')}</span>
                </button>
              </div>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  </div>
</secton>
