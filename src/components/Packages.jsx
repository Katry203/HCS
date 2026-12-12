import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SplitText from './motion/SplitText'
import { EASE_OUT, staggerContainer } from '../lib/motion'
import { whatsappLink } from '../data/site'

const tiltSpring = { stiffness: 200, damping: 20 }
const TILT_DEGREES = 7

const featureItem = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT } },
}

function AnimatedPrice({ price }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })
  const prefix = price.match(/^\D*/)[0]
  const target = Number(price.replace(/[^\d.]/g, ''))
  const amount = useMotionValue(0)
  const display = useTransform(amount, (value) => `${prefix}${Math.round(value)}`)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(amount, target, { duration: reduceMotion ? 0 : 1.4, ease: EASE_OUT })
    return () => controls.stop()
  }, [amount, isInView, target, reduceMotion])

  return <motion.span ref={ref} aria-label={price} dir="ltr">{display}</motion.span>
}

function PackageCard({ plan, index, content }) {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, tiltSpring)
  const rotateY = useSpring(0, tiltSpring)
  const isFeatured = Boolean(plan.featured)
  const isPopular = Boolean(plan.popular)
  const href = whatsappLink(content.packages.whatsappMessage.replace('{name}', plan.name))

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    rotateX.set((0.5 - y) * TILT_DEGREES)
    rotateY.set((x - 0.5) * TILT_DEGREES)
    event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <RevealItem className="package-reveal">
      <motion.article
        className={`package-card spotlight ${isFeatured ? 'package-featured' : ''} ${isPopular ? 'package-popular' : ''}`}
        style={{ rotateX, rotateY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
      >
        {isPopular && <span className="popular-badge"><Sparkles size={12} aria-hidden="true" />{content.packages.mostPopular}</span>}
        <div className="package-topline"><span>{String(index + 1).padStart(2, '0')}</span><span className="package-spark" aria-hidden="true">✳</span></div>
        <h3>{plan.name}</h3>
        <p className="package-description">{plan.description}</p>
        <div className="package-price"><AnimatedPrice price={plan.price} /><small>{content.packages.perMonth}</small></div>
        <span className="discount-badge">{content.packages.discount}</span>
        <p className="first-month">{content.packages.firstMonth} <strong dir="ltr">{plan.firstPrice}</strong></p>
        <div className="package-divider" />
        <motion.ul className="feature-list" variants={staggerContainer(0.06, 0.3)}>
          {plan.features.map((feature) => (
            <motion.li key={feature} variants={featureItem}><Check size={14} aria-hidden="true" /><span>{feature}</span></motion.li>
          ))}
        </motion.ul>
        <a className={`package-button ${isFeatured ? 'package-button-featured' : ''}`} href={href} target="_blank" rel="noreferrer">
          <span>{content.packages.choose}</span><ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </motion.article>
    </RevealItem>
  )
}

export default function Packages({ content }) {
  return (
    <section id="packages" className="section-pad packages-section">
      <div className="section-shell">
        <div className="packages-heading">
          <Reveal as="p" className="section-kicker"><span className="kicker-line" />{content.packages.kicker}</Reveal>
          <SplitText className="section-title" text={content.packages.title} />
          <Reveal as="p" className="section-intro" delay={0.25}>{content.packages.description}</Reveal>
        </div>
        <RevealGroup className="packages-grid" stagger={0.12} amount={0.1}>
          {content.packages.plans.map((plan, index) => (
            <PackageCard key={plan.name} plan={plan} index={index} content={content} />
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
