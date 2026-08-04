import { motion, useScroll, useVelocity, useSpring, useTransform } from 'framer-motion'
import { marquee } from '../data/content'

function Row({ reverse }) {
  const items = [...marquee, ...marquee]
  return (
    <div className="flex w-max">
      <div
        className={`flex shrink-0 items-center gap-8 pr-8 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-xl font-medium text-ink-soft/80 sm:text-2xl">{m}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/50" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 350 })
  const skew = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: true })

  return (
    <section className="relative z-10 border-y border-line py-8" aria-hidden="true">
      <motion.div style={{ skewX: skew }} className="mask-fade-x space-y-4 overflow-hidden">
        <Row />
        <Row reverse />
      </motion.div>
    </section>
  )
}
