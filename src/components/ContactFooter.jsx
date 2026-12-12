import { ArrowUpRight, ArrowUp, Camera, Mail, MessageCircle, Phone } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import AnimatedBackground from './AnimatedBackground'
import SplitText from './motion/SplitText'
import Magnetic from './motion/Magnetic'
import { BrandMark } from './Navbar'
import { EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_INTERNATIONAL, whatsappLink } from '../data/site'

export default function ContactFooter({ content }) {
  const { contact } = content

  return (
    <footer id="contact" className="contact-section">
      <AnimatedBackground intensity="soft" />
      <div className="section-shell">
        <div className="contact-main">
          <div className="contact-copy">
            <Reveal as="p" className="contact-kicker"><span className="kicker-line" />{contact.kicker}</Reveal>
            <SplitText text={contact.title} stagger={0.08} />
            <Reveal as="p" className="contact-description" delay={0.3}>{contact.copy}</Reveal>
          </div>
          <RevealGroup className="contact-actions" stagger={0.1} delay={0.2}>
            <RevealItem>
              <Magnetic className="magnetic-block" strength={0.18}>
                <a className="button button-primary contact-whatsapp" href={whatsappLink(contact.whatsappMessage)} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>{contact.cta}</span>
                  <span className="button-icon"><ArrowUpRight size={17} aria-hidden="true" /></span>
                </a>
              </Magnetic>
            </RevealItem>
            <RevealItem>
              <a className="contact-line" href={`tel:+${PHONE_INTERNATIONAL}`}>
                <span className="contact-line-icon"><Phone size={15} aria-hidden="true" /></span>
                <span>{contact.phoneLabel}</span><strong dir="ltr">{PHONE_DISPLAY}</strong>
              </a>
            </RevealItem>
            <RevealItem>
              <a className="contact-line" href={`mailto:${EMAIL}`}>
                <span className="contact-line-icon"><Mail size={15} aria-hidden="true" /></span>
                <span>{contact.emailLabel}</span><strong dir="ltr">{EMAIL}</strong>
              </a>
            </RevealItem>
          </RevealGroup>
        </div>
        <Reveal className="footer-divider" variant="fade" />
        <div className="footer-bottom">
          <BrandMark alt={content.nav.brandAlt} className="footer-brand" />
          <p className="footer-note">{contact.footer}<br /><span>{contact.rights.replace('{year}', new Date().getFullYear())}</span></p>
          <div className="footer-links">
            <span>{contact.follow}</span>
            {INSTAGRAM_URL && (
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label={contact.instagramLabel}><Camera size={17} aria-hidden="true" /></a>
            )}
            <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label={contact.whatsappLabel}><MessageCircle size={17} aria-hidden="true" /></a>
            <a href={`mailto:${EMAIL}`} aria-label={contact.emailLabel}><Mail size={17} aria-hidden="true" /></a>
          </div>
          <a href="#top" className="back-top"><span>{contact.backTop}</span><span className="back-top-icon"><ArrowUp size={15} aria-hidden="true" /></span></a>
        </div>
      </div>
    </footer>
  )
}
