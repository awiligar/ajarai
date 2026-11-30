// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
    interface AboutCode {
      id: string
      code: string
    }
    interface Localized {
      en: string
      id: string
    }
    interface LegalSection {
      id: number
      title: Localized
      paragraph: Localized
    }
    interface Payment {
      amount: number
      currency: string
      unit: Localized
    }
    interface Job {
      id: string
      title: Localized
      platform: string
      payment: Payment
      posted: string
      tags: string[]
      url: string
      referalLink: string
      about: Localized
    }
  }
}

export { }
