import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { services } from '../data/content'

const detailItems = [
  ['Requirements analysis', 'Architecture design', 'CI/CD pipelines', 'Post-launch support'],
  ['Custom agent workflows', 'RAG pipeline setup', 'API integrations', 'Performance tuning'],
  ['OWASP Top 10 coverage', 'Auth & access testing', 'Remediation reports', 'Continuous monitoring'],
  ['Algorithm optimization', 'JIT compilation', 'Container orchestration', 'Cloud deployment'],
]

export default function Services() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="services" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="04"
          eyebrow="What I offer"
          title="Ways I can help you ship"
          intro="Strategy, engineering and delivery combined — turning your idea into a working product that feels effortless to use."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const isExpanded = expanded === i
            return (
              <Reveal key={s.no} i={i % 2}>
                <InteractiveCard className="card group flex h-full flex-col p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <motion.span
                      className="font-display text-sm font-semibold text-accent-soft"
                      whileHover={{ scale: 1.2 }}
                    >
                      {s.no}
                    </motion.span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowUpRight
                        size={18}
                        className="text-ink-faint transition-all duration-300 group-hover:text-accent-soft"
                      />
                    </motion.div>
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>

                  <button
                    onClick={() => setExpanded(isExpanded ? null : i)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-accent-soft transition-colors hover:text-accent-deep"
                  >
                    {isExpanded ? 'Less detail' : "What's included"}
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ChevronDown size={14} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-2 border-t border-line pt-4">
                          {(detailItems[i] || []).map((item, j) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: j * 0.07, duration: 0.3 }}
                              className="flex items-center gap-2.5 text-sm text-ink-soft"
                            >
                              <span className="h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                              {item}
                            </motion.li>
                          ))}
                        </div>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </InteractiveCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
