import { motion } from 'framer-motion'
import { VIEWPORT, revealVariants, staggerContainer } from '../lib/motion'

// Fades and lifts its content the first time it scrolls into view.
export default function Reveal({ children, className = '', delay = 0, variant = 'up', as = 'div', ...props }) {
  const Component = motion[as]
  const variants = revealVariants(variant)

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ ...variants, show: { ...variants.show, transition: { ...variants.show.transition, delay } } }}
      {...props}
    >
      {children}
    </Component>
  )
}

// A group whose children (RevealItem) enter one after another.
export function RevealGroup({ children, className = '', stagger = 0.09, delay = 0, as = 'div', amount = 0.15, ...props }) {
  const Component = motion[as]

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={staggerContainer(stagger, delay)}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ children, className = '', variant = 'up', as = 'div', ...props }) {
  const Component = motion[as]

  return (
    <Component className={className} variants={revealVariants(variant)} {...props}>
      {children}
    </Component>
  )
}
