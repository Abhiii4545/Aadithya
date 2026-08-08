import { Check, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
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

        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} i={i % 3}>
              <div
                className={`card group relative flex h-full flex-col overflow-hidden p-7 transition-all duration-300 hover:-translate-y-2 sm:p-8 ${
                  p.highlight ? 'ring-2 ring-accent/50 lg:-translate-y-3 lg:hover:-translate-y-4' : ''
                }`}
              >
                {/* highlight glow */}
                {p.highlight && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{ background: 'radial-gradient(360px circle at 50% 0%, rgba(234,179,8,0.16), transparent 65%)' }}
                  />
                )}
                {/* hover accent bar */}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-x-100" />

                {p.highlight && (
                  <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-accent/30">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    Most popular
                  </span>
                )}

                <div className="relative">
                  <h3 className="font-display text-lg text-ink">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>
                  <div className="mt-5 font-display text-3xl font-semibold text-ink transition-colors duration-300 group-hover:text-accent-deep">
                    {p.price}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {p.features.map((f, j) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, delay: j * 0.06 }}
                        className="flex items-center gap-3 text-sm text-ink-soft"
                      >
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-deep transition-transform duration-200 group-hover:scale-110">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`relative mt-8 w-full ${p.highlight ? 'btn-primary' : 'btn-ghost'}`}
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
