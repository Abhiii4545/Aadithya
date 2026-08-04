import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Bot, Layers, ShieldCheck, Cpu, ChevronRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { capabilities, skillGroups } from '../data/content'

const icons = [Bot, Layers, ShieldCheck, Cpu]

const proficiency = {
  'Java': 90, 'Python': 95, 'C': 75, 'JavaScript': 90, 'SQL': 80,
  'React': 92, 'Node.js': 88, 'FastAPI': 85, 'HTML': 95, 'CSS': 90, 'Tailwind': 92, 'Vite': 88,
  'LLM APIs': 90, 'LangChain': 85, 'Multi-Agent': 88, 'RAG': 87, 'Vision AI': 80, 'Voice AI': 78, 'Prompt Eng.': 92,
  'MySQL': 82, 'MongoDB': 85, 'Firebase Firestore': 88, 'PostgreSQL': 84,
  'Azure': 78, 'AWS': 75, 'Docker': 80, 'Vercel': 90, 'Render': 85, 'Git': 92, 'CI/CD': 82,
  'TCP/IP': 78, 'HTTP/HTTPS': 85, 'REST': 90, 'DNS': 75, 'Linux CLI': 80, 'OS concepts': 78,
  'Postman': 88, 'Selenium': 75, 'Unit Testing': 80, 'Jupyter': 82, 'DevTools': 90,
}

function SkillBar({ name, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const level = proficiency[name] || 70

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -10 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: delay * 0.04 }}
      className="group/skill"
    >
      <div className="chip relative cursor-default overflow-hidden rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:text-ink">
        <motion.div
          className="absolute inset-y-0 left-0 bg-accent/10 rounded-[inherit]"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: 0.3 + delay * 0.04, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="relative z-10 flex items-center gap-1.5">
          {name}
          <span className="text-[10px] font-mono text-accent-soft opacity-0 transition-opacity duration-200 group-hover/skill:opacity-100">
            {level}%
          </span>
        </span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredGroups = filter === 'all'
    ? skillGroups
    : skillGroups.filter(g => g.label.toLowerCase().includes(filter.toLowerCase()))

  return (
    <section id="skills" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="03"
          eyebrow="What I do"
          title="From first-principles systems to shipped products"
          intro="Four areas I keep sharp — and the toolkit behind them."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((c, i) => {
            const Icon = icons[i % icons.length]
            const isExpanded = expanded === i
            return (
              <Reveal key={c.title} i={i % 2}>
                <InteractiveCard className="card group h-full p-7 sm:p-8">
                  <button
                    onClick={() => setExpanded(isExpanded ? null : i)}
                    className="flex w-full items-center gap-4 text-left"
                  >
                    <motion.span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft transition-colors group-hover:border-accent/40"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Icon size={22} />
                    </motion.span>
                    <h3 className="flex-1 font-display text-xl text-ink">{c.title}</h3>
                    <motion.span
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="text-ink-faint"
                    >
                      <ChevronRight size={18} />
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
                        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.items.map((it, j) => (
                      <motion.span
                        key={it}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.06, duration: 0.3 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="chip cursor-default rounded-full px-3 py-1 text-xs text-ink-soft transition-colors hover:text-ink"
                      >
                        {it}
                      </motion.span>
                    ))}
                  </div>
                </InteractiveCard>
              </Reveal>
            )
          })}
        </div>

        {/* Toolbox with category filter */}
        <div className="mt-16">
          <Reveal className="eyebrow mb-6">
            <span className="h-px w-8 bg-line" /> Toolbox
          </Reveal>

          <Reveal i={1} className="mb-8 flex flex-wrap gap-2">
            {['all', ...skillGroups.map(g => g.label)].map((label) => (
              <motion.button
                key={label}
                onClick={() => setFilter(label)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
                  (filter === label || (filter === 'all' && label === 'all'))
                    ? 'bg-ink text-bg shadow-md'
                    : 'chip text-ink-soft hover:text-ink'
                }`}
              >
                {label === 'all' ? 'All' : label}
              </motion.button>
            ))}
          </Reveal>

          <motion.div
            layout
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGroups.map((g, i) => (
                <motion.div
                  key={g.label}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <div className="mb-3 font-display text-sm font-semibold text-ink">{g.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {g.skills.map((s, j) => (
                      <SkillBar key={s} name={s} delay={j} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
