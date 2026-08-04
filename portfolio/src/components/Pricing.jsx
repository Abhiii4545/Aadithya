import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowUpRight, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import InteractiveCard from './ui/InteractiveCard'
import { pricing } from '../data/content'

export default function Pricing() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="pricing" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="05"
          eyebrow="Engagement"
          title="Simple, flexible ways to work together"
          intro="Pick the shape that fits your project. Rates are shared on request — reach out and I'll tailor a quote to your scope."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} i={i % 3}>
              <InteractiveCard
                className={`card group relative flex h-full flex-col p-7 sm:p-8 transition-all duration-500 ${
                  p.highlight ? 'ring-2 ring-accent/50' : ''
                } ${hovered !== null && hovered !== i ? 'opacity-60 scale-[0.97]' : ''}`}
                tilt={5}
              >
                <motion.div
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                  className="flex h-full flex-col"
                >
                  {p.highlight && (
                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-accent/30"
                    >
                      <Sparkles size={11} /> Most popular
                    </motion.span>
                  )}
                  <h3 className="font-display text-lg text-ink">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>

                  <motion.div
                    className="mt-5 font-display text-3xl font-semibold text-ink"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {p.price}
                  </motion.div>

                  <ul className="mt-6 space-y-3">
                    {p.features.map((f, j) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + j * 0.08, duration: 0.35 }}
                        className="flex items-center gap-3 text-sm text-ink-soft"
                      >
                        <motion.span
                          whileHover={{ scale: 1.3, rotate: 15 }}
                          className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-deep"
                        >
                          <Check size={12} strokeWidth={3} />
                        </motion.span>
                        {f}
                      </motion.li>
                    ))}
                  </ul>

                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`mt-8 ${p.highlight ? 'btn-primary' : 'btn-ghost'} w-full`}
                  >
                    {p.cta} <ArrowUpRight size={16} />
                  </motion.a>
                </motion.div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
