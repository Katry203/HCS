import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import Reveal from './Reveal'

function ClientCard({ client, placeholder, index, reduceMotion }) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasLogo = client.logo && !imageFailed
  const content = (
    <>
      <span className="client-logo-frame">
        {hasLogo ? (
          <img
            src={client.logo}
            alt={`${client.name} logo`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="client-logo-placeholder">
            <span className="client-placeholder-mark" aria-hidden="true">✳</span>
            <span>{placeholder}</span>
          </span>
        )}
      </span>
      <span className="client-card-caption">
        <span className="client-name">{client.name}</span>
        {client.category && <span className="client-category">{client.category}</span>}
      </span>
    </>
  )

  const motionProps = {
    className: 'client-card',
    whileHover: reduceMotion ? undefined : { y: -4 },
    transition: { duration: 0.22 },
    'aria-label': client.website ? `${client.name} website` : undefined,
  }

  return (
    <Reveal className="client-card-reveal" delay={reduceMotion ? 0 : index * 0.07}>
      {client.website ? (
        <motion.a {...motionProps} href={client.website} target="_blank" rel="noreferrer">
          {content}
          <ArrowUpRight className="client-link-icon" size={16} aria-hidden="true" />
        </motion.a>
      ) : (
        <motion.div {...motionProps}>{content}</motion.div>
      )}
    </Reveal>
  )
}

export default function Clients({ content }) {
  const reduceMotion = useReducedMotion()

  // The section stays hidden until real client entries are added to the content files.
  if (!content.clients.items.length) return null

  return (
    <section id="clients" className="section-pad clients-section" aria-labelledby="clients-title">
      <div className="section-shell">
        <Reveal className="clients-heading">
          <p className="section-kicker text-start"><span className="kicker-line" />{content.clients.kicker}</p>
          <h2 id="clients-title" className="section-title text-start">{content.clients.title}</h2>
          <p className="section-intro text-start">{content.clients.description}</p>
        </Reveal>
        <div className="clients-grid">
          {content.clients.items.map((client, index) => (
            <ClientCard
              key={client.id}
              client={client}
              placeholder={content.clients.logoPlaceholder}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
        <Reveal className="clients-cta">
          <p>{content.clients.cta}</p>
          <a href="#contact" aria-label={`${content.clients.cta} — ${content.clients.contactLink}`}>
            {content.clients.contactLink}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
