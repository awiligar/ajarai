import { fetchAiVibeCheck, fetchResolveAiVibeCheck } from "#fetchers"

export class AcademyArticlePageState {
  selectionMap = $state<Record<string, string>>({})
  aiVibeChecksMap = $state<Record<string, App.ResolvedAiVibeCheck>>({})
  flashcardsMap = $state<Record<string, App.Flashcard[]>>({})
  answersMap = $state<Record<string, string>>({})
  rangeMap = $state<Record<string, number>>({})

  buildSelectionMap = (academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'selection') {
        const selection = { [b.id]: `${b.answer}` }
        this.selectionMap = { ...this.selectionMap, ...selection }
      }
    }
  }

  buildAiVibeChecksMap = async (locale: 'id-ID' | 'en-US', academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'ai_vibe_check') {
        let data: App.ResolvedAiVibeCheck | null = null
        if (!!b.check_id) {
          const res = await fetchAiVibeCheck({ locale, id: b.check_id })
          data = res.data!
        } else {
          const res = await fetchResolveAiVibeCheck({ locale, selection: b.selection })
          data = res.data!
        }
        const aiVibeCheck: Record<string, App.ResolvedAiVibeCheck> = { [b.id]: data }
        this.aiVibeChecksMap = { ...this.aiVibeChecksMap, ...aiVibeCheck }
      }
    }
  }

  buildFlashcardsMap = (academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'flashcards') {
        const flashcards: Record<string, App.Flashcard[]> = { [b.id]: (b as App.FlashcardsBlock).cards }
        this.flashcardsMap = { ...this.flashcardsMap, ...flashcards }
      }
    }
  }

  buildAnswersMap = (academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'quiz') {
        const answer = { [b.id]: '' }
        this.answersMap = { ...this.answersMap, ...answer }
      }
    }
  }

  buildRangeMap = (academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'range') {
        const range = { [b.id]: 0 }
        this.rangeMap = { ...this.rangeMap, ...range }
      }
    }
  }
}