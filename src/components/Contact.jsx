import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, ArrowUpRight, Github, Linkedin, Mail, Download } from 'lucide-react'
import Reveal from './ui/Reveal'
import { profile, socials } from '../data/content'

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail }

export default function Contact() {
  const [copied, setCopied] = useState(false)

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
        <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-bg-card/55 px-6 py-16 text-center shadow-[0_20px_60px_-30px_rgba(66,52,18,0.25)] backdrop-blur-xl backdrop-saturate-150 sm:px-12 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ background: 'radial-gradient(700px circle at 50% 0%, rgba(234,179,8,0.16), transparent 60%)' }}
          />
          <div className="relative">
            <Reveal className="eyebrow mx-auto mb-6 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </Reveal>

            <Reveal i={1} as="h2" className="display mx-auto max-w-3xl text-4xl text-ink sm:text-5xl md:text-6xl">
              Let’s build something <span className="text-gradient">worth shipping.</span>
            </Reveal>

            <Reveal i={2} as="p" className="mx-auto mt-6 max-w-xl text-base text-ink-soft sm:text-lg">
              Have a role, a project, or an idea that needs an AI or full-stack builder? I’d love to hear about it.
            </Reveal>

            <Reveal i={3} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                {profile.email} <ArrowUpRight size={16} />
              </a>
              <button onClick={copyEmail} className="btn-ghost">
                {copied ? (
                  <>
                    <Check size={16} className="text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy email
                  </>
                )}
              </button>
              <a href={profile.resumeUrl} download className="btn-ghost">
                <Download size={16} /> Download CV
              </a>
            </Reveal>

            <Reveal i={4} className="mt-8 flex items-center justify-center gap-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.label] || ArrowUpRight
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <Icon size={18} />
                  </a>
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
            <span>Designed & built from scratch</span>
            <a href="#top" className="link-underline text-ink-soft hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
