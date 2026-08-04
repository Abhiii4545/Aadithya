import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

// Card that tilts toward the cursor in 3D and carries a spotlight that
// follows the pointer. Robust: resets on leave, respects reduced motion via CSS.
export default function InteractiveCard({
  children,
  className = '',
  tilt = 7,
  glow = 'rgba(234,179,8,0.16)',
  ...rest
}) {
  const ref = useRef(null)
  const rmx = useMotionValue(0.5)
  const rmy = useMotionValue(0.5)
  const px = useMotionValue(-300)
  const py = useMotionValue(-300)

  const rotateX = useSpring(useTransform(rmy, [0, 1], [tilt, -tilt]), { stiffness: 150, damping: 15 })
  const rotateY = useSpring(useTransform(rmx, [0, 1], [-tilt, tilt]), { stiffness: 150, damping: 15 })
  const background = useMotionTemplate`radial-gradient(340px circle at ${px}px ${py}px, ${glow}, transparent 65%)`

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    rmx.set((e.clientX - r.left) / r.width)
    rmy.set((e.clientY - r.top) / r.height)
    px.set(e.clientX - r.left)
    py.set(e.clientY - r.top)
  }
  const onLeave = () => {
    rmx.set(0.5)
    rmy.set(0.5)
    px.set(-300)
    py.set(-300)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`relative ${className}`}
      {...rest}
    >
      <motion.div
        aria-hidden
        style={{ background }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      <div className="relative" style={{ transform: 'translateZ(40px)' }}>
        {children}
      </div>
    </motion.div>
  )
}
