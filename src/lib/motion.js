// Shared motion language for the whole site: one easing curve, one rhythm.
export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN_OUT = [0.65, 0, 0.35, 1]

export const VIEWPORT = { once: true, amount: 0.2 }

const offsets = {
  up: { y: 36 },
  down: { y: -36 },
  fade: {},
  scale: { scale: 0.92 },
  blur: { y: 18, filter: 'blur(10px)' },
}

export function revealVariants(variant = 'up', duration = 0.8) {
  const from = offsets[variant] ?? offsets.up
  const to = Object.fromEntries(Object.keys(from).map((key) => [key, key === 'scale' ? 1 : key === 'filter' ? 'blur(0px)' : 0]))
  return {
    hidden: { opacity: 0, ...from },
    show: { opacity: 1, ...to, transition: { duration, ease: EASE_OUT } },
  }
}

export const staggerContainer = (stagger = 0.09, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})
