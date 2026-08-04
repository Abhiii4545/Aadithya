import { Quote } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { testimonials } from '../data/content'

export default function Testimonials() {
  if (!testimonials || testimonials.length === 0) return null

  return (
    <section id="testimonials" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="07"
          eyebrow="Testimonials"
          title="Kind words from people I’ve built with"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} i={i % 3}>
              <figure className="card flex h-full flex-col p-7">
                <Quote size={22} className="text-accent-soft" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <div className="font-display text-sm font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-ink-soft">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
