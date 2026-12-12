import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SplitText from './motion/SplitText'
import { EASE_OUT, VIEWPORT } from '../lib/motion'
import { workImage } from '../data/site'

export default function About({ content }) {
  const visualRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-30, 60])

  return (
    <section id="about" className="section-pad about-section">
      <div className="section-shell about-layout">
        {/* The parent watches the viewport: Chrome treats a fully clipped element as off screen. */}
        <motion.div className="about-visual" ref={visualRef} initial="hidden" whileInView="show" viewport={VIEWPORT}>
          <motion.div
            className="about-image"
            variants={{
              hidden: { clipPath: 'inset(0 0 100% 0)' },
              show: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.3, ease: EASE_OUT } },
            }}
          >
            <motion.img
              src={workImage(content.about.image)}
              alt={content.about.imageAlt}
              loading="lazy"
              style={reduceMotion ? undefined : { y: imageY }}
            />
          </motion.div>
          <motion.span
            className="about-frame"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, x: -20, y: -20 },
              show: { opacity: 1, x: 0, y: 0, transition: { duration: 1, delay: 0.5, ease: EASE_OUT } },
            }}
          />
          <Reveal className="about-image-label" delay={0.6} variant="fade">
            <span>H / 01</span><span>{content.about.imageLabel}</span>
          </Reveal>
          <motion.div className="about-stamp" aria-hidden="true" style={reduceMotion ? undefined : { rotate: stampRotate }}>
            <span>{content.about.stamp[0]}<br />{content.about.stamp[1]}</span>
            <i>✳</i>
            <span>{content.about.stamp[2]}</span>
          </motion.div>
        </motion.div>
        <div className="about-copy">
          <Reveal as="p" className="section-kicker"><span className="kicker-line" />{content.about.kicker}</Reveal>
          <SplitText className="section-title" text={content.about.title} />
          <RevealGroup className="about-paragraphs" stagger={0.12} delay={0.2}>
            {content.about.paragraphs.map((paragraph) => <RevealItem as="p" key={paragraph}>{paragraph}</RevealItem>)}
          </RevealGroup>
          <Reveal className="about-signoff" delay={0.4}>
            <span>{content.about.note}</span><ArrowUpRight size={18} aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
