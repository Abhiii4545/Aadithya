import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Cycles through words with a vertical slide — a live, dynamic headline.
export default function RotatingText({ items, interval = 2600, className = '' }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items.length, interval])

  return (
    <span className="relative inline-block overflow-hidden pb-[0.12em] align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-110%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`inline-block ${className}`}
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
