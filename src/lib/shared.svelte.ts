import { createSubscriber } from 'svelte/reactivity'
import { getEntry, format, type Params } from './i18n'
import t9n from './i18n/i18n'
import { generateId } from './utils'

type SharedState = {
  locale: 'id-ID' | 'en-US'
  user: App.User
  membership: App.Membership
  pendingAuth: boolean
  jobs: App.Job[]
  pendingOrderId: string | null,
  pendingOrder: App.Order | null,
  membershipModalMode: 'order' | 'membership' | 'plans'
  plans: App.Plan[]
  platforms: App.Platform[]
  articles: App.Article[]
  academy: App.AcademyArticle[]
}

export const shared = $state<SharedState>({
  locale: 'en-US',
  pendingAuth: true,
  user: { id: '', email: '', is_plus: false },
  membership: { id: '', is_plus: false, source: '', starts_at: '', ends_at: '' },
  pendingOrderId: null,
  pendingOrder: null,
  membershipModalMode: 'membership',
  plans: [],
  jobs: [],
  platforms: [],
  articles: [],
  academy: []
})

/**
 * Reactive "now". Reading `clock.now` inside an effect/template/$derived
 * subscribes to a timer that only runs while something is actually reading it.
 */
class Clock {
  #subscribe = createSubscriber((update) => {
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  })

  get now(): number {
    this.#subscribe()
    return Date.now()
  }
}

export const clock = new Clock()

export const i18n = (path: string, params?: Params): string => {
  const dictionary = t9n[shared.locale as keyof typeof t9n]
  return format(getEntry(path, dictionary), shared.locale, params) ?? path
}

export const toaster = $state({
  toasts: [] as App.Toast[]
})

export const addToast = ({ message = '', duration = 10000 }) => {
  const id = generateId()
  toaster.toasts.push({ id, message, duration, })
  return id
}