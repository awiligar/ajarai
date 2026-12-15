export class AcademyPageState {
  topics = $state([
    {
      id: 0,
      category: 'foundation',
      heading: 'foundation',
      tagline: 'foundationTagline',
      required: true,
      moduleCount: 0
    },
    {
      id: 1,
      category: 'core-skills',
      heading: 'coreSkills',
      tagline: 'coreSkillsTagline',
      required: true,
      moduleCount: 0
    },
    {
      id: 2,
      category: 'technical-path',
      heading: 'technicalPath',
      tagline: 'technicalPathTagline',
      required: false,
      moduleCount: 0
    },
    {
      id: 3,
      category: 'domain-expert-path',
      heading: 'domainExpertPath',
      tagline: 'domainExpertPathTagline',
      required: false,
      moduleCount: 0
    },
    {
      id: 4,
      category: 'interview-prep',
      heading: 'interviewPrep',
      tagline: 'interviewPrepTagline',
      required: false,
      moduleCount: 0
    },
    {
      id: 5,
      category: 'test-yourself',
      heading: 'testYourself',
      tagline: 'testYourselfTagline',
      required: false,
      moduleCount: 0
    }
  ])

  onModuleCount = (articles: App.AcademyArticle[]) => {
    for (let i = 0; i < this.topics.length; i++) {
      const t = this.topics[i]
      for (let j = 0; j < articles.length; j++) {
        const a = articles[j]
        if (t.category === a.category.slug) {
          t.moduleCount += 1
        }
      }
    }
  }
}