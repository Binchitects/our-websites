/** The owl as a single line: the A of Arena and its two eyes, for the closing spread and the 404. */
import { useLang } from '@/lib/i18n'

export function EyeLine({ className }: { className?: string }) {
  const fa = useLang() === 'fa'

  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      fill="none"
      role="img"
      aria-label={fa ? 'جغد Farzan، حرف A با دو چشم' : 'The Farzan owl: the letter A with two eyes'}
    >
      <path
        d="M30 214 L128 36 Q136 22 152 22 L168 22 Q184 22 192 36 L290 214 L252 214 Q240 214 233 201 L160 70 L87 201 Q80 214 68 214 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="122" cy="148" r="38" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="198" cy="148" r="38" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="125" cy="150" r="22" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      <circle cx="195" cy="150" r="22" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
      <circle cx="126" cy="151" r="11" fill="currentColor" opacity="0.9" />
      <circle cx="194" cy="151" r="11" fill="currentColor" opacity="0.9" />
      <circle cx="132" cy="143" r="3.6" fill="var(--paper)" opacity="0.9" />
      <circle cx="200" cy="143" r="3.6" fill="var(--paper)" opacity="0.9" />
      <path d="M160 188 L150 177 Q160 173 170 177 Z" fill="currentColor" opacity="0.85" />
    </svg>
  )
}
