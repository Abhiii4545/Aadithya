import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { projects } from '../data/content'

function domainOf(link) {
  try {
    return new URL(link).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

function BrowserMock({ image, url, alt }) {
  return (
    <div className="group/mock relative overflow-hidden rounded-xl border border-white/50 bg-bg-card shadow-[0_20px_50px_-24px_rgba(66,52,18,0.4)]">
      <div className="flex items-center gap-2 border-b border-line bg-bg-soft/70 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <span className="ml-3 truncate rounded-md bg-bg px-3 py-1 text-[11px] text-ink-faint">{url}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
      </div>
    </div>
  )
}

function FallbackPanel({ p }) {
  return (
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-white/50 bg-gradient-to-br from-accent/12 via-bg-card to-accent-alt/12">
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(66,52,18,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(66,52,18,0.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <span className="relative font-display text-[7rem] font-bold leading-none text-ink/[0.08] sm:text-[9rem]">
        {p.id}
      </span>
      <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
        {p.tags.slice(0, 3).map((t) => (
          <span key={t} className="chip rounded-full px-3 py-1 text-xs text-ink-soft">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function StackingCard({ p, i, total, progress }) {
  const targetScale = 1 - (total - i) * 0.045
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])

  const px = useMotionValue(-400)
  const py = useMotionValue(-400)
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${px}px ${py}px, rgba(234,179,8,0.14), transparent 60%)`
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    px.set(e.clientX - r.left)
    py.set(e.clientY - r.top)
  }
  const onLeave = () => {
    px.set(-400)
    py.set(-400)
  }

  return (
    <div className="sticky top-0 flex h-screen items-center justify-center">
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor={p.link ? 'View project' : 'View'}
        style={{ scale, top: `calc(-8vh + ${i * 24}px)` }}
        className="relative w-full origin-top overflow-hidden rounded-[1.75rem] border border-white/60 bg-bg-card/55 p-6 shadow-[0_30px_70px_-30px_rgba(66,52,18,0.3)] backdrop-blur-xl backdrop-saturate-150 sm:p-9"
      >
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

        <div className="relative grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          {/* Text */}
          <div>
            <div className="flex items-center gap-4">
              <span className="font-display text-sm font-semibold text-accent-soft">{p.id}</span>
              <span className="h-px w-8 bg-line" />
              <span className="text-xs uppercase tracking-[0.16em] text-ink-faint">{p.year}</span>
            </div>

            <div className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">{p.kicker}</div>
            <h3 className="mt-2.5 font-display text-2xl leading-tight text-ink sm:text-3xl">{p.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.description}</p>
            <p className="mt-3 hidden text-sm leading-relaxed text-ink-faint sm:block">{p.detail}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="chip rounded-full px-3 py-1 text-xs text-ink-soft">
                  {t}
                </span>
              ))}
            </div>

            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost group/link mt-6"
              >
                {p.linkLabel}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
          </div>

          {/* Visual */}
          <div>
            {p.image ? (
              <BrowserMock image={p.image} url={domainOf(p.link)} alt={p.name} />
            ) : (
              <FallbackPanel p={p} />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function Work() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="work" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          index="02"
          eyebrow="Selected Work"
          title="Things I've built from the ground up"
          intro="Live products, autonomous AI systems and systems-level engineering — each taken end-to-end to a working product. Keep scrolling."
        />
      </div>

      <div ref={containerRef} className="container-px relative">
        {projects.map((p, i) => (
          <StackingCard key={p.id} p={p} i={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>

      <div className="container-px">
        <Reveal className="mt-8 flex justify-center">
          <a href="https://github.com/Abhiii4545" target="_blank" rel="noreferrer" className="btn-ghost">
            See more on GitHub <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
