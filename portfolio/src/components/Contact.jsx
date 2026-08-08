import { useState, useEffect } from 'react'
import { Copy, Check, ArrowUpRight, Github, Linkedin, Mail, Download } from 'lucide-react'
import Reveal from './ui/Reveal'
import Magnetic from './ui/Magnetic'
import { profile, socials } from '../data/content'

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Asia/Kolkata',
        }).format(new Date()),
      )
    tick()
    const id = setInterval(tick, 1000 * 15)
    return () => clearInterval(id)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <footer id="contact" className="relative z-10 scroll-mt-24 pt-24 sm:pt-32">
      <div className="container-px">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-bg-card/90 px-6 py-16 text-center shadow-[0_20px_60px_-30px_rgba(66,52,18,0.25)] sm:px-12 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{ background: 'radial-gradient(700px circle at 50% 0%, rgba(234,179,8,0.18), transparent 60%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full opacity-50 blur-[100px] animate-pulse-glow"
            style={{ background: 'radial-gradient(closest-side, rgba(249,115,22,0.35), transparent)' }}
          />

          <div className="relative">
            {/* live status */}
            <Reveal className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/60 bg-bg-card/85 px-4 py-1.5 text-xs text-ink-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available · <span className="tabular-nums text-ink">{time}</span> in India
            </Reveal>

            <Reveal i={1} as="h2" className="display mx-auto max-w-3xl text-4xl text-ink sm:text-5xl md:text-6xl">
              Let’s build something <span className="text-gradient">worth shipping.</span>
            </Reveal>

            <Reveal i={2} as="p" className="mx-auto mt-6 max-w-xl text-base text-ink-soft sm:text-lg">
              Have a role, a project, or an idea that needs an AI or full-stack builder? I’d love to hear about it.
            </Reveal>

            <Reveal i={3} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic strength={0.35}>
                <a href={`mailto:${profile.email}`} className="btn-primary" data-cursor="Email me">
                  {profile.email} <ArrowUpRight size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <button onClick={copyEmail} className="btn-ghost">
                  {copied ? (
                    <>
                      <Check size={16} className="text-emerald-500" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy email
                    </>
                  )}
                </button>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a href={profile.resumeUrl} download className="btn-ghost">
                  <Download size={16} /> Download CV
                </a>
              </Magnetic>
            </Reveal>

            <Reveal i={4} className="mt-8 flex items-center justify-center gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.label] || ArrowUpRight
                return (
                  <Magnetic key={s.label} strength={0.4}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      data-cursor={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-all duration-200 hover:scale-110 hover:border-accent/40 hover:text-accent-deep"
                    >
                      <Icon size={18} />
                    </a>
                  </Magnetic>
                )
              })}
            </Reveal>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-accent-soft to-accent-deep text-xs font-bold text-white">
              {profile.initials}
            </span>
            <span className="text-sm text-ink-soft">
              © {new Date().getFullYear()} {profile.name}
            </span>
          </div>
          <div className="flex items-center gap-5 text-sm text-ink-faint">
            <span>Designed &amp; built from scratch</span>
            <a href="#top" className="link-underline text-ink-soft hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
