import { useEffect } from 'react'

// Stops the page behind a dialog from scrolling, without the layout jumping
// when the scrollbar disappears.
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const { body, documentElement } = document
    const scrollbar = window.innerWidth - documentElement.clientWidth
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = previous.overflow
      body.style.paddingRight = previous.paddingRight
    }
  }, [locked])
}
