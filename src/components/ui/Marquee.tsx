import { SunMark } from './SunMark'

const words = [
  'Seasonal produce',
  'French technique',
  'Low light',
  'Long lunches',
  'Considered wine',
  'Market-led menus',
]

export function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-cream/50 py-3"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((word) => (
              <span
                key={`${copy}-${word}`}
                className="flex items-center gap-4 px-5 text-[0.625rem] font-medium uppercase tracking-[0.22em] text-stone"
              >
                <SunMark className="h-3 w-3 text-gold" />
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
