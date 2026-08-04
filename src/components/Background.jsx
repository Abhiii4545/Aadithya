import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Ambient dark background: layered radial glows, a glow that trails the
// cursor, plus a fixed grain overlay.
export default function Background() {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const gx = useSpring(x, { stiffness: 60, damping: 20, mass: 1 })
  const gy = useSpring(y, { stiffness: 60, damping: 20, mass: 1 })

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e) => {
      x.set(e.clientX - 250)
      y.set(e.clientY - 250)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-[120px] animate-pulse-glow"
          style={{ background: 'radial-gradient(closest-side, rgba(234,179,8,0.5), transparent)' }}
        />
        <div
          className="absolute top-[38%] -right-40 h-[480px] w-[480px] rounded-full opacity-45 blur-[120px]"
          style={{ background: 'radial-gradient(closest-side, rgba(249,115,22,0.35), transparent)' }}
        />
        <div
          className="absolute bottom-0 -left-40 h-[460px] w-[460px] rounded-full opacity-45 blur-[120px]"
          style={{ background: 'radial-gradient(closest-side, rgba(251,191,36,0.42), transparent)' }}
        />

        {/* cursor-trailing glow */}
        <motion.div
          style={{ x: gx, y: gy }}
          className="absolute left-0 top-0 hidden h-[500px] w-[500px] rounded-full opacity-[0.25] blur-[120px] md:block"
        >
          <div
            className="h-full w-full rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(234,179,8,0.6), transparent)' }}
          />
        </motion.div>

        <div
          className="absolute inset-0 opacity-[0.6]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
          }}
        />
      </div>
      <div className="grain" />
    </>
  )
}
