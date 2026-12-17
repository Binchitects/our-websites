
import { Link } from '@/components/ui/LocalLink'
import { FarzanMark } from '@/components/brand/FarzanMark'
import { cn } from '@/lib/cn'
import { useLang } from '@/lib/i18n'

/**
 * The masthead mark: an eye drawn in ink, the word Farzan Graph in Archivo with an
 * iris-blue full stop, and the publisher's red-orange tag beneath.
 */
export function Logo({ className }: { className?: string }) {
  const fa = useLang() === 'fa'

  return (
    <Link to="/" className={cn('brand', className)}>
      <FarzanMark className="brand-mark" label="" />
      <span className="brand-text">
        <span className="brand-name">
          Code Arena<span className="period">.</span>
        </span>
        <span className="brand-sub">Binchitects</span>
      </span>
      <span className="sr-only">{fa ? 'خانه' : 'home'}</span>
    </Link>
  )
}
