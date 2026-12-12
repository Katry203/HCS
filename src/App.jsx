import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from './hooks/useLanguage'
import { EASE_IN_OUT } from './lib/motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Marquee from './components/motion/Marquee'
import HajjUmrah from './components/HajjUmrah'
import Clients from './components/Clients'
import Portfolio from './components/Portfolio'
import Packages from './components/Packages'
import Offer from './components/Offer'
import Terms from './components/Terms'
import ContactFooter from './components/ContactFooter'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import './styles/site.css'

const CURTAIN_SECONDS = 0.55

function App() {
  const { language, content, toggleLanguage } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [curtain, setCurtain] = useState(null)
  const switching = useRef(false)

  // The language swaps behind a brief curtain, so the layout flip from LTR to RTL is never seen.
  const switchLanguage = () => {
    if (reduceMotion) {
      toggleLanguage()
      return
    }
    if (switching.current) return
    switching.current = true
    setCurtain(content.nav.language)
    window.setTimeout(() => {
      toggleLanguage()
      setCurtain(null)
      switching.current = false
    }, CURTAIN_SECONDS * 1000 + 120)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <ScrollProgress />
        <CursorGlow />
        <Navbar content={content} onToggleLanguage={switchLanguage} />
        {/* Remounting on a language change replays every entrance animation with the new text. */}
        <main key={`main-${language}`}>
          <Hero content={content} />
          <About content={content} />
          <Services content={content} />
          <Marquee items={content.services.marquee} />
          <HajjUmrah content={content} />
          <Clients content={content} />
          <Portfolio content={content} />
          <Offer content={content} />
          <Packages content={content} />
          <Terms content={content} />
        </main>
        <ContactFooter key={`footer-${language}`} content={content} />
        <FloatingWhatsApp content={content} />
        <AnimatePresence>
          {curtain && (
            <motion.div
              key="language-curtain"
              className="language-curtain"
              aria-hidden="true"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: CURTAIN_SECONDS, ease: EASE_IN_OUT }}
            >
              <motion.span
                className="language-curtain-word"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                {curtain}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
