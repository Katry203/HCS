import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { LOGO_SRC } from '../data/site'
import { EASE_OUT } from '../lib/motion'
import { useActiveSection } from '../hooks/useActiveSection'

function BrandMark({ alt, className = 'brand-mark' }) {
  return (
    <a href="#top" className={className} aria-label={alt}>
      {LOGO_SRC ? (
        <img src={LOGO_SRC} alt="" className="brand-logo" />
      ) : (
        <span className="brand-fallback" aria-hidden="true">
          <span>HAGAR</span>
          <small>CREATIVE STUDIO</small>
        </span>
      )}
    </a>
  )
}

export { BrandMark }

const menuList = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  show: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.45, ease: EASE_OUT, staggerChildren: 0.05, delayChildren: 0.1 },
  },
  exit: { opacity: 0, clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.3, ease: EASE_OUT } },
}

const menuItem = {
  hidden: { opacity: 0, y: -10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
}

export default function Navbar({ content, onToggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(content.nav.links.map(([id]) => id))

  // Slide away while reading down the page; come back as soon as the visitor scrolls up.
  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(current > 24)
    if (menuOpen) return
    setHidden(current > previous && current > 320)
  })

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const languageCode = content.nav.language === 'English' ? 'en' : 'ar'

  return (
    <motion.header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -90 }}
      animate={{ y: hidden ? '-100%' : 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
    >
      <nav className="nav-shell" aria-label={content.nav.ariaLabel}>
        <BrandMark alt={content.nav.brandAlt} />
        <div className="nav-links">
          {content.nav.links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`nav-link ${active === id ? 'is-active' : ''}`} aria-current={active === id ? 'true' : undefined}>
              {label}
              {active === id && <motion.span className="nav-link-indicator" layoutId="nav-indicator" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="language-toggle" type="button" onClick={onToggleLanguage} aria-label={content.nav.languageLabel}>
            <span className="language-dot" aria-hidden="true" />
            <span lang={languageCode}>{content.nav.language}</span>
          </button>
          <a href="#contact" className="nav-cta">
            <span>{content.nav.startProject}</span>
            <span className="nav-cta-arrow" aria-hidden="true">↗</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="menu-toggle-icon"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            className="mobile-menu"
            variants={menuList}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {content.nav.links.map(([id, label]) => (
              <motion.a variants={menuItem} key={id} href={`#${id}`} onClick={closeMenu}>
                {label}<span aria-hidden="true">↗</span>
              </motion.a>
            ))}
            <motion.button variants={menuItem} type="button" onClick={() => { closeMenu(); onToggleLanguage() }}>
              <span lang={languageCode}>{content.nav.language}</span><span aria-hidden="true">↗</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
