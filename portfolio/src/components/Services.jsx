import { Code2, Bot, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { services } from '../data/content'

const icons = [Code2, Bot, ShieldCheck, Cpu]

export default function Services() {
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
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={s.no} i={i % 2}>
                <InteractiveCard className="card group relative flex h-full flex-col overflow-hidden p-7 sm:p-9">
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft transition-all duration-300 group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent-deep">
                      <Icon size={22} />
                    </span>
                    <span className="font-display text-sm font-semibold text-ink-faint">{s.no}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex w-fit -translate-y-1 items-center gap-1.5 text-sm font-medium text-accent-deep opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Discuss this <ArrowUpRight size={14} />
                  </a>
                </InteractiveCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
