import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/site'

// Appears once the visitor has scrolled past the hero, and steps aside again in the
// contact footer, which has its own WhatsApp button.
export default function FloatingWhatsApp({ content }) {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    const contact = document.getElementById('contact')
    const contactInView = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.85 : false
    setVisible(value > window.innerHeight * 0.6 && !contactInView)
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="floating-whatsapp"
          className="floating-whatsapp"
          href={whatsappLink(content.contact.whatsappMessage)}
          target="_blank"
          rel="noreferrer"
          aria-label={content.contact.whatsappLabel}
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        >
          <span className="floating-whatsapp-pulse" aria-hidden="true" />
          <MessageCircle size={22} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
