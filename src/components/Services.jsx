import { ArrowUpRight } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SplitText from './motion/SplitText'
import { useSpotlight } from '../hooks/useSpotlight'

export default function Services({ content }) {
  const spotlight = useSpotlight()

  return (
    <section id="services" className="section-pad services-section">
      <div className="section-shell">
        <div className="section-heading-row">
          <div>
            <Reveal as="p" className="section-kicker"><span className="kicker-line" />{content.services.kicker}</Reveal>
            <SplitText className="section-title" text={content.services.title} />
          </div>
          <Reveal as="p" className="section-intro" delay={0.3}>{content.services.description}</Reveal>
        </div>
        <RevealGroup className="services-grid" stagger={0.1}>
          {content.services.items.map(([number, title, description]) => (
            <RevealItem className="service-card spotlight" key={number} {...spotlight}>
              <div className="service-card-top">
                <span className="service-number">{number}</span>
                <span className="service-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="service-line" aria-hidden="true" />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="service-statement">
          <span className="statement-star" aria-hidden="true">✳</span>
          <p>{content.services.statement}</p>
          <span className="statement-line" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}
