import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SplitText from './motion/SplitText'

export default function Terms({ content }) {
  return (
    <section className="section-pad terms-section" aria-labelledby="terms-title">
      <div className="section-shell">
        <div className="terms-heading">
          <Reveal as="p" className="section-kicker"><span className="kicker-line" />{content.terms.kicker}</Reveal>
          <SplitText id="terms-title" className="section-title" text={content.terms.title} />
        </div>
        <RevealGroup as="ol" className="terms-grid" stagger={0.06} amount={0.1}>
          {content.terms.items.map((item, index) => (
            <RevealItem as="li" key={item} className="term-reveal">
              <motion.article className="term-card" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <span className="term-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
                <ArrowUpRight size={15} aria-hidden="true" />
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
