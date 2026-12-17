import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { CtaBand } from '@/components/ui/CtaBand'
import { usePageSeo } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

const PLATFORMS: [string, string, string][] = [
  ['Linux', 'x64 · Arm64', 'linux-x64, linux-arm64'],
  ['Linux, static', 'x64 · Arm64', 'linux-x64-static, linux-arm64-static'],
  ['macOS', 'Apple silicon · Intel', 'osx-arm64, osx-x64'],
  ['Windows', 'x64 · Arm64', 'win-x64, win-arm64'],
]

export function Install() {
  usePageSeo('/install')
  const { fa, t } = useT()

  return (
    <>
      <ArticleOpener
        section={t('Install', 'نصب')}
        title={<>{fa ? 'یک خط،' : 'One line,'}<br /><em>{fa ? 'بدون دسترسی مدیر.' : 'no admin rights.'}</em></>}
        standfirst={t(
          'The installer downloads the latest release, checks it against the release’s SHA-256 list and installs into your home folder. Run it again to replace the program with a newer one.',
          'نصب‌کننده آخرین انتشار را می‌گیرد، با فهرست SHA-256 آن بررسی می‌کند و در پوشهٔ خانگی شما نصب می‌کند. دوباره اجرایش کنید تا برنامه با نسخهٔ جدیدتر جایگزین شود.',
        )}
        actions={[
          { label: t('All releases', 'همهٔ انتشارها'), href: SITE.releases, external: true, solid: true },
          { label: t('Source', 'کد منبع'), href: SITE.github, external: true },
        ]}
        aside={
          <>
            <p className="micro micro-ink">{t('Latest release', 'آخرین انتشار')}</p>
            <ul className="mini-list" style={{ marginTop: '10px' }}>
              <li>v{SITE.version}</li>
              <li>{t('MIT licence', 'مجوز MIT')}</li>
              <li>{t('Linux, macOS, Windows', 'Linux، macOS، Windows')}</li>
            </ul>
          </>
        }
      />

      <Chapter number="01" label={t('Install', 'نصب')}>
        <ChapterHead title={fa ? 'روی سیستم شما.' : 'On your system.'} standfirst={t('Programs go to ~/.code-arena/bin on Linux and macOS and to %LOCALAPPDATA%\\Programs\\code-arena on Windows, which is added to your PATH.', 'برنامه در Linux و macOS به ~/.code-arena/bin و در Windows به %LOCALAPPDATA%\\Programs\\code-arena می‌رود که به PATH افزوده می‌شود.')} />
        <div className="spread spread-start" dir="ltr">
          <CodeBlock label="linux · macos" code={`$ curl -fsSL ${SITE.installSh} | sh`} />
          <CodeBlock label="windows · powershell" code={`$ irm ${SITE.installPs1} | iex`} />
        </div>
        <div className="table-scroll mt-l">
          <table className="table">
            <caption className="sr-only">{t('Release builds by system', 'ساخت‌های انتشار به تفکیک سیستم')}</caption>
            <thead>
              <tr>
                <th scope="col">{t('System', 'سیستم')}</th>
                <th scope="col">{t('Processor', 'پردازنده')}</th>
                <th scope="col">{t('Release asset', 'فایل انتشار')}</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORMS.map(([system, cpu, asset]) => (
                <tr key={system}>
                  <td>{system}</td>
                  <td>{cpu}</td>
                  <td dir="ltr"><code>{asset}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note mt-s">
          {t(
            'The standard Linux build needs glibc 2.35 or later for the native window. On musl or older glibc use the static build, whose IDE opens in a browser.',
            'ساخت استاندارد Linux برای پنجرهٔ بومی به glibc نسخهٔ ۲.۳۵ یا بالاتر نیاز دارد. روی musl یا glibc قدیمی‌تر از ساخت ایستا استفاده کنید که IDE آن در مرورگر باز می‌شود.',
          )}
        </p>
      </Chapter>

      <Chapter number="02" label={t('First run', 'اجرای اول')}>
        <ChapterHead title={fa ? 'وارد شوید و بپرسید.' : 'Sign in and ask.'} standfirst={t('Use your Farzan Arena, or a provider of your own. Both take one command.', 'از Farzan Arena خودتان یا ارائه‌دهندهٔ خودتان استفاده کنید. هر دو یک فرمان است.')} />
        <div dir="ltr">
          <CodeBlock
            label="first run"
            code={`$ code-arena login --url https://arena.internal   # asks for your API key
$ code-arena models        # the models your key may use
$ code-arena doctor        # what this Arena has, and what the folder brings
$ cd your-project && code-arena
$ code-arena -p "list the TODOs in src/"
$ code-arena ide           # the native window
$ code-arena import        # what VS Code, VSCodium or Cursor would bring over`}
          />
        </div>
      </Chapter>

      <Chapter number="03" label={t('Control', 'کنترل')}>
        <ChapterHead title={fa ? 'نسخه، آینه و به‌روزرسانی.' : 'Versions, mirrors and updates.'} standfirst={t('A few settings an admin or a careful developer will want.', 'چند تنظیم که یک مدیر یا یک توسعه‌دهندهٔ محتاط می‌خواهد.')} />
        <div className="spread spread-start" dir="ltr">
          <CodeBlock
            label={t('installer settings', 'تنظیمات نصب‌کننده')}
            code={`CODE_ARENA_VERSION=1.6.0     # pin or downgrade
CODE_ARENA_INSTALL_DIR=...   # somewhere else
CODE_ARENA_STATIC=1          # the static Linux build
CODE_ARENA_MIRROR=https://mirror.internal/code-arena`}
          />
          <CodeBlock
            label={t('updates', 'به‌روزرسانی')}
            code={`$ code-arena update --check
$ code-arena update
# settings: update.check, update.github, update.arena`}
          />
        </div>
        <p className="note mt-s">
          {t(
            'Once a day it asks your Arena, or if there is none that serves builds, github.com. The request carries no key, Arena address or version. Nothing installs until you click Update. Each source can be switched off.',
            'روزی یک‌بار از Arena شما می‌پرسد، یا اگر Arena‌ای که نسخه سرو کند نباشد، از github.com. درخواست کلید، نشانی Arena یا نسخه‌ای نمی‌فرستد. تا کلیک نکنید چیزی نصب نمی‌شود. هر منبع را می‌توان خاموش کرد.',
          )}
        </p>
        <p className="note mt-s">
          <strong>{t('Trust.', 'اعتماد.')}</strong>{' '}
          {t(
            'Releases carry a SHA-256 list, which catches a corrupt download but not a replaced one. They are not signed yet, the Windows program is not Authenticode-signed and the macOS program is not notarised. Expect a warning on first run, and download only from this project’s releases.',
            'انتشارها فهرست SHA-256 دارند که دانلود خراب را تشخیص می‌دهد اما جایگزینی را نه. هنوز امضا نشده‌اند، برنامهٔ Windows امضای Authenticode ندارد و برنامهٔ macOS notarize نشده است. در اجرای اول هشدار انتظار داشته باشید و فقط از انتشارهای همین پروژه دانلود کنید.',
          )}
        </p>
      </Chapter>

      <Chapter number="04" label={t('Build it', 'ساخت از منبع')}>
        <ChapterHead title={fa ? 'یا خودتان بسازیدش.' : 'Or build it yourself.'} standfirst={t('Everything builds inside a build image; nothing is needed on the host but Docker.', 'همه‌چیز داخل یک ایمیج ساخت build می‌شود؛ روی میزبان فقط Docker لازم است.')} />
        <div dir="ltr">
          <CodeBlock
            label="from source"
            code={`$ git clone ${SITE.github}
$ cd code-arena
$ docker build -t code-arena-builder docker/builder
$ scripts/in-builder.sh make ci     # format check, clippy, tests
$ scripts/in-builder.sh make dist   # a static Linux binary in dist/`}
          />
        </div>
      </Chapter>
      <CtaBand />
    </>
  )
}
