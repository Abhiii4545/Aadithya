import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const GLYPHS = '01<>-_\\/[]{}=+*^?#ABCDEF§±≈∆'

// igloo-style letter scramble: characters decode left-to-right into the
// final string when the element scrolls into view.
export default function ScrambleText({
  text,
  as: Tag = 'span',
  className = '',
  duration = 1100,
  delay = 0,
  trigger = 'view', // 'view' | 'mount'
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [out, setOut] = useState(text)
  const started = useRef(false)

  useEffect(() => {
    const go = trigger === 'mount' || inView
    if (!go || started.current) return
    started.current = true

    const final = String(text)
    let raf
    const timeout = setTimeout(() => {
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration)
        let s = ''
        for (let i = 0; i < final.length; i++) {
          const ch = final[i]
          if (ch === ' ') {
            s += ' '
            continue
          }
          // each char resolves at a staggered threshold (left first)
          const threshold = (i / final.length) * 0.7
          if (t >= threshold + 0.3 || t >= 1) s += ch
          else if (t >= threshold) s += GLYPHS[(Math.random() * GLYPHS.length) | 0]
          else s += GLYPHS[(Math.random() * GLYPHS.length) | 0]
        }
        setOut(s)
        if (t < 1) raf = requestAnimationFrame(tick)
        else setOut(final)
      }
      raf = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(raf)
    }
  }, [inView, text, duration, delay, trigger])

  return (
    <Tag ref={ref} className={className}>
      {out}
    </Tag>
  )
}
