<script lang="ts">
  import FlaskConical from '#lib/components/icons/lucide/FlaskConical.svelte'
  import Flower2 from '#lib/components/icons/lucide/Flower2.svelte'
  import MessagesCircle from '#lib/components/icons/lucide/MessagesCircle.svelte'
  import NotebookPen from '#lib/components/icons/lucide/NotebookPen.svelte'
  import Sprout from '#lib/components/icons/lucide/Sprout.svelte'
  import ToyBrick from '#lib/components/icons/lucide/ToyBrick.svelte'
  import { i18n } from '#lib/shared.svelte.ts'
  import { AcademyPageState } from './state.svelte'

  let pageState = new AcademyPageState()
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
              <Flower2 />
            {:else if topic.heading === 'technicalPath'}
              <ToyBrick />
            {:else if topic.heading === 'domainExpertPath'}
              <FlaskConical />
            {:else if topic.heading === 'interviewPrep'}
              <MessagesCircle />
            {:else if topic.heading === 'testYourself'}
              <NotebookPen />
            {:else}
              <Sprout />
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
            <p class="list-col-wrap text-xs">{i18n(`topics.${topic.tagline}`)}</p>
            <button class="btn btn-xs">
              <span>{i18n('comingSoon')}</span>
            </button>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</secton>
