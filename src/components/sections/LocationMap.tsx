import { MapPinIcon } from '../ui/icons'

export function LocationMap() {
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden border border-line bg-[#efe7da] sm:aspect-[16/9]"
      role="img"
      aria-label="Illustrative street map marking a fictional demo location in Old Town"
    >
      <svg
        viewBox="0 0 400 250"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="250" fill="#efe7da" />

        <rect x="246" y="150" width="112" height="72" fill="#dfe3d2" />
        <rect x="24" y="24" width="82" height="42" fill="#e5d8c5" />
        <rect x="126" y="24" width="54" height="42" fill="#e5d8c5" />
        <rect x="198" y="24" width="72" height="42" fill="#e5d8c5" />
        <rect x="196" y="92" width="74" height="34" fill="#e5d8c5" />
        <rect x="28" y="150" width="64" height="62" fill="#e5d8c5" />
        <rect x="118" y="150" width="92" height="62" fill="#e5d8c5" />

        <path
          d="M-20 224 C 60 206, 118 250, 196 236 S 330 196, 430 214"
          fill="none"
          stroke="#cfd9d2"
          strokeWidth="24"
        />

        <g stroke="#faf7f2" strokeWidth="14" strokeLinecap="round">
          <path d="M0 86 H400" />
          <path d="M0 140 H400" />
          <path d="M108 0 V250" />
          <path d="M284 0 V250" />
        </g>

        <g stroke="#faf7f2" strokeWidth="6" strokeLinecap="round" opacity="0.85">
          <path d="M0 54 H400" />
          <path d="M60 0 V250" />
          <path d="M184 0 V250" />
          <path d="M356 0 V250" />
          <path d="M0 198 H400" />
        </g>

        <path d="M-20 250 L 238 0" stroke="#faf7f2" strokeWidth="18" />
        <path
          d="M-20 250 L 238 0"
          stroke="#d8c6ad"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />

        <text
          x="22"
          y="18"
          fill="#8c7d69"
          fontSize="7"
          letterSpacing="2.2"
          fontFamily="Inter, sans-serif"
        >
          OLD TOWN
        </text>
        <text
          x="266"
          y="214"
          fill="#7d8a71"
          fontSize="6.5"
          letterSpacing="1.8"
          fontFamily="Inter, sans-serif"
        >
          THE SQUARE
        </text>
      </svg>

      <div className="absolute left-[52%] top-[47%] -translate-x-1/2 -translate-y-1/2">
        <span
          className="absolute -inset-6 rounded-full border border-burgundy/20"
          aria-hidden="true"
        />
        <span
          className="absolute -inset-3 rounded-full border border-burgundy/25"
          aria-hidden="true"
        />
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-ivory shadow-[0_12px_25px_-10px_rgba(109,31,43,0.8)]">
          <MapPinIcon className="h-5 w-5" />
        </span>
      </div>

      <span className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.5625rem] uppercase tracking-[0.16em] text-stone backdrop-blur-sm">
        Illustrative map — demo
      </span>
    </div>
  )
}
