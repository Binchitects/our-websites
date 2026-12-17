import { Link } from '@/components/ui/LocalLink'
import { LangSwitch } from '@/components/ui/LangSwitch'
import { Logo } from '@/components/Logo'
import { Spectrum } from '@/components/ui/Spectrum'
import { FOOTER_COLUMNS, SITE } from '@/lib/site'
import { useLang } from '@/lib/i18n'

/** The colophon: where the report ends, and what it was set in. */
export function SiteFooter() {
  const lang = useLang()
  const fa = lang === 'fa'

  return (
    <footer className="footer">
      <div className="shell">
        <Spectrum className="footer-spectrum" />
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-about">
              {fa ? (
                <>
                  <strong>یک پروژهٔ Binchitects.</strong> عامل کدنویسی متن‌باز برای ترمینال و IDE. با Farzan Arena
                  یا هر مدلی که انتخاب کنید کار می‌کند.
                </>
              ) : (
                <>
                  <strong>A Binchitects project.</strong> The open-source coding agent for the terminal and an
                  IDE. It works with Farzan Arena or any model you choose.
                </>
              )}
            </p>
            <p className="dateline" style={{ marginTop: '18px' }}>
              <span className="dateline-strong">v{SITE.version}</span>
              <span className="dot-sep">/</span>
              <span>MIT</span>
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3>{fa ? (column.titleFa ?? column.title) : column.title}</h3>
              <ul>
                {column.links.map((link) => {
                  const label = fa ? link.labelFa : link.label
                  return (
                    <li key={link.label}>
                      {'external' in link && link.external ? (
                        <a href={link.href} target="_blank" rel="noreferrer noopener">
                          {label} ↗
                        </a>
                      ) : (
                        <Link to={link.href}>{label}</Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-colophon">
          <span>© {new Date().getFullYear()} Binchitects {fa ? 'و مشارکت‌کنندگان' : 'and contributors'}</span>
          <span>{fa ? 'با Archivo و IBM Plex و وزیرمتن' : 'Set in Archivo, IBM Plex and Vazirmatn'}</span>
          <span>{fa ? 'برنامه‌ای واحد، نوشته‌شده با Rust' : 'One program, written in Rust'}</span>
          <span>
            {fa ? 'متن‌باز از ' : 'Open source by '}
            <a href={SITE.org} target="_blank" rel="noreferrer noopener">
              Binchitects
            </a>
          </span>
          <span>
            <a href={SITE.github} target="_blank" rel="noreferrer noopener">
              {fa ? 'کد منبع ↗' : 'Source ↗'}
            </a>
          </span>
          <LangSwitch className="footer-lang" />
        </div>

        <p className="footer-word" aria-hidden>
          Code Arena<span className="period">.</span>
        </p>
      </div>
    </footer>
  )
}
