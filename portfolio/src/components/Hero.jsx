import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { profile, stats } from '../data/content'
import Counter from './ui/Counter'
import Magnetic from './ui/Magnetic'
import RotatingBadge from './ui/RotatingBadge'
import ScrambleText from './ui/ScrambleText'
import RotatingText from './ui/RotatingText'
import RevealPortrait from './RevealPortrait'

const ease = [0.22, 1, 0.36, 1]

const PARTICLES = [
  { left: '6%', top: '22%', size: 10, delay: 0 },
  { left: '14%', top: '68%', size: 7, delay: 1.4 },
  { left: '40%', top: '12%', size: 6, delay: 2.2 },
  { left: '52%', top: '80%', size: 9, delay: 0.8 },
  { left: '88%', top: '30%', size: 8, delay: 1.9 },
  { left: '76%', top: '66%', size: 6, delay: 3 },
]

function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute animate-float rounded-full bg-gradient-to-br from-accent/40 to-accent-alt/30 blur-[2px]"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: `${p.delay}s` }}
        />
      ))}
    </div>
  )
}

function FloatingChip({ mvx, mvy, depth = 22, delay = 0, className = '', children }) {
  const x = useSpring(useTransform(mvx, [-0.5, 0.5], [-depth, depth]), { stiffness: 120, damping: 18 })
  const y = useSpring(useTransform(mvy, [-0.5, 0.5], [-depth, depth]), { stiffness: 120, damping: 18 })
  return (
    <motion.div style={{ x, y }} className={`pointer-events-none absolute z-30 hidden md:block ${className}`}>
      <div
        className="chip animate-float rounded-full px-3.5 py-1.5 text-xs font-medium text-ink"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
        {children}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const crystalY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const crystalScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  const mvx = useMotionValue(0)
  const mvy = useMotionValue(0)
  const onPanelMouse = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mvx.set((e.clientX - (r.left + r.width / 2)) / r.width)
    mvy.set((e.clientY - (r.top + r.height / 2)) / r.height)
  }
  const resetPanelMouse = () => {
    mvx.set(0)
    mvy.set(0)
  }

  return (
    <section ref={ref} id="top" className="relative pt-32 pb-16 sm:pt-40 lg:pt-44">
      <HeroParticles />
      <div className="container-px relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: copy */}
          <motion.div style={{ y: copyY, opacity: copyOpacity }}>
            <div className="eyebrow mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <ScrambleText text={`${profile.heroLead} · ${profile.location}`} trigger="mount" duration={1300} />
            </div>

            <h1 className="display text-[2.6rem] leading-[1.04] text-ink sm:text-6xl lg:text-[4.1rem]">
              {profile.heroHeadline.slice(0, -1).map((line, i) => (
                <span key={i} className="block">
                  <ScrambleText as="span" text={line} trigger="mount" duration={900} delay={250 + i * 220} />
                </span>
              ))}
              <span className="block">
                <RotatingText items={profile.heroRotating} className="iridescent" interval={2800} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.9 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
            >
              {profile.heroSub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 1.02 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.4}>
                <a href="#work" className="btn-primary">
                  View my work <ArrowUpRight size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <a href="#contact" className="btn-ghost">
                  Let’s talk
                </a>
              </Magnetic>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent/40 hover:text-ink"
                >
                  <Github size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent/40 hover:text-ink"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: interactive photo reveal */}
          <motion.div
            onMouseMove={onPanelMouse}
            onMouseLeave={resetPanelMouse}
            style={{ y: crystalY, scale: crystalScale }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.4 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-md"
          >
            <RevealPortrait src="/reveal.jpg" alt={profile.name} />

            {/* floating parallax skill chips */}
            <FloatingChip mvx={mvx} mvy={mvy} depth={26} delay={0} className="-right-4 top-10">
              AI Agents
            </FloatingChip>
            <FloatingChip mvx={mvx} mvy={mvy} depth={38} delay={1.2} className="-left-6 top-1/2">
              Full-Stack
            </FloatingChip>
            <FloatingChip mvx={mvx} mvy={mvy} depth={30} delay={2.1} className="-right-6 bottom-1/3">
              Applied Security
            </FloatingChip>

            {/* rotating badge */}
            <div className="pointer-events-none absolute -left-5 -top-5 z-20 hidden sm:block">
              <RotatingBadge />
            </div>

            {/* glass name chip */}
            <div className="chip pointer-events-none absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between rounded-2xl px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-soft to-accent-altdeep text-sm font-bold text-white">
                  {profile.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-ink">{profile.firstName}</p>
                  <p className="text-xs text-ink-soft">{profile.role}</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to work
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stats with animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="group relative overflow-hidden bg-bg px-6 py-7 transition-colors duration-300 hover:bg-bg-card/70"
            >
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <Counter
                value={s.value}
                className="font-display text-3xl font-semibold text-ink transition-colors duration-300 group-hover:text-accent-deep sm:text-4xl"
              />
              <div className="mt-1.5 text-sm text-ink-soft">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
