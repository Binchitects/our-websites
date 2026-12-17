/**
 * The Farzan mark: the A of Arena with an owl's eyes open in it. A navy
 * rounded square, a teal A, two white eyes with amber irises, and a small beak
 * between them. The owl is the wise one; farzan means wise in Persian. The
 * badge carries its own colours so it reads the same on paper and on carbon.
 */
export function FarzanGlyph({
  className,
  label = 'The mark of Farzan Arena',
}: {
  className?: string
  label?: string
}) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="fg-bg" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#12304a" />
          <stop offset="1" stopColor="#06131f" />
        </linearGradient>
        <linearGradient id="fg-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="0.55" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#0d8075" />
        </linearGradient>
        <linearGradient id="fg-white" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3eef0" />
        </linearGradient>
        <radialGradient id="fg-iris" cx="0.42" cy="0.32" r="0.9">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.55" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#b45309" />
        </radialGradient>
      </defs>
      <rect x="72" y="72" width="880" height="880" rx="230" fill="url(#fg-bg)" />
      <path
        d="M160 790 L428 238 Q446 204 482 204 L542 204 Q578 204 596 238 L864 790 L748 790 Q724 790 710 764 L512 352 L314 764 Q300 790 276 790 Z"
        fill="url(#fg-a)"
      />
      <circle cx="392" cy="556" r="132" fill="url(#fg-white)" />
      <circle cx="632" cy="556" r="132" fill="url(#fg-white)" />
      <circle cx="400" cy="560" r="76" fill="url(#fg-iris)" />
      <circle cx="624" cy="560" r="76" fill="url(#fg-iris)" />
      <circle cx="404" cy="562" r="36" fill="#0b1720" />
      <circle cx="620" cy="562" r="36" fill="#0b1720" />
      <circle cx="426" cy="534" r="15" fill="#ffffff" />
      <circle cx="642" cy="534" r="15" fill="#ffffff" />
      <path d="M512 640 L476 600 Q512 584 548 600 Z" fill="#f59e0b" />
    </svg>
  )
}
