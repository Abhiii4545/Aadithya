import { Check, ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { pricing } from '../data/content'

export default function Pricing() {
  return (
    <section id="pricing" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="05"
          eyebrow="Engagement"
          title="Simple, flexible ways to work together"
          intro="Pick the shape that fits your project. Rates are shared on request — reach out and I’ll tailor a quote to your scope."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} i={i % 3}>
              <div
                className={`card group relative flex h-full flex-col p-7 sm:p-8 ${
                  p.highlight ? 'ring-2 ring-accent/50' : ''
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-accent/30">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>
                <div className="mt-5 font-display text-3xl font-semibold text-ink">{p.price}</div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-ink-soft">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-deep">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 ${p.highlight ? 'btn-primary' : 'btn-ghost'} w-full`}
                >
                  {p.cta} <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
