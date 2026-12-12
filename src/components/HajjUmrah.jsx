import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SplitText from './motion/SplitText'
import Magnetic from './motion/Magnetic'
import { EASE_OUT, VIEWPORT } from '../lib/motion'
import { whatsappLink, workImage } from '../data/site'

export default function HajjUmrah({ content }) {
  const visualRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="hajj-umrah" className="section-pad hajj-section" aria-labelledby="hajj-title">
      <div className="section-shell hajj-layout">
        {/* The parent watches the viewport: Chrome treats a fully clipped element as off screen. */}
        <motion.div className="hajj-visual" ref={visualRef} initial="hidden" whileInView="show" viewport={VIEWPORT}>
          <motion.div
            className="hajj-image"
            variants={{
              hidden: { clipPath: 'inset(0 100% 0 0)' },
              show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 1.3, ease: EASE_OUT } },
            }}
          >
            <motion.img
              src={workImage('umrah-campaigns-grid.jpg')}
              alt={content.hajjUmrah.imageAlt}
              loading="lazy"
              style={reduceMotion ? undefined : { y: imageY, scale: 1.14 }}
            />
          </motion.div>
          <motion.span
            className="hajj-image-frame"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, scale: 0.94 },
              show: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.6, ease: EASE_OUT } },
            }}
          />
          <Reveal className="hajj-image-label" delay={0.8} variant="up">{content.hajjUmrah.imageLabel}</Reveal>
        </motion.div>
        <div className="hajj-copy">
          <Reveal as="p" className="section-kicker"><span className="kicker-line" />{content.hajjUmrah.kicker}</Reveal>
          <SplitText id="hajj-title" className="section-title" text={content.hajjUmrah.title} />
          <Reveal as="p" className="hajj-description" delay={0.2}>{content.hajjUmrah.description}</Reveal>
          <RevealGroup as="ul" className="hajj-highlights" stagger={0.12} delay={0.25}>
            {content.hajjUmrah.highlights.map((highlight) => (
              <RevealItem as="li" key={highlight}>
                <span className="hajj-check"><Check size={14} aria-hidden="true" /></span>
                <span>{highlight}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal as="p" className="hajj-note" delay={0.3}>{content.hajjUmrah.note}</Reveal>
          <Reveal delay={0.4}>
            <Magnetic>
              <a className="button button-outline" href={whatsappLink(content.hajjUmrah.whatsappMessage)} target="_blank" rel="noreferrer">
                <span>{content.hajjUmrah.cta}</span>
                <span className="button-icon"><ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
