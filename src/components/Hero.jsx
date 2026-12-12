import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import AnimatedBackground from './AnimatedBackground'
import SplitText from './motion/SplitText'
import Magnetic from './motion/Magnetic'
import RotatingBadge from './motion/RotatingBadge'
import { EASE_OUT } from '../lib/motion'
import { whatsappLink, workImage } from '../data/site'

const WORDMARK = 'HAGAR'
const tiltSpring = { stiffness: 120, damping: 20, mass: 0.8 }

const fadeUp = (delay, distance = 22) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE_OUT },
})

export default function Hero({ content }) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const whatsappHref = whatsappLink(content.hero.whatsappMessage)

  // Scroll: the copy drifts up and fades while the portrait image moves slower than the page.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60])

  // Pointer: the portrait tilts a little toward the cursor.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), tiltSpring)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), tiltSpring)

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    pointerX.set(event.clientX / window.innerWidth - 0.5)
    pointerY.set(event.clientY / window.innerHeight - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="top" className="hero-section" ref={sectionRef} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <AnimatedBackground />
      <div className="hero-inner section-shell">
        <motion.div className="hero-copy" style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}>
          <motion.div className="hero-kicker" {...fadeUp(0.1, 14)}>
            <motion.span
              className="kicker-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
            />
            {content.hero.eyebrow}
          </motion.div>

          <h1 aria-label={`${WORDMARK} Creative Studio`}>
            <span className="hero-wordmark" aria-hidden="true">
              {WORDMARK.split('').map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="hero-letter"
                  initial={{ y: '110%', rotate: 8, opacity: 0 }}
                  animate={{ y: '0%', rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.25 + index * 0.07, ease: EASE_OUT }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <motion.span
              className="hero-studio"
              aria-hidden="true"
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.65, ease: EASE_OUT }}
            >
              CREATIVE STUDIO
            </motion.span>
          </h1>

          <SplitText as="p" className="hero-headline" text={content.hero.title} trigger="mount" delay={0.85} stagger={0.06} />

          <motion.p className="hero-description" {...fadeUp(1.1)}>
            {content.hero.copy}
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(1.25, 16)}>
            <Magnetic>
              <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer">
                <span>{content.hero.cta}</span>
                <span className="button-icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.a className="hero-scroll" href="#about" {...fadeUp(1.5, 10)}>
            <span className="hero-scroll-icon"><ArrowDown size={14} aria-hidden="true" /></span>
            {content.hero.scroll}
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-portrait-wrap"
          style={reduceMotion ? undefined : { y: portraitY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div className="hero-portrait-tilt" style={reduceMotion ? undefined : { rotateX, rotateY }}>
            <div className="portrait-float">
              <motion.div
                className="portrait-frame"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.4, delay: 0.35, ease: EASE_OUT }}
              >
                <motion.img
                  src={workImage(content.hero.portraitImage)}
                  alt={content.hero.portraitAlt}
                  fetchpriority="high"
                  style={reduceMotion ? undefined : { y: imageY }}
                  initial={{ scale: 1.4 }}
                  animate={{ scale: 1.2 }}
                  transition={{ duration: 1.8, delay: 0.35, ease: EASE_OUT }}
                />
              </motion.div>
              <span className="portrait-outline" aria-hidden="true" />
            </div>

            <motion.div
              className="portrait-caption"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 1.2, ease: EASE_OUT }}
            >
              <span className="caption-star" aria-hidden="true">✳</span>
              <span>{content.hero.portraitCaption[0]}<br />{content.hero.portraitCaption[1]}</span>
            </motion.div>

            <motion.div
              className="hero-badge-wrap"
              initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.1, delay: 1.4, ease: EASE_OUT }}
            >
              <RotatingBadge text={content.hero.badge} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        className="hero-bottom-rule"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.6, delay: 0.9, ease: EASE_OUT }}
      />
    </section>
  )
}
