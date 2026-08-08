import { Bot, Layers, ShieldCheck, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { capabilities, skillGroups } from '../data/content'

const icons = [Bot, Layers, ShieldCheck, Cpu]

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="03"
          eyebrow="What I do"
          title="From first-principles systems to shipped products"
          intro="Four areas I keep sharp — and the toolkit behind them."
        />

        {/* Capability cards — 3D tilt + spotlight + animated icon */}
        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((c, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={c.title} i={i % 2}>
                <InteractiveCard className="card group relative h-full overflow-hidden p-7 sm:p-8">
                  <span className="pointer-events-none absolute -right-2 -top-5 font-display text-[6rem] font-bold leading-none text-ink/[0.04] transition-colors duration-500 group-hover:text-accent/[0.08]">
                    0{i + 1}
                  </span>
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <div className="relative flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft transition-all duration-300 group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent-deep">
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-xl text-ink">{c.title}</h3>
                  </div>
                  <p className="relative mt-4 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {c.items.map((it) => (
                      <span key={it} className="chip rounded-full px-3 py-1 text-xs text-ink-soft">
                        {it}
                      </span>
                    ))}
                  </div>
                </InteractiveCard>
              </Reveal>
            )
          })}
        </div>

        {/* Toolbox — staggered, poppy chips */}
        <div className="mt-16">
          <Reveal className="eyebrow mb-8">
            <span className="h-px w-8 bg-line" /> Toolbox
          </Reveal>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.label} i={i % 3}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-display text-sm font-semibold text-ink">{g.label}</span>
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent/12 px-1.5 text-[10px] font-semibold text-accent-deep">
                    {g.skills.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s, j) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.4, delay: j * 0.03, ease: [0.22, 1, 0.36, 1] }}
                      className="chip cursor-default rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:text-accent-deep hover:shadow-[0_8px_18px_-6px_rgba(234,179,8,0.55)]"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
