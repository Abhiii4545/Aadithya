import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile, nav } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ${
            scrolled
              ? 'border-b border-line bg-bg/70 backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent'
          }`}
        >
          <nav className="container-px flex h-16 items-center justify-between">
            <a href="#top" className="group flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-soft to-accent-deep text-sm font-bold text-white shadow-lg shadow-accent/20">
                {profile.initials}
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-ink">
                {profile.shortName}
              </span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {n.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              {profile.available && (
                <span className="flex items-center gap-2 text-xs text-ink-soft">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available
                </span>
              )}
              <a href="#contact" className="btn-primary text-sm">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink md:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-px flex h-16 items-center justify-between">
              <span className="font-display text-sm font-semibold">{profile.shortName}</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-line"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <div className="container-px mt-8 flex flex-col gap-2">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-line py-4 font-display text-2xl text-ink"
                >
                  {n.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-6">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
