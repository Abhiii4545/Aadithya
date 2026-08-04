// Giant infinite-looping headline strip. Alternating filled / outlined words,
// pauses on hover. Optionally links somewhere (CTA banner).
export default function LoopBanner({ items, href, reverse = false, className = '' }) {
  const seq = [...items, ...items, ...items, ...items]
  const Tag = href ? 'a' : 'div'

  return (
    <Tag
      href={href}
      className={`group relative z-10 block overflow-hidden border-y border-line py-7 sm:py-10 ${
        href ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="mask-fade-x flex">
        <div
          className={`flex shrink-0 items-center gap-8 pr-8 group-hover:[animation-play-state:paused] ${
            reverse ? 'animate-marquee-reverse' : 'animate-marquee'
          }`}
        >
          {seq.map((it, i) => (
            <span key={i} className="flex items-center gap-8">
              <span
                className={`font-display text-4xl font-semibold uppercase tracking-tight sm:text-6xl md:text-7xl ${
                  i % 2 === 0
                    ? 'text-ink transition-colors group-hover:text-accent-soft'
                    : 'text-transparent [-webkit-text-stroke:1px_rgba(15,23,42,0.22)]'
                }`}
              >
                {it}
              </span>
              <span className="text-2xl text-accent sm:text-4xl">✦</span>
            </span>
          ))}
        </div>
      </div>
    </Tag>
  )
}
