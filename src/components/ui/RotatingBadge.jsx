import { ArrowDown } from 'lucide-react'

// Circular looping text badge with a centered icon.
export default function RotatingBadge({ text = 'OPEN TO WORK • AVAILABLE 2026 • ', size = 116 }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full animate-[spin_16s_linear_infinite]"
      >
        <defs>
          <path
            id="badgeCircle"
            d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
            fill="none"
          />
        </defs>
        <text className="fill-ink-soft" style={{ fontSize: '8.2px', letterSpacing: '0.14em' }}>
          <textPath href="#badgeCircle" startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-bg/70 text-accent-soft backdrop-blur-sm">
          <ArrowDown size={18} />
        </span>
      </div>
    </div>
  )
}
