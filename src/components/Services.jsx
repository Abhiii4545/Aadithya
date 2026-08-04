import { ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { services } from '../data/content'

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
          {services.map((s, i) => (
            <Reveal key={s.no} i={i % 2}>
              <InteractiveCard className="card group flex h-full flex-col p-7 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm font-semibold text-accent-soft">{s.no}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
