import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import AnimatedBackground from './AnimatedBackground'
import SplitText from './motion/SplitText'
import Magnetic from './motion/Magnetic'
import { EASE_OUT } from '../lib/motion'

const RADIUS = 46
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// The number counts up while a ring fills to the same share of a full circle.
function OfferCounter({ percent, label }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.55 })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (value) => Math.round(value))
  const dashOffset = useTransform(count, (value) => CIRCUMFERENCE * (1 - value / 100))
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(count, percent, { duration: reduceMotion ? 0 : 2, ease: EASE_OUT, delay: 0.2 })
    return () => controls.stop()
  }, [count, isInView, percent, reduceMotion])

  return (
    <div className="offer-counter" ref={ref}>
      <svg className="offer-ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="offer-ring-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8b4fe" />
            <stop offset="100%" stopColor="#c14dff" />
          </linearGradient>
        </defs>
        <circle className="offer-ring-track" cx="50" cy="50" r={RADIUS} />
        <motion.circle
          className="offer-ring-progress"
          cx="50"
          cy="50"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>
      <span className="offer-ring-dashes" aria-hidden="true" />
      <span className="offer-number" dir="ltr" aria-label={`${percent}% ${label}`}>
        <motion.span aria-hidden="true">{rounded}</motion.span>
        <span className="offer-percent" aria-hidden="true">%</span>
        <span className="offer-off" aria-hidden="true">{label}</span>
      </span>
    </div>
  )
}

export default function Offer({ content }) {
  return (
    <section className="offer-section">
      <div className="section-shell">
        <Reveal className="offer-banner" variant="scale">
          <AnimatedBackground intensity="soft" />
          <div className="offer-copy">
            <p className="offer-kicker"><span className="offer-pulse" />{content.offer.eyebrow}</p>
            <SplitText text={content.offer.title} />
            <Reveal as="p" delay={0.3}>{content.offer.copy}</Reveal>
            <Reveal delay={0.4}>
              <Magnetic>
                <a href="#packages" className="button button-primary">
                  <span>{content.offer.cta}</span>
                  <span className="button-icon"><ArrowUpRight size={17} aria-hidden="true" /></span>
                </a>
              </Magnetic>
            </Reveal>
          </div>
          <div className="offer-counter-wrap">
            <OfferCounter percent={content.offer.percent} label={content.offer.label} />
            <span className="offer-spark offer-spark-a" aria-hidden="true">✳</span>
            <span className="offer-spark offer-spark-b" aria-hidden="true">✳</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
