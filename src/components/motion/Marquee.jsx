import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

const wrap = (min, max, value) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

function MarqueeRow({ items, baseVelocity, outlined, active }) {
  const baseX = useMotionValue(0)
  const direction = useRef(1)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  // The track holds the list twice, so shifting it by half a track loops seamlessly.
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`)

  useAnimationFrame((_, delta) => {
    if (!active) return
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    // Scrolling speeds the ribbon up and scrolling back up reverses it.
    if (velocityFactor.get() < 0) direction.current = -1
    else if (velocityFactor.get() > 0) direction.current = 1
    moveBy += direction.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  const group = (copy) => (
    <span className="marquee-group" aria-hidden={copy > 0 || undefined} key={copy}>
      {items.map((item) => (
        <span className="marquee-item" key={item} dir="auto">
          {item}<span className="marquee-star" aria-hidden="true">✳</span>
        </span>
      ))}
    </span>
  )

  return (
    <div className={`marquee-row ${outlined ? 'marquee-row-outline' : ''}`}>
      <motion.div className="marquee-track" style={{ x }}>
        {group(0)}
        {group(1)}
      </motion.div>
    </div>
  )
}

// Two ribbons of service names drifting in opposite directions, reacting to scroll speed.
export default function Marquee({ items }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '200px 0px' })
  const reduceMotion = useReducedMotion()
  const active = inView && !reduceMotion

  return (
    <section className="marquee" ref={ref} dir="ltr" aria-label={items.join(' · ')}>
      <MarqueeRow items={items} baseVelocity={-2.2} active={active} />
      <MarqueeRow items={[...items].reverse()} baseVelocity={2.2} outlined active={active} />
    </section>
  )
}
