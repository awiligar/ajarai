import { createSubscriber } from 'svelte/reactivity'
import { getEntry } from './i18n'
import t9n from './i18n/i18n'

type SharedState = {
  locale: 'id-ID' | 'en-US'
  user: App.User
  pending: boolean
  jobs: App.Job[]
  platforms: App.Platform[]
  academy: App.AcademyArticle[]
}
export const shared = $state<SharedState>({
  locale: 'id-ID',
  pending: true,
  user: { id: '', email: '' },
  jobs: [],
  platforms: [],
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

const localized = $derived.by(() => {
  return t9n[shared.locale as keyof typeof i18n]
})

const getI18n = $derived.by(() => {
  return <Path extends string>(path: Path) => getEntry(path, localized)
})

export const i18n = <Path extends string>(path: Path) => {
  return getI18n(path)
}