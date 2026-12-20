import { onNavigate } from '$app/navigation'
import i18n from "#lib/i18n/i18n.ts"
import type { Attachment } from 'svelte/attachments'
import type Masonry from 'masonry-layout'
import { shared } from '#lib/shared.svelte.ts'
import { fetchMe } from '#lib/fetchers/index.ts'

export class HomePageState {
  heroContentWidth = $state(0)
  colWidth = $derived(this.heroContentWidth * 0.5)
  options: Masonry.Options = $derived({ itemSelector: 'li', columnWidth: this.colWidth, gutter: 0, fitWidth: false, resize: true })

  trackheroContentWidth: Attachment<HTMLElement> = (node) => {
    const observer = new ResizeObserver(([entry]) => {
      this.heroContentWidth = entry.contentRect.width
    })
    observer.observe(node)
    return () => observer.disconnect()
  }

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

  onAuth = async () => {
    if (!shared.user.email) {
      const res = await fetchMe()
      if (!!res.data) shared.user = res.data
      shared.pendingAuth = false
    }
  }
}