import { useLang } from '@/lib/i18n'

/**
 * The seal of Farzan: an owl drawn as an engraving. A dial of ticks, a line of
 * type around the rim, a lens diaphragm, and the two eyes of the owl set in the
 * A of Arena, each iris cut in fine radial lines. Twelve major ticks carry the
 * spectrum, so the instrument reads as a colour dial and not a monochrome one.
 */
const round = (value: number) => Math.round(value * 100) / 100

export function FarzanSeal({ className }: { className?: string }) {
  const fa = useLang() === 'fa'
  const irisId = 'farzan-seal-iris'
    const topPath = 'farzan-seal-top'
  const bottomPath = 'farzan-seal-bottom'

  const BANDS = ['--c-iris', '--c-cyan', '--c-teal', '--c-violet', '--c-amber', '--c-rose']

  const dialTicks = Array.from({ length: 180 }, (_, index) => {
    const angle = (index * 2 * Math.PI) / 180
    const major = index % 15 === 0
    const band = BANDS[(index / 15) % BANDS.length]
    const inner = major ? 288 : 294
    return (
      <line
        key={index}
        x1={round(320 + inner * Math.cos(angle))}
        y1={round(320 + inner * Math.sin(angle))}
        x2={round(320 + 301 * Math.cos(angle))}
        y2={round(320 + 301 * Math.sin(angle))}
        stroke={major ? `var(${band})` : 'var(--ink)'}
        strokeWidth={major ? 1.7 : 0.5}
        opacity={major ? 1 : 0.45}
      />
    )
  })

  const innerTicks = Array.from({ length: 60 }, (_, index) => {
    const angle = (index * 6 * Math.PI) / 180
    return (
      <line
        key={index}
        x1={round(320 + 236 * Math.cos(angle))}
        y1={round(320 + 236 * Math.sin(angle))}
        x2={round(320 + 242 * Math.cos(angle))}
        y2={round(320 + 242 * Math.sin(angle))}
        stroke="var(--ink)"
        strokeWidth="0.5"
        opacity="0.38"
      />
    )
  })

  const diaphragm = Array.from({ length: 96 }, (_, index) => {
    const angle = (index * 3.75 * Math.PI) / 180
    const inner = index % 2 === 0 ? 178 : 188
    return (
      <line
        key={index}
        x1={round(320 + inner * Math.cos(angle))}
        y1={round(320 + inner * Math.sin(angle))}
        x2={round(320 + 230 * Math.cos(angle))}
        y2={round(320 + 230 * Math.sin(angle))}
        stroke="var(--ink)"
        strokeWidth={index % 8 === 0 ? 0.8 : 0.45}
        opacity={index % 8 === 0 ? 0.35 : 0.18}
      />
    )
  })

  /* One eye's iris in the A's own space (1024 units): 90 fine radial lines. */
  const irisLines = (cx: number, cy: number) =>
    Array.from({ length: 90 }, (_, index) => {
      const angle = (index * 4 * Math.PI) / 180
      const inner = index % 3 === 0 ? 40 : 46
      const outer = index % 5 === 0 ? 76 : 71
      const light = index % 5 === 0
      return (
        <line
          key={index}
          x1={round(cx + inner * Math.cos(angle))}
          y1={round(cy + inner * Math.sin(angle))}
          x2={round(cx + outer * Math.cos(angle))}
          y2={round(cy + outer * Math.sin(angle))}
          stroke={light ? '#fff4c2' : '#7a3a05'}
          strokeWidth={light ? 2.6 : 1.8}
          opacity={light ? 0.6 : 0.4}
        />
      )
    })

  return (
    <svg
      viewBox="0 0 640 640"
      className={className}
      role="img"
      aria-label={fa ? "مهر Farzan: جغدی در حرف A با آیریس‌هایی از خطوط شعاعی ظریف، در میان یک صفحهٔ مدرج" : "The seal of Farzan: an owl in the letter A, its irises cut in fine radial lines, surrounded by a graduated dial"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={irisId} cx="0.42" cy="0.32" r="0.9">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.55" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#b45309" />
        </radialGradient>
        <path id={topPath} d="M 64 320 A 256 256 0 0 1 576 320" fill="none" />
        <path id={bottomPath} d="M 64 320 A 256 256 0 0 0 576 320" fill="none" />
      </defs>

      {/* The dial: outer rim, ticks, and the instrument's type. */}
      <circle cx="320" cy="320" r="310" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
      <circle cx="320" cy="320" r="302" fill="none" stroke="var(--ink)" strokeWidth="0.45" opacity="0.6" />
      <g>{dialTicks}</g>
      <circle
        cx="320"
        cy="320"
        r="282"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.5"
        strokeDasharray="1 7"
        opacity="0.45"
      />
      <text
        fontFamily="IBM Plex Mono, monospace"
        fontSize="10.6"
        letterSpacing="3.1"
        fill="var(--ink)"
      >
        <textPath href={`#${topPath}`} startOffset="50%" textAnchor="middle">
          FARZAN ARENA · THE WISE ONE
        </textPath>
      </text>
      <text
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9"
        letterSpacing="2.6"
        fill="var(--muted)"
      >
        <textPath href={`#${bottomPath}`} startOffset="50%" textAnchor="middle">
          SELF-HOSTED AI · BINCHITECTS · V8.9
        </textPath>
      </text>

      {/* The lens: an inner graduated ring and the diaphragm. */}
      <circle cx="320" cy="320" r="244" fill="none" stroke="var(--ink)" strokeWidth="0.7" opacity="0.7" />
      <g>{innerTicks}</g>
      <g>{diaphragm}</g>
      <circle cx="320" cy="320" r="168" fill="none" stroke="var(--ink)" strokeWidth="0.5" opacity="0.3" />

      {/* Registration marks and the instrument's coordinates. */}
      <g stroke="var(--ink)" strokeWidth="0.6" opacity="0.55">
        <line x1="14" y1="320" x2="48" y2="320" />
        <line x1="592" y1="320" x2="626" y2="320" />
        <line x1="320" y1="14" x2="320" y2="48" />
        <line x1="320" y1="592" x2="320" y2="626" />
        <line x1="58" y1="92" x2="86" y2="120" />
        <line x1="582" y1="92" x2="554" y2="120" />
        <line x1="58" y1="548" x2="86" y2="520" />
        <line x1="582" y1="548" x2="554" y2="520" />
      </g>

      <text x="26" y="32" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="2.4" fill="var(--muted)">
        FIG. 01
      </text>
      <text x="614" y="32" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="2.4" fill="var(--muted)">
        THE WISE ONE
      </text>

      {/* The owl: the A of Arena, two eyes and a beak, engraved. */}
      <g transform="translate(320 322) scale(0.4) translate(-512 -497)">
        <path
          d="M160 790 L428 238 Q446 204 482 204 L542 204 Q578 204 596 238 L864 790 L748 790 Q724 790 710 764 L512 352 L314 764 Q300 790 276 790 Z"
          fill="var(--paper-raised)"
          stroke="var(--ink)"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M214 750 L432 296 Q444 268 472 268 L552 268 Q580 268 592 296 L810 750"
          fill="none"
          stroke="var(--c-iris)"
          strokeWidth="5"
          opacity="0.75"
        />
        {[392, 632].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="556" r="132" fill="var(--paper)" stroke="var(--ink)" strokeWidth="7" />
            <circle cx={cx} cy="556" r="112" fill="none" stroke="var(--ink)" strokeWidth="1.5" opacity="0.3" />
            <circle cx={cx + 8} cy="560" r="76" fill={`url(#${irisId})`} />
            {irisLines(cx + 8, 560)}
            <circle cx={cx + 8} cy="560" r="76" fill="none" stroke="var(--ink)" strokeWidth="3" opacity="0.6" />
            <circle cx={cx + 12} cy="562" r="36" fill="#0b1720" />
            <circle cx={cx + 34} cy="534" r="15" fill="#ffffff" />
          </g>
        ))}
        <path d="M512 640 L476 600 Q512 584 548 600 Z" fill="#f59e0b" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      </g>

      <g stroke="var(--ink)" strokeWidth="0.5" opacity="0.4">
        <line x1="150" y1="320" x2="100" y2="320" />
        <line x1="490" y1="320" x2="540" y2="320" />
        <line x1="320" y1="190" x2="320" y2="150" />
      </g>

      <text
        x="320"
        y="492"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.4"
        letterSpacing="3.4"
        fill="var(--muted)"
      >
        ON YOUR HARDWARE · IN YOUR NETWORK
      </text>
      <text x="26" y="616" fontFamily="IBM Plex Mono, monospace" fontSize="7.4" letterSpacing="2.2" fill="var(--muted)">
        SELF-HOSTED
      </text>
      <text x="614" y="616" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7.4" letterSpacing="2.2" fill="var(--muted)">
        BINCHITECTS
      </text>
    </svg>
  )
}

/** The seal in its printed plate, with the figure's title and a vertical caption. */
export function FarzanSealFigure() {
  const fa = useLang() === 'fa'

  return (
    <figure className="eye-plate">
      <div className="eye-figure">
        <FarzanSeal className="eye-svg" />
      </div>
      <figcaption className="eye-caption">
        <span>{fa ? 'شکل ۰۱' : 'FIG. 01'}</span>
        <span>{fa ? 'مهر Farzan · جغد دانا' : 'the seal of farzan · the wise one'}</span>
      </figcaption>
    </figure>
  )
}
