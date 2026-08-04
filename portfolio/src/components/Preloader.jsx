import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrambleText from './ui/ScrambleText'

// Real-time intro sequence: a count to 100 then a frost-blur dissolve.
export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    const dur = 2200
    const ease = (t) => 1 - Math.pow(1 - t, 3)
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur)
      setProgress(Math.round(ease(t) * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 420)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (done) document.body.style.overflow = ''
  }, [done])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
          exit={{ opacity: 0, filter: 'blur(24px)', scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
        >
          {/* aurora wash */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(600px circle at 50% 40%, rgba(45,212,191,0.14), transparent 60%), radial-gradient(500px circle at 60% 60%, rgba(232,121,249,0.10), transparent 60%)',
            }}
          />
          <div className="relative flex flex-col items-center">
            <ScrambleText
              text="INITIALIZING SYSTEMS"
              trigger="mount"
              duration={1400}
              className="mb-8 font-mono text-xs uppercase tracking-[0.4em] text-ink-soft"
            />
            <div className="iridescent font-display text-7xl font-bold tabular-nums sm:text-8xl">
              {String(progress).padStart(3, '0')}
            </div>
            <div className="mt-8 h-px w-56 overflow-hidden bg-ink/10 sm:w-72">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-accent-soft via-accent to-accent-alt"
                style={{ scaleX: progress / 100 }}
              />
            </div>
            <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">
              Aadithya Moravineni · Portfolio
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
