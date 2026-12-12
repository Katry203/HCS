import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import Reveal from './Reveal'
import SplitText from './motion/SplitText'
import { EASE_OUT, staggerContainer } from '../lib/motion'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { workImage } from '../data/site'

const panel = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT, when: 'beforeChildren' } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25, ease: EASE_OUT } },
}

const card = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: EASE_OUT } },
}

const slide = {
  enter: (direction) => ({ opacity: 0, x: direction * 80, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
  exit: (direction) => ({ opacity: 0, x: direction * -80, scale: 0.97, transition: { duration: 0.3, ease: EASE_OUT } }),
}

const SWIPE_DISTANCE = 70

function Lightbox({ state, content, onClose, onStep }) {
  const dialogRef = useRef(null)
  const rtl = document.documentElement.dir === 'rtl'
  const dirSign = rtl ? -1 : 1
  const project = state.list[state.index]
  const total = state.list.length

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onStep(rtl ? -1 : 1)
      if (event.key === 'ArrowLeft') onStep(rtl ? 1 : -1)
      // Keep keyboard focus inside the dialog while it is open.
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll('button')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, onStep, rtl])

  const handleDragEnd = (_, info) => {
    if (info.offset.x * dirSign < -SWIPE_DISTANCE) onStep(1)
    else if (info.offset.x * dirSign > SWIPE_DISTANCE) onStep(-1)
  }

  return (
    <motion.div
      className="lightbox-backdrop"
      role="presentation"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
    >
      <motion.div
        ref={dialogRef}
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 26 } }}
        exit={{ opacity: 0, y: 30, scale: 0.96, transition: { duration: 0.25 } }}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="lightbox-close" type="button" autoFocus onClick={onClose} aria-label={content.work.close}><X size={20} /></button>
        <div className="lightbox-stage">
          <AnimatePresence initial={false} custom={state.direction * dirSign} mode="popLayout">
            <motion.img
              key={project.image}
              src={workImage(project.image)}
              alt={`${project.title} — ${project.type}`}
              custom={state.direction * dirSign}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={handleDragEnd}
              draggable={false}
            />
          </AnimatePresence>
        </div>
        <div className="lightbox-caption">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.image}
              className="lightbox-caption-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <span>{project.type}</span>
              <h3>{project.title}</h3>
            </motion.div>
          </AnimatePresence>
          {total > 1 && (
            <div className="lightbox-nav">
              <span className="lightbox-count" dir="ltr">{String(state.index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <button type="button" onClick={() => onStep(-1)} aria-label={content.work.previous}>
                {rtl ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
              </button>
              <button type="button" onClick={() => onStep(1)} aria-label={content.work.next}>
                {rtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio({ content }) {
  const [activeTab, setActiveTab] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const triggerRef = useRef(null)
  const tabRefs = useRef([])
  const { work } = content

  useLockBodyScroll(Boolean(lightbox))

  const openProject = (list, index, trigger) => {
    triggerRef.current = trigger
    setLightbox({ list, index, direction: 0 })
  }

  const closeProject = useCallback(() => setLightbox(null), [])
  const stepProject = useCallback((delta) => {
    setLightbox((current) => current && ({
      ...current,
      index: (current.index + delta + current.list.length) % current.list.length,
      direction: delta,
    }))
  }, [])

  const handleTabKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    const rtl = document.documentElement.dir === 'rtl'
    const delta = keys[event.key] * (rtl ? -1 : 1)
    const next = (activeTab + delta + work.tabs.length) % work.tabs.length
    setActiveTab(next)
    tabRefs.current[next]?.focus()
  }

  const renderCard = (project, list, index, className, showIndex = true) => (
    <motion.button
      variants={card}
      className={`project-card ${className}`}
      key={project.image}
      type="button"
      onClick={(event) => openProject(list, index, event.currentTarget)}
      aria-label={`${work.view}: ${project.title}`}
    >
      <span className="project-media">
        <img src={workImage(project.image)} alt="" loading="lazy" />
      </span>
      <span className="project-overlay">
        <span className="project-meta">
          <span>{project.type}</span>
          <span className="project-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
        </span>
        <span className="project-title">{project.title}</span>
      </span>
      {showIndex && <span className="project-index">{String(index + 1).padStart(2, '0')}</span>}
    </motion.button>
  )

  const renderPanel = () => {
    if (activeTab === 1) {
      const { oneqlick } = work
      return (
        <>
          <motion.article className="oneqlick-project" variants={card}>
            <div className="oneqlick-art">
              <img src={workImage(oneqlick.coverImage)} alt={oneqlick.coverAlt} loading="lazy" />
              <span className="oneqlick-tag">{oneqlick.tagline}</span>
            </div>
            <div className="oneqlick-copy">
              <p className="project-type">{oneqlick.type}</p>
              <h3>{oneqlick.title}</h3>
              <p className="brief-label">{oneqlick.briefLabel}</p>
              <p className="oneqlick-brief">{oneqlick.brief}</p>
              <p className="brief-label deliverables-label">{oneqlick.deliverablesLabel}</p>
              <ul>
                {oneqlick.deliverables.map((item) => <li key={item}><span aria-hidden="true">✳</span>{item}</li>)}
              </ul>
              <span className="project-number">{oneqlick.projectNumber}</span>
            </div>
          </motion.article>
          <motion.div className="oneqlick-gallery" variants={staggerContainer(0.08)}>
            {oneqlick.gallery.map((project, index) => renderCard(project, oneqlick.gallery, index, 'gallery-card', false))}
          </motion.div>
        </>
      )
    }

    const list = activeTab === 0 ? work.projects : work.bannerProjects
    return (
      <motion.div className={activeTab === 0 ? 'masonry-grid' : 'banner-grid'} variants={staggerContainer(0.09)}>
        {list.map((project, index) => renderCard(project, list, index, activeTab === 0 ? 'work-natural' : 'banner-card', activeTab === 0))}
      </motion.div>
    )
  }

  return (
    <section id="work" className="section-pad portfolio-section">
      <div className="section-shell">
        <div className="portfolio-heading">
          <div>
            <Reveal as="p" className="section-kicker"><span className="kicker-line" />{work.kicker}</Reveal>
            <SplitText className="section-title" text={work.title} />
            <Reveal as="p" className="section-intro" delay={0.25}>{work.description}</Reveal>
          </div>
          <Reveal className="portfolio-ornament" variant="scale" delay={0.3} aria-hidden="true">H<span>✳</span>G</Reveal>
        </div>
        <Reveal className="portfolio-tabs" role="tablist" aria-label={work.title} delay={0.1}>
          {work.tabs.map((tab, index) => (
            <button
              key={tab}
              ref={(element) => { tabRefs.current[index] = element }}
              id={`portfolio-tab-${index}`}
              className={`portfolio-tab ${activeTab === index ? 'is-active' : ''}`}
              type="button"
              role="tab"
              tabIndex={activeTab === index ? 0 : -1}
              aria-selected={activeTab === index}
              aria-controls="portfolio-panel"
              onClick={() => setActiveTab(index)}
              onKeyDown={handleTabKeyDown}
            >
              {tab}
              {activeTab === index && <motion.span className="tab-indicator" layoutId="tab-indicator" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            </button>
          ))}
        </Reveal>
        <div id="portfolio-panel" role="tabpanel" aria-labelledby={`portfolio-tab-${activeTab}`} className="portfolio-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={panel}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.05 }}
              exit="exit"
            >
              {renderPanel()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence onExitComplete={() => triggerRef.current?.focus({ preventScroll: true })}>
        {lightbox && (
          <Lightbox key="project-lightbox" state={lightbox} content={content} onClose={closeProject} onStep={stepProject} />
        )}
      </AnimatePresence>
    </section>
  )
}
