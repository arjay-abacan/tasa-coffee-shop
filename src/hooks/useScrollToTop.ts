import { useEffect } from 'react'

/** Scrolls to the top when a page opens, and again whenever `key` changes. */
export function useScrollToTop(key?: string): void {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [key])
}
