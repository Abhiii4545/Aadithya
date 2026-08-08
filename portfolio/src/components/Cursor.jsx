import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Custom cursor: a springy ring that grows on interactive elements and
// morphs into a labelled pill over elements with a [data-cursor] attribute.
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    // Only enable on fine pointers (desktop)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    document.documentElement.classList.add('has-custom-cursor')

    let scheduled = false
    let lastTarget = null
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      lastTarget = e.target
      // throttle the (relatively expensive) DOM lookup to one per frame
      if (scheduled) return
      scheduled = true
      requestAnimationFrame(() => {
        scheduled = false
        const t = lastTarget
        const labelEl = t?.closest?.('[data-cursor]')
        const interactive = t?.closest?.('a, button, [data-hover]')
        const nextLabel = labelEl ? labelEl.getAttribute('data-cursor') : ''
        const nextHover = !!interactive || !!labelEl
        // only re-render when something actually changed
        setLabel((p) => (p === nextLabel ? p : nextLabel))
        setHover((p) => (p === nextHover ? p : nextHover))
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [x, y])

  const size = label ? 74 : hover ? 46 : 26

  return (
    <>
      <motion.div style={{ x: ringX, y: ringY }} className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block">
        <motion.div
          animate={{ width: size, height: size, backgroundColor: label ? 'rgba(161,98,7,0.95)' : 'rgba(161,98,7,0)' }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-soft/70"
        >
          {label && (
            <span className="grid h-full w-full place-items-center text-[11px] font-medium uppercase tracking-wide text-white">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>

      {!label && (
        <motion.div
          style={{ x: dotX, y: dotY }}
          className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
        >
          <div className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft" />
        </motion.div>
      )}
    </>
  )
}
