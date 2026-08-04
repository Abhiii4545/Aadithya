import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform, useSpring } from 'framer-motion'
import { Trophy, GraduationCap, BadgeCheck, ChevronDown, ExternalLink } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import Counter from './ui/Counter'
import { experience, achievements, certifications } from '../data/content'

const achievementNumbers = ['20', '1,000+', '3,000+']

function CertBadge({ cert }) {
  const [showDetail, setShowDetail] = useState(false)

  return (
    <motion.span
      onHoverStart={() => setShowDetail(true)}
      onHoverEnd={() => setShowDetail(false)}
      whileHover={{ scale: 1.06, y: -2 }}
      className="chip group relative inline-flex cursor-default items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
    >
      {cert.name}
      <AnimatePresence>
        {showDetail && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs text-bg shadow-lg"
          >
            {cert.issuer}
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-ink" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.span>
  )
}

export default function Experience() {
  const [expandedExp, setExpandedExp] = useState(0)
  const [expandedAch, setExpandedAch] = useState(null)

  const progressRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: progressRef,
    offset: ['start 80%', 'end 60%'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="06"
          eyebrow="Experience & Milestones"
          title="Where I've applied it"
        />

        <div ref={progressRef} className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Experience */}
          <div>
            <div className="space-y-4">
              {experience.map((e, i) => {
                const isExpanded = expandedExp === i
                return (
                  <Reveal key={e.role} i={i}>
                    <InteractiveCard tilt={4} className="card overflow-hidden">
                      <button
                        onClick={() => setExpandedExp(isExpanded ? -1 : i)}
                        className="flex w-full items-center justify-between gap-3 p-6 text-left sm:p-7"
                      >
                        <div className="flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-lg text-ink">{e.role}</h3>
                            <span className="text-xs uppercase tracking-[0.14em] text-ink-faint">{e.period}</span>
                          </div>
                          <div className="mt-0.5 text-sm text-accent-soft">{e.org}</div>
                        </div>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="shrink-0 text-ink-faint"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-2.5 px-6 pb-6 sm:px-7 sm:pb-7">
                              {e.points.map((pt, j) => (
                                <motion.li
                                  key={j}
                                  initial={{ opacity: 0, x: -12 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: j * 0.08, duration: 0.3 }}
                                  className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                                  {pt}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </InteractiveCard>
                  </Reveal>
                )
              })}
            </div>

            {/* Education */}
            <Reveal className="mt-4">
              <InteractiveCard tilt={4} className="card flex items-center gap-4 p-6">
                <motion.span
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft"
                >
                  <GraduationCap size={22} />
                </motion.span>
                <div>
                  <h3 className="font-display text-base text-ink">B.Tech, Information Technology</h3>
                  <p className="text-sm text-ink-soft">
                    KL University · CGPA <Counter value="8.33" className="font-semibold text-accent-soft" /> / 10 · Expected 2028
                  </p>
                </div>
              </InteractiveCard>
            </Reveal>
          </div>

          {/* Achievements + certs */}
          <div>
            <Reveal className="eyebrow mb-5">
              <Trophy size={14} className="text-accent-soft" /> Achievements
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements.map((a, i) => (
                <Reveal key={a.title} i={i % 2}>
                  <InteractiveCard tilt={5} className="card h-full overflow-hidden">
                    <button
                      onClick={() => setExpandedAch(expandedAch === i ? null : i)}
                      className="w-full p-5 text-left"
                    >
                      <h3 className="font-display text-base leading-snug text-ink">{a.title}</h3>
                      <AnimatePresence initial={false}>
                        {expandedAch === i ? (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-2 overflow-hidden text-sm leading-relaxed text-ink-soft"
                          >
                            {a.detail}
                          </motion.p>
                        ) : (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-2 text-sm text-ink-faint"
                          >
                            Tap to expand
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  </InteractiveCard>
                </Reveal>
              ))}
            </div>

            <Reveal className="eyebrow mb-4 mt-10">
              <BadgeCheck size={14} className="text-accent-soft" /> Certifications
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <CertBadge cert={c} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
