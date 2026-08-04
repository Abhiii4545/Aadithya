import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { about, timeline } from '../data/content'

export default function About() {
  // Timeline line that fills as you scroll through it
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  // Portrait parallax
  const imgRef = useRef(null)
  const { scrollYProgress: imgP } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(imgP, [0, 1], [34, -34])

  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading index="01" eyebrow="About" title={about.heading} />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Bio + timeline */}
          <div>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} i={i} as="p" className="text-base leading-relaxed text-ink-soft sm:text-lg">
                  {p}
                </Reveal>
              ))}
            </div>

            {/* Timeline with scroll-fill progress line */}
            <div ref={timelineRef} className="relative mt-14 pl-8">
              <div className="absolute bottom-1 left-0 top-1 w-px bg-line" />
              <motion.div
                style={{ scaleY: lineScale }}
                className="absolute bottom-1 left-0 top-1 w-px origin-top bg-gradient-to-b from-accent to-accent-alt"
              />
              {timeline.map((t, i) => (
                <Reveal key={t.year} i={i} className="group relative pb-10 last:pb-0">
                  <span className="absolute -left-[2.15rem] top-1 grid h-4 w-4 place-items-center rounded-full border border-accent/50 bg-bg transition-all duration-300 group-hover:scale-125 group-hover:border-accent group-hover:shadow-[0_0_0_5px_rgba(234,179,8,0.16)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <div className="font-display text-sm font-semibold text-accent-soft">{t.year}</div>
                  <h3 className="mt-1 font-display text-lg text-ink transition-colors duration-300 group-hover:text-accent-deep">
                    {t.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right column: tilted portrait + glass fact cards */}
          <div className="space-y-6">
            <motion.div ref={imgRef} style={{ y: imgY }}>
              <Reveal>
                <InteractiveCard
                  tilt={8}
                  glow="rgba(234,179,8,0.2)"
                  data-cursor="Aadithya"
                  className="group overflow-hidden rounded-2xl border border-white/50"
                >
                  <img
                    src="/portrait.jpg"
                    alt={about.heading}
                    className="aspect-[4/5] w-full object-cover object-center grayscale-[0.25] transition-all duration-700 group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
                    style={{ background: 'radial-gradient(circle at 30% 20%, rgba(234,179,8,0.45), transparent 55%)' }}
                  />
                </InteractiveCard>
              </Reveal>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-2">
              {about.cards.map((c, i) => (
                <Reveal key={c.k} i={i % 2}>
                  <div className="card h-full px-5 py-4 transition-transform duration-300 hover:-translate-y-1">
                    <div className="text-xs uppercase tracking-[0.18em] text-ink-faint">{c.k}</div>
                    <div className="mt-1 text-sm text-ink">{c.v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
