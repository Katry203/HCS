import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduceMotion = useReducedMotion()
  const scaleX = useSpring(scrollYProgress, reduceMotion ? { stiffness: 1000, damping: 100 } : { stiffness: 100, damping: 30, restDelta: 0.001 })

  return <motion.div className="scroll-progress" style={{ scaleX, transformOrigin: '0% 50%' }} aria-hidden="true" />
}
