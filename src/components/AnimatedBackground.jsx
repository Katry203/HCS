import { useRef } from 'react'
import { useInView } from 'framer-motion'

const sparkles = [
  { start: '6%', top: '84%', delay: '-3s', duration: '14s' },
  { start: '12%', top: '61%', delay: '-11s', duration: '18s' },
  { start: '19%', top: '94%', delay: '-5s', duration: '11s' },
  { start: '25%', top: '72%', delay: '-16s', duration: '20s' },
  { start: '31%', top: '88%', delay: '-8s', duration: '13s' },
  { start: '37%', top: '55%', delay: '-2s', duration: '17s' },
  { start: '43%', top: '96%', delay: '-14s', duration: '12s' },
  { start: '49%', top: '77%', delay: '-6s', duration: '19s' },
  { start: '55%', top: '90%', delay: '-17s', duration: '15s' },
  { start: '61%', top: '65%', delay: '-9s', duration: '10s' },
  { start: '67%', top: '98%', delay: '-4s', duration: '16s' },
  { start: '73%', top: '80%', delay: '-13s', duration: '12s' },
  { start: '79%', top: '92%', delay: '-7s', duration: '18s' },
  { start: '84%', top: '69%', delay: '-19s', duration: '14s' },
  { start: '90%', top: '96%', delay: '-10s', duration: '20s' },
  { start: '95%', top: '75%', delay: '-1s', duration: '11s' },
]

/*
 * Decorative layers behind the hero, the offer banner and the footer.
 * Orbs are soft radial gradients rather than blurred boxes (no costly filter),
 * and every animation pauses while the block is off screen.
 */
export default function AnimatedBackground({ intensity = 'full' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '120px 0px' })
  const soft = intensity === 'soft'
  const visibleSparkles = soft ? sparkles.slice(0, 8) : sparkles

  return (
    <div
      ref={ref}
      className={`animated-background ${soft ? 'animated-background-soft' : ''}`}
      data-paused={!inView || undefined}
      aria-hidden="true"
    >
      <div className="animated-gradient" />
      <div className="animated-orb animated-orb-one" />
      <div className="animated-orb animated-orb-two" />
      <div className="animated-orb animated-orb-three" />

      <div className="animated-stripe animated-stripe-one" />
      <div className="animated-stripe animated-stripe-two" />
      <div className="animated-dots" />

      <span className="animated-ring animated-ring-one" />
      <span className="animated-ring animated-ring-two" />
      <span className="animated-ring animated-ring-three" />

      <div className="animated-particles">
        {visibleSparkles.map((sparkle) => (
          <span
            key={`${sparkle.start}-${sparkle.top}`}
            className="animated-sparkle"
            style={{
              insetInlineStart: sparkle.start,
              top: sparkle.top,
              animationDelay: sparkle.delay,
              '--sparkle-duration': sparkle.duration,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <div className="animated-light-sweep" />
    </div>
  )
}
