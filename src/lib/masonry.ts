import type { Attachment } from 'svelte/attachments'
import type Masonry from 'masonry-layout'

export function masonry(options: Masonry.Options = {}): Attachment<HTMLElement> {
  return (container) => {
    let instance: Masonry | undefined
    let disposed = false

    const init = async () => {
      const { default: MasonryLib } = await import('masonry-layout')
      if (disposed) return
      instance = new MasonryLib(container, options)
    }
    void init()

    const observer = new MutationObserver(() => {
      instance?.reloadItems?.()
      instance?.layout?.()
    })
    observer.observe(container, { childList: true })

    return () => {
      disposed = true
      observer.disconnect()
      instance?.destroy?.()
    }
  }
}
