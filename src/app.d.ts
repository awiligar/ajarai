// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
    interface ApiSuccess<T> {
      message?: string
      error?: undefined
      data?: T
    }
    interface ApiError {
      message?: string
      error: string
      data?: undefined
    }
    interface Session {
      expires_at: string
      session_token: string
      token_type: string
    }
    interface Checkout {
      order_id: string
      status: string
      amount_idr: number
      expires_at: string
      snap_token: string
      redirect_url: string
    }
    interface Order {
      order_id: string
      status: string
      amount_idr: number
      plan: {
        code: string
        name: I18n
      }
      created_at: string
      paid_at?: string
      expires_at: string
    }
    interface Membership {
      is_plus: boolean
      id?: string
      source?: string // 'purchase' | 'admin' | 'promo'
      starts_at?: string
      ends_at?: string | null
    }
    interface Toast {
      id: string
      message: string
      duration: number
    }
    interface User {
      id: string
      email: string
      is_plus: boolean
    }
    interface I18n {
      'en-US': string
      'id-ID': string
    }
    interface Plan {
      id: string
      code: string
      name: I18n
      price_idr: number
      duration_days: number
      created_at: string
    }
    interface Size {
      width: number
      height: number
    }
    interface LegalSection {
      id: number
      title: I18n
      paragraph: I18n
    }
    interface Article {
      id: string
      kind: string
      slug: string
      title: I18n
      summary: I18n
      description: I18n
      cover_url: string
      youtube_id: string | null
      body_md: I18n
      excerpt: I18n
      platform_id: string | null
      category: Category
      status: string
      is_featured: boolean
      sort_order: number
      published_at: string | null
      author_id: string
      access: string
      created_at: string
      updated_at: string
      content_truncated: boolean
    }
    interface Job {
      id: string
      platform_id: string
      slug: string
      title: I18n
      about: I18n
      requirements: I18n[]
      tags: {
        slug: string
        name: I18n
      }[]
      work_type: string
      pay_min: number
      pay_max: number
      pay_currency: string
      pay_unit: string
      apply_url: string
      status: string
      expires_at: string
      created_at: string
      updated_at: string
    }
    interface Platform {
      id: string
      slug: string
      name: string
      alternate_name: string | null
      parent_company: string
      business_model: string
      logo_url: string
      website_url: string
      referral_url: string
      tagline: I18n
      overview: I18n
      rating: {
        source: string
        score: number
        review_count: number
        url: string
        as_of: string
      }
      typical_pay: {
        amount: number
        currency: string
        unit: string
        sample_size: number
        as_of: string
      }
      work_types: string[]
      status: string
      is_featured: boolean
      sort_order: number
      created_at: string
      updated_at: string
    }
    interface Category {
      slug: string
      name: I18n
    }
    interface BaseBlock {
      id: string
      type: string
      preview?: boolean
      showAfterAnswered?: boolean
      [extra: string]: unknown
    }
    interface ParagraphBlock extends BaseBlock {
      type: "paragraph"
      text: I18n
    }
    interface MarkdownBlock extends BaseBlock {
      type: "markdown"
      text: I18n
    }
    interface HeadingBlock extends BaseBlock {
      type: "heading"
      level?: 1 | 2 | 3 | 4 | 5 | 6
      text: I18n
    }
    interface CalloutBlock extends BaseBlock {
      type: "callout"
      variant?: "tip" | "info" | "warning" | (string & {})
      text: I18n
    }
    interface QuizBlock extends BaseBlock {
      type: "quiz"
      question: I18n
      options: { id: string; label: I18n }[]
      correctAnswer?: string
      explanation?: I18n
    }
    interface FlashcardsBlock extends BaseBlock {
      type: "flashcards"
      cards: { id: string; front: I18n; back: I18n; flipped?: boolean }[]
    }
    interface SelectionBlock extends BaseBlock {
      type: "selection"
      correct_answer?: "a" | "b"
      label_a?: I18n
      label_b?: I18n
      text_a?: I18n
      text_b?: I18n
      blocks?: Block[]
      answer: string
    }
    interface AiVibeCheckBlock extends BaseBlock {
      type: "ai_vibe_check"
      selection?: string
      check_id: ?string
    }
    interface RangeBlock extends BaseBlock {
      type: "range"
      variant: string
      correct_score?: number
      prompt: I18n
      response: I18n
      explanation?: I18n
    }
    interface UnknownBlock extends BaseBlock {
      type: string
    }
    type KnownBlock = | ParagraphBlock | MarkdownBlock | HeadingBlock | CalloutBlock | QuizBlock | FlashcardsBlock | SelectionBlock | AiVibeCheckBlock | RangeBlock
    type Block = KnownBlock | UnknownBlock
    interface AcademyArticle {
      schema_version: string
      type: "academy_article"
      id: string
      slug: string
      title: I18n
      excerpt?: I18n
      description?: I18n
      summary?: I18n
      tags?: string[]
      blocks: Block[]
      category: Category
      cover_url: string | null
      created_at: string
      updated_at: string
      published_at: string | null
      content_truncated: boolean
      access: string
      author_id: string
      sort_order: number
      is_featured: boolean
      status: string
      platform_id: string | null
      allow_interaction: boolean
      show_progress: boolean
      difficulty: string
      estimated_minutes: number
      youtube_id: string | null
      kind: string
      [extra: string]: unknown
    }
    interface AiVibeCheck {
      id: string
      slug: string
      title: I18n
      prompt: I18n
      response_a: I18n
      response_b: I18n
      model_a: string
      model_b: string
      pseudonym_a: string
      pseudonym_b: string
      image_url: string | null
      status: string
      published_at: string | null
      created_at: string
      updated_at: string
    }
    interface Results {
      total_votes: number
      choices: {
        a_much_more_human: number
        a_more_human: number
        a_slightly_more_human: number
        no_difference: number
        b_slightly_more_human: number
        b_more_human: number
        b_much_more_human: number
      }
      flags: {
        a: {
          does_not_sound_human: number
          sounds_like_a_template: number
          too_perfect: number
          vague_or_generic: number
        }
        b: {
          does_not_sound_human: number
          sounds_like_a_template: number
          too_perfect: number
          vague_or_generic: number
        }
      }
    }
    interface ResolvedAiVibeCheck extends Omit<AiVibeCheck, 'title' | 'prompt' | 'response_a' | 'response_b'> {
      locale: string
      title: string
      prompt: string
      response_a: string
      response_b: string
      results: Results
    }
    interface Vote {
      id: string
      locale: string
      choice: string
      flags_a: string[]
      flags_b: string[]
    }
    interface Flashcard {
      id: string
      front: I18n
      back: I18n
      flipped?: boolean
    }
  }
}

export {}
