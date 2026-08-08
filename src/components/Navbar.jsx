import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { profile, nav } from '../data/content'
import Magnetic from './ui/Magnetic'

const ease = [0.22, 1, 0.36, 1]
const morph = { type: 'spring', stiffness: 420, damping: 34, mass: 0.85 }

// Liquid-glass surface shared by the island (real backdrop blur — one element,
// so it's perf-safe) with a specular top highlight + layered inner light.
const glass =
  'relative overflow-hidden rounded-full border border-white/70 bg-bg-card/55 backdrop-blur-xl backdrop-saturate-150'
const glassShadow = {
  boxShadow:
    'inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -8px 20px rgba(255,255,255,0.14), 0 14px 44px -14px rgba(66,52,18,0.4)',
}

function Specular() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-full"
      style={{ background: 'radial-gradient(140% 100% at 18% -30%, rgba(255,255,255,0.65), rgba(255,255,255,0) 50%)' }}
    />
  )
}

function LogoMark() {
  return (
    <a href="#top" data-cursor="Top" className="group relative grid h-9 w-9 shrink-0 place-items-center">
      <span
        className="absolute inset-0 rounded-full opacity-90 blur-[1px] animate-[spin_6s_linear_infinite]"
        style={{ background: 'conic-gradient(from 0deg, #eab308, #f59e0b, #ea580c, #fde047, #eab308)' }}
      />
      <span className="absolute inset-[2px] rounded-full bg-bg-card" />
      <span className="relative font-display text-sm font-bold text-ink">{profile.initials}</span>
    </a>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['top', ...nav.map((n) => n.href.slice(1))]
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const compact = scrolled && !hovered
  const activeLabel = active === 'top' ? 'Home' : nav.find((n) => n.href === `#${active}`)?.label || 'Home'

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-5"
      >
        {/* ── Desktop dynamic island ── */}
        <motion.nav
          layout
          transition={morph}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={glassShadow}
          className={`${glass} hidden p-1.5 md:flex md:items-center`}
        >
          <Specular />
          <AnimatePresence mode="popLayout" initial={false}>
            {compact ? (
              <motion.div
                key="compact"
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25, ease }}
                className="relative flex items-center gap-2.5 pl-1 pr-3"
              >
                <LogoMark />
                <span className="text-ink-faint">/</span>
                <span className="font-display text-sm font-semibold text-ink">{activeLabel}</span>
                <span className="relative ml-1 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="expanded"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease }}
                className="relative flex items-center gap-1"
              >
                <div className="flex items-center gap-2 pl-1 pr-3">
                  <LogoMark />
                  <span className="font-display text-sm font-semibold tracking-tight text-ink">
                    {profile.firstName}
                  </span>
                </div>

                <span className="h-6 w-px bg-line" />

                <div className="flex items-center px-1">
                  {nav.map((n) => {
                    const isActive = active === n.href.slice(1)
                    return (
                      <a
                        key={n.href}
                        href={n.href}
                        className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                          isActive ? 'text-accent-deep' : 'text-ink-soft hover:text-ink'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full border border-accent/30 bg-accent/15"
                          />
                        )}
                        {n.label}
                      </a>
                    )
                  })}
                </div>

                <span className="h-6 w-px bg-line" />

                <div className="flex items-center gap-2 pl-2 pr-1">
                  <Magnetic strength={0.3}>
                    <a href="#contact" className="btn-primary px-4 py-2 text-sm">
                      Let’s talk <ArrowUpRight size={15} />
                    </a>
                  </Magnetic>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* ── Mobile compact island ── */}
        <nav style={glassShadow} className={`${glass} flex w-full max-w-sm items-center justify-between py-1.5 pl-2 pr-1.5 md:hidden`}>
          <Specular />
          <div className="relative flex items-center gap-2">
            <LogoMark />
            <span className="font-display text-sm font-semibold text-ink">{activeLabel}</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="relative flex h-9 items-center rounded-full bg-ink px-4 text-sm font-medium text-bg"
          >
            Menu
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile fullscreen menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-px flex h-20 items-center justify-between">
              <span className="font-display text-sm font-semibold">{profile.shortName}</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <div className="container-px mt-6 flex flex-col">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, ease }}
                  className="flex items-center justify-between border-b border-line py-5 font-display text-3xl text-ink"
                >
                  {n.label}
                  <span className="text-sm text-ink-faint">0{i + 1}</span>
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-8">
                Let’s talk <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
