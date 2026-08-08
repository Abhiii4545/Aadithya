import { Trophy, Award, Code2, Users, GraduationCap, BadgeCheck } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { experience, achievements, certifications } from '../data/content'

const achIcons = [Trophy, Award, Code2, Users]

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading index="06" eyebrow="Experience & Milestones" title="Where I've applied it" />

        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Experience */}
          <div>
            <div className="space-y-4">
              {experience.map((e, i) => (
                <Reveal key={e.role} i={i}>
                  <div className="card group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                    <span className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-gradient-to-b from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-y-100" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg text-ink transition-colors group-hover:text-accent-deep">
                        {e.role}
                      </h3>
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
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Education */}
            <Reveal className="group mt-4">
              <div className="card flex items-center gap-4 p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg-soft text-accent-soft transition-all duration-300 group-hover:scale-110 group-hover:border-accent/50 group-hover:text-accent-deep">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="font-display text-base text-ink">B.Tech, Information Technology</h3>
                  <p className="text-sm text-ink-soft">KL University · CGPA 8.33 / 10 · Expected 2028</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Achievements + certs */}
          <div>
            <Reveal className="eyebrow mb-5">
              <Trophy size={14} className="text-accent-soft" /> Achievements
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements.map((a, i) => {
                const Icon = achIcons[i % achIcons.length]
                return (
                  <Reveal key={a.title} i={i % 2}>
                    <div className="card group relative h-full overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-1">
                      <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-alt transition-transform duration-500 ease-out group-hover:scale-x-100" />
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-bg-soft text-accent-soft transition-all duration-300 group-hover:scale-110 group-hover:border-accent/50 group-hover:text-accent-deep">
                        <Icon size={18} />
                      </span>
                      <h3 className="mt-4 font-display text-base leading-snug text-ink">{a.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.detail}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal className="eyebrow mb-4 mt-10">
              <BadgeCheck size={14} className="text-accent-soft" /> Certifications
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span
                  key={c.name}
                  className="chip group inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-all duration-200 hover:-translate-y-1 hover:text-ink"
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
