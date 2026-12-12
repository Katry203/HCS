import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const spring = { stiffness: 220, damping: 18, mass: 0.6 }

// Pulls its child gently toward the pointer, then springs back.
export default function Magnetic({ children, strength = 0.28, className = '' }) {
  const reduceMotion = useReducedMotion()
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)

  const handleMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * strength)
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className={`magnetic ${className}`}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  )
}
