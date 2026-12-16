import type { Attachment } from 'svelte/attachments'
import Typed, { type TypedOptions } from 'typed.js'

export const typedInView = (options: TypedOptions): Attachment => {
  return (node) => {
    let instance: Typed | undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        instance = new Typed(node, options)
        observer.disconnect()
      },
      { threshold: 0.5 }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      instance?.destroy()
    }
  }
}