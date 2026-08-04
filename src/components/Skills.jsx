import { Bot, Layers, ShieldCheck, Cpu } from 'lucide-react'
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

        {/* Capability cards — 3D tilt + cursor spotlight */}
        <div className="grid gap-5 md:grid-cols-2">
          {capabilities.map((c, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={c.title} i={i % 2}>
                <InteractiveCard className="card group h-full p-7 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft transition-colors group-hover:border-accent/40">
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-xl text-ink">{c.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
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

        {/* Skill matrix */}
        <div className="mt-16">
          <Reveal className="eyebrow mb-8">
            <span className="h-px w-8 bg-line" /> Toolbox
          </Reveal>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.label} i={i % 3}>
                <div className="mb-3 font-display text-sm font-semibold text-ink">{g.label}</div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="chip cursor-default rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:text-ink"
                    >
                      {s}
                    </span>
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
