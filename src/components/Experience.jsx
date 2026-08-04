import { Trophy, GraduationCap, BadgeCheck } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { experience, achievements, certifications } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="06"
          eyebrow="Experience & Milestones"
          title="Where I've applied it"
        />

        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Experience */}
          <div>
            <div className="space-y-4">
              {experience.map((e, i) => (
                <Reveal key={e.role} i={i} className="card p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg text-ink">{e.role}</h3>
                    <span className="text-xs uppercase tracking-[0.14em] text-ink-faint">{e.period}</span>
                  </div>
                  <div className="mt-0.5 text-sm text-accent-soft">{e.org}</div>
                  <ul className="mt-4 space-y-2.5">
                    {e.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            {/* Education */}
            <Reveal className="mt-4 card flex items-center gap-4 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft">
                <GraduationCap size={22} />
              </span>
              <div>
                <h3 className="font-display text-base text-ink">B.Tech, Information Technology</h3>
                <p className="text-sm text-ink-soft">KL University · CGPA 8.33 / 10 · Expected 2028</p>
              </div>
            </Reveal>
          </div>

          {/* Achievements + certs */}
          <div>
            <Reveal className="eyebrow mb-5">
              <Trophy size={14} className="text-accent-soft" /> Achievements
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements.map((a, i) => (
                <Reveal key={a.title} i={i % 2} className="group card p-5">
                  <h3 className="font-display text-base leading-snug text-ink">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.detail}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="eyebrow mb-4 mt-10">
              <BadgeCheck size={14} className="text-accent-soft" /> Certifications
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span
                  key={c.name}
                  className="chip group inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
                  title={c.issuer}
                >
                  {c.name}
                  <span className="text-xs text-ink-faint">· {c.issuer}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
