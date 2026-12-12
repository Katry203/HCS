import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const follow = { stiffness: 140, damping: 22, mass: 0.6 }

/*
 * A soft light that trails the mouse. It moves with a GPU transform on its own
 * layer instead of rewriting CSS variables on <html>, which forced the whole
 * page to recalculate styles on every mouse move.
 */
export default function CursorGlow() {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const x = useSpring(useMotionValue(-400), follow)
  const y = useSpring(useMotionValue(-400), follow)

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return undefined
    const handlePointerMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setEnabled(true)
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [reduceMotion, x, y])

  if (!enabled) return null
  return <motion.div className="cursor-glow" style={{ x, y }} aria-hidden="true" />
}
