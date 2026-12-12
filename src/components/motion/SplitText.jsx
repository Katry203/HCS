import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT, VIEWPORT } from '../../lib/motion'

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

const word = {
  hidden: { y: '110%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE_OUT } },
}

/*
 * Splits a heading into words that slide up from behind a mask.
 * Words (not letters) are split so Arabic glyphs keep their joined shapes.
 * Screen readers get the full sentence once through aria-label.
 */
export default function SplitText({ text, as = 'h2', className = '', delay = 0, stagger = 0.07, trigger = 'view', id }) {
  const Component = motion[as]
  const words = String(text).split(' ')
  const triggerProps = trigger === 'mount'
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: VIEWPORT }

  return (
    <Component
      id={id}
      className={`split-text ${className}`}
      aria-label={text}
      initial="hidden"
      variants={container(stagger, delay)}
      {...triggerProps}
    >
      {words.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          <span className="split-word" aria-hidden="true">
            <motion.span className="split-word-inner" variants={word}>{item}</motion.span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Component>
  )
}
