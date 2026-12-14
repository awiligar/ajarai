import i18n from "#lib/i18n/i18n.ts"

export class HomePageState {
  getLang = (): 'id-ID' | 'en-US' => {
    const lang = localStorage.getItem('lang')
    const supportedLang = Object.keys(i18n)
    return supportedLang.includes(lang!) ? lang as 'id-ID' | 'en-US' : 'id-ID'
  }
}