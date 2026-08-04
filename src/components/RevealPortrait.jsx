import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

// Visible duotone portrait that (a) tilts in 3D toward the cursor and
// (b) reveals its full-colour self through a spotlight that follows the pointer.
export default function RevealPortrait({ src = '/reveal.jpg', alt = '' }) {
  const ref = useRef(null)
  const [coarse, setCoarse] = useState(false)
  const [hover, setHover] = useState(false)

  // spotlight
  const px = useMotionValue(180)
  const py = useMotionValue(220)
  const r = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 350, damping: 30 })
  const spy = useSpring(py, { stiffness: 350, damping: 30 })
  const sr = useSpring(r, { stiffness: 170, damping: 22 })
  const rOuter = useTransform(sr, (v) => v + 90)
  const mask = useMotionTemplate`radial-gradient(circle at ${spx}px ${spy}px, #000 0px, #000 ${sr}px, transparent ${rOuter}px)`

  // 3D tilt
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const rotY = useSpring(useTransform(nx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 15 })
  const rotX = useSpring(useTransform(ny, [-0.5, 0.5], [9, -9]), { stiffness: 150, damping: 15 })

  useEffect(() => {
    setCoarse(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const lx = e.clientX - rect.left
    const ly = e.clientY - rect.top
    px.set(lx)
    py.set(ly)
    r.set(165)
    nx.set(lx / rect.width - 0.5)
    ny.set(ly / rect.height - 0.5)
  }
  const onEnter = () => {
    setHover(true)
    r.set(165)
  }
  const onLeave = () => {
    setHover(false)
    r.set(0)
    nx.set(0)
    ny.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      data-cursor="Reveal"
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
      className="group relative h-full w-full [transform-style:preserve-3d]"
    >
      {/* rotating aurora halo */}
      <div
        className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.1rem] opacity-60 blur-2xl animate-[spin_9s_linear_infinite]"
        style={{ background: 'conic-gradient(from 0deg, #eab308, #f59e0b, #ea580c, #fde047, #eab308)' }}
      />

      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-ink/10 bg-bg-card">
        {coarse ? (
          <img src={src} alt={alt} className="h-full w-full object-cover object-center" />
        ) : (
          <>
            {/* visible duotone base */}
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-center grayscale-[0.5] brightness-[0.82] contrast-[1.05]"
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-55 mix-blend-color"
              style={{ background: 'linear-gradient(150deg, rgba(234,179,8,0.55), rgba(245,158,11,0.3) 55%, rgba(234,88,12,0.5))' }}
            />
            {/* full-colour spotlight reveal */}
            <motion.img
              src={src}
              alt={alt}
              style={{ WebkitMaskImage: mask, maskImage: mask, WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat' }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <motion.div
              aria-hidden
              style={{ left: spx, top: spy, width: rOuter, height: rOuter, opacity: hover ? 1 : 0 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-inset ring-white/60 transition-opacity duration-300"
            />
          </>
        )}

        {/* vignette + edge ring */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-ink/10" />

        {!coarse && (
          <div
            className={`chip pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-opacity duration-300 ${
              hover ? 'opacity-0' : 'opacity-100'
            }`}
          >
            Move to reveal
          </div>
        )}
      </div>
    </motion.div>
  )
}
