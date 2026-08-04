import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Check, ArrowUpRight, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'
import Magnetic from './ui/Magnetic'
import { profile, socials } from '../data/content'

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail }

function TypingText({ text, className }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let i = 0
          const interval = setInterval(() => {
            i++
            setDisplayed(text.slice(0, i))
            if (i >= text.length) {
              clearInterval(interval)
              setDone(true)
            }
          }, 35)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [text])

  return (
    <span ref={ref} className={className}>
      {displayed}
      {!done && <span className="animate-pulse text-accent">|</span>}
    </span>
  )
}

function CopyBurst({ active }) {
  if (!active) return null
  return (
    <AnimatePresence>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: 1,
            x: Math.cos((i * Math.PI) / 4) * 30,
            y: Math.sin((i * Math.PI) / 4) * 30,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-accent"
        />
      ))}
    </AnimatePresence>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [burst, setBurst] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setBurst(true)
      setTimeout(() => setCopied(false), 1800)
      setTimeout(() => setBurst(false), 600)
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

          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{
              background: [
                'radial-gradient(600px circle at 30% 20%, rgba(234,179,8,0.08), transparent 60%)',
                'radial-gradient(600px circle at 70% 80%, rgba(234,179,8,0.08), transparent 60%)',
                'radial-gradient(600px circle at 30% 20%, rgba(234,179,8,0.08), transparent 60%)',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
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
              <TypingText text="Let's build something " className="" />
              <span className="text-gradient">worth shipping.</span>
            </Reveal>

            <Reveal i={2} as="p" className="mx-auto mt-6 max-w-xl text-base text-ink-soft sm:text-lg">
              Have a role, a project, or an idea that needs an AI or full-stack builder? I'd love to hear about it.
            </Reveal>

            <Reveal i={3} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary"
              >
                {profile.email} <ArrowUpRight size={16} />
              </motion.a>
              <motion.button
                onClick={copyEmail}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-ghost relative"
              >
                <CopyBurst active={burst} />
                {copied ? (
                  <>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Check size={16} className="text-emerald-400" />
                    </motion.span>
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy email
                  </>
                )}
              </motion.button>
              <motion.a
                href={profile.resumeUrl}
                download
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-ghost"
              >
                <Download size={16} /> Download CV
              </motion.a>
            </Reveal>

            <Reveal i={4} className="mt-8 flex items-center justify-center gap-3">
              {socials.map((s) => {
                const Icon = socialIcons[s.label] || ArrowUpRight
                return (
                  <Magnetic key={s.label} strength={0.4}>
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.92 }}
                      className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 hover:border-accent/50 hover:text-ink hover:shadow-lg hover:shadow-accent/10"
                    >
                      <Icon size={20} />
                    </motion.a>
                  </Magnetic>
                )
              })}
            </Reveal>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <motion.span
              whileHover={{ scale: 1.15, rotate: 8 }}
              className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-accent-soft to-accent-deep text-xs font-bold text-white"
            >
              {profile.initials}
            </motion.span>
            <span className="text-sm text-ink-soft">
              © {new Date().getFullYear()} {profile.name}
            </span>
          </div>
          <div className="flex items-center gap-5 text-sm text-ink-faint">
            <span>Designed & built from scratch</span>
            <motion.a
              href="#top"
              whileHover={{ y: -2 }}
              className="link-underline text-ink-soft hover:text-ink"
            >
              Back to top ↑
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  )
}
