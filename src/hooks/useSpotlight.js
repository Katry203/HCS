// Pointer handlers that let a card's CSS draw a soft light where the mouse is.
// Only the hovered card's own custom properties change, so the rest of the page is untouched.
export function useSpotlight() {
  return {
    onPointerMove(event) {
      if (event.pointerType !== 'mouse') return
      const bounds = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
      event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
    },
  }
}
