import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/ui/LocalLink'

import { EyeLine } from '@/components/ui/Eye'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

/** The closing spread: one teal page, one statement, one owl. */
export function CtaBand() {
  const { fa, t } = useT()

  return (
    <section className="closing">
      <div className="shell closing-inner">
        <div>
          <div className="closing-meta" style={{ marginTop: 0, marginBottom: '22px' }}>
            <span>{t('Next step', 'قدم بعدی')}</span>
            <span>/</span>
            <span>Binchitects</span>
          </div>
          <h2>{fa ? (<>یک خط نصب. <em>یک نشست.</em></>) : (<>One line to install. <em>One session to judge.</em></>)}</h2>
          <p>
            {t(
              'Install it, point it at a small task in a repository you know, and read what it plans before it edits. Everything it does is in the session, and every step can be undone.',
              'نصبش کنید، روی کار کوچکی در مخزنی که می‌شناسید بگذارید و پیش از ویرایش، برنامه‌اش را بخوانید. هرچه می‌کند در نشست است و هر گام بازگشت‌پذیر.',
            )}
          </p>
          <div className="closing-actions">
            <Link to="/install" className="btn btn-solid">
              {t('Install Code Arena', 'نصب Code Arena')}
              <ArrowRight size={14} aria-hidden />
            </Link>
            <a href={SITE.github} target="_blank" rel="noreferrer noopener" className="btn btn-outline">
              {t('Source on GitHub', 'کد منبع در GitHub')}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
          <div className="closing-meta">
            <span>MIT</span>
            <span>·</span>
            <span>Linux · macOS · Windows</span>
            <span>·</span>
            <span>{t('Your model, or Farzan Arena’s', 'مدل شما، یا مدل Farzan Arena')}</span>
            <span>·</span>
            <span>{t('A Binchitects project', 'یک پروژهٔ Binchitects')}</span>
          </div>
        </div>
        <div className="closing-figure">
          <EyeLine />
          <p className="micro" style={{ color: 'rgba(238,241,234,0.55)', marginTop: '10px' }}>
            {t('Fig. 09 — the owl in the A', 'شکل ۰۹ — جغد در حرف A')}
          </p>
        </div>
      </div>
    </section>
  )
}
