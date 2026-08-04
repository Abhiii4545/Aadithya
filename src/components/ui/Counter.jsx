import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Parse a stat string into an animatable number + prefix/suffix.
// "1,000+" -> {prefix:'', num:1000, suffix:'+', comma:true}
// "Top 20" -> {prefix:'Top ', num:20, suffix:''}
// "8.33"   -> {prefix:'', num:8.33, suffix:'', decimals:2}
function parse(value) {
  const m = String(value).match(/^(\D*)([\d.,]+)(.*)$/s)
  if (!m) return { prefix: value, num: null, suffix: '', decimals: 0, comma: false }
  const raw = m[2]
  return {
    prefix: m[1],
    num: parseFloat(raw.replace(/,/g, '')),
    suffix: m[3],
    decimals: raw.includes('.') ? raw.split('.')[1].length : 0,
    comma: raw.includes(','),
  }
}

export default function Counter({ value, className = '' }) {
  const { prefix, num, suffix, decimals, comma } = parse(value)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [text, setText] = useState(num === null ? value : `${prefix}0${suffix}`)

  useEffect(() => {
    if (num === null || !inView) return
    const controls = animate(0, num, {
      duration: 1.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        let s = decimals ? v.toFixed(decimals) : String(Math.round(v))
        if (comma) s = Number(s).toLocaleString('en-US')
        setText(`${prefix}${s}${suffix}`)
      },
    })
    return () => controls.stop()
  }, [inView, num, prefix, suffix, decimals, comma])

  return (
    <span ref={ref} className={className}>
      {num === null ? value : text}
    </span>
  )
}
