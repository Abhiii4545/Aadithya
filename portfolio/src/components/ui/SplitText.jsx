import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Word-by-word masked reveal that triggers when scrolled into view.
export default function SplitText({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.055,
  once = true,
}) {
  const words = String(text).split(' ')
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: '115%' }}
            whileInView={{ y: 0 }}
            viewport={{ once, margin: '-60px' }}
            transition={{ duration: 0.72, ease, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
