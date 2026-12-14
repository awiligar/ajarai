import { onNavigate } from '$app/navigation'
import i18n from "#lib/i18n/i18n.ts"

export class HomePageState {
  getLang = (): 'id-ID' | 'en-US' => {
    const lang = localStorage.getItem('lang')
    const supportedLang = Object.keys(i18n)
    return supportedLang.includes(lang!) ? lang as 'id-ID' | 'en-US' : 'id-ID'
  }

  startViewTransition = async () => {
    onNavigate((navigation) => {
      if (!document.startViewTransition) return

      return new Promise((resolve) => {
        document.startViewTransition(async () => {
          resolve()
          await navigation.complete
        })
      })
    })
  }
}