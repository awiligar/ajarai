<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'

  type Props = {
    answer: string
    locale: 'id-ID' | 'en-US'
    block: App.QuizBlock
  }

  let { answer = $bindable(), locale, block }: Props = $props()
</script>

<hr />
<form class="dot-pattern card border-1 border-base-300 bg-base-100">
  <fieldset class="card-body">
    <h4 class="merriweather card-title">{block.question[locale]}</h4>
    <fieldset class="grid justify-stretch gap-2">
      {#each block.options as option (option.id)}
        {const disabled = $derived(!!answer && option.id !== answer)}
        <label class="btn w-full justify-start text-start btn-sm sm:btn-md" for={`${block.id}_${option.id}`}>
          <input class="radio radio-xs" id={`${block.id}_${option.id}`} name={`${block.id}_${option.id}`} type="radio" aria-label={option.id} value={option.id} bind:group={answer} {disabled} />
          <span class="pl-2 uppercase">{`${option.id}. `}</span>
          <span class="line-clamp-1">{option.label[locale]}</span>
        </label>
      {/each}
    </fieldset>
    {#if !!answer && answer === block.correctAnswer}
      <div class="alert alert-success">
        <span>{i18n('quizSection.correct')}</span>
      </div>
    {:else if !!answer && answer !== block.correctAnswer}
      <div class="alert alert-error">
        <span>{i18n('quizSection.incorrect', { answer: block.correctAnswer!.toLocaleUpperCase() })}</span>
      </div>
    {/if}
    <div class={['collapse', { 'collapse-arrow': !!answer }, 'border border-base-300 bg-base-200']}>
      {#if !!answer}
        <input type="radio" name="accordion-1" />
        <div class="merriweather collapse-title font-semibold">{i18n('explanation')}</div>
        <div class="collapse-content text-sm">{block.explanation![locale]}</div>
      {:else}
        <div class="merriweather shimmer collapse-title font-semibold">{i18n('answers.waiting')}</div>
      {/if}
    </div>
  </fieldset>
</form>
