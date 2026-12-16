export class AcademyArticlePageState {
  selectionMap = $state<Record<string, string>>({})

  buildSelectionMap = (academyArticle: App.AcademyArticle) => {
    for (const b of academyArticle.blocks) {
      if (b.type === 'selection') {
        const selection = { [b.id]: `${b.answer}` }
        this.selectionMap = { ...this.selectionMap, ...selection }
      }
    }
  }
}