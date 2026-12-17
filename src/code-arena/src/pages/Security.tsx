import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CtaBand } from '@/components/ui/CtaBand'
import { IndexList } from '@/components/ui/IndexList'
import { usePageSeo } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

export function Security() {
  usePageSeo('/security')
  const { fa, t } = useT()

  const modes: [string, string][] = [
    ['ask', t('The default. Asks before an edit or a command that is not already allowed.', 'پیش‌فرض. پیش از ویرایش یا فرمانی که از قبل مجاز نیست می‌پرسد.')],
    ['auto-edit', t('Edits files without asking; still asks before commands.', 'فایل‌ها را بدون پرسش ویرایش می‌کند؛ پیش از فرمان‌ها همچنان می‌پرسد.')],
    ['plan', t('Reads and plans only. No edits until you approve the plan.', 'فقط می‌خواند و برنامه می‌دهد. تا تأیید برنامه ویرایشی نیست.')],
    ['yolo', t('Does not ask. Use it only in a place you can throw away.', 'نمی‌پرسد. فقط در جایی که می‌توانید دورش بریزید استفاده کنید.')],
  ]

  const bounds = [
    { title: t('Allow and deny rules', 'قواعد مجاز و ممنوع'), desc: t('Rules such as run_shell(npm test*) are kept. Commands are matched whole and part by part. A project’s own settings can only deny, never allow.', 'قواعدی مثل run_shell(npm test*) نگه داشته می‌شوند. فرمان‌ها کامل و بخش‌به‌بخش تطبیق می‌یابند. تنظیمات خود پروژه فقط می‌تواند ممنوع کند، نه اجازه بدهد.') },
    { title: t('A command sandbox on Linux and macOS', 'سندباکس فرمان روی Linux و macOS'), desc: t('bubblewrap on Linux and sandbox-exec on macOS. The agent’s commands cannot see ~/.ssh, ~/.gnupg, cloud credentials, .netrc, .npmrc, browser profiles or Code Arena’s own folders, and write only in project folders, build caches and their own /tmp. The network can be cut.', 'bubblewrap روی Linux و sandbox-exec روی macOS. فرمان‌های عامل ~/.ssh، ~/.gnupg، اعتبارنامه‌های ابری، .netrc، .npmrc، پروفایل مرورگر و پوشه‌های خود Code Arena را نمی‌بینند و فقط در پوشه‌های پروژه، کش ساخت و /tmp خودشان می‌نویسند. شبکه را می‌توان قطع کرد.') },
    { title: t('Folders you trust', 'پوشه‌هایی که به آن‌ها اعتماد دارید'), desc: t('Project hooks and language servers run only after you trust the folder, as listed.', 'hookهای پروژه و زبان‌سرورها فقط پس از اعتماد شما به پوشه اجرا می‌شوند، همان‌طور که فهرست شده.') },
    { title: t('Secrets stay out of the model', 'رازها از مدل دور می‌مانند'), desc: t('Reading a file that looks like a secret asks first. Your API key is kept in a 0600 file, never printed and stripped from child processes. A sudo password is asked in a masked box the model never sees.', 'خواندن فایلی که شبیه راز است اول می‌پرسد. کلید API در فایلی با دسترسی 0600 نگه داشته می‌شود، هرگز چاپ نمی‌شود و از فرایندهای فرزند حذف می‌شود. گذرواژهٔ sudo در جعبه‌ای پوشیده پرسیده می‌شود که مدل هرگز نمی‌بیند.') },
    { title: t('Careful with your files', 'مراقب فایل‌های شما'), desc: t('write_file refuses to overwrite a file it has not read. Every step can be undone, and sessions can be rewound to a checkpoint.', 'write_file از بازنویسی فایلی که نخوانده امتناع می‌کند. هر گام قابل بازگشت است و نشست‌ها را می‌توان به یک نقطه برگرداند.') },
    { title: t('TLS you can pin to your CA', 'TLS با CA خودتان'), desc: t('login --ca ca.crt trusts your company’s CA. There is no switch to turn certificate checks off.', 'login --ca ca.crt به CA شرکت شما اعتماد می‌کند. کلیدی برای خاموش‌کردن بررسی گواهی وجود ندارد.') },
  ]

  const limits = [
    { title: t('Windows has no command sandbox', 'Windows سندباکس فرمان ندارد'), desc: t('On Windows the modes and rules still apply, but the agent’s commands are not sandboxed.', 'در Windows حالت‌ها و قواعد همچنان اعمال می‌شوند اما فرمان‌های عامل سندباکس نمی‌شوند.') },
    { title: t('Some things run as you', 'بعضی چیزها با هویت شما اجرا می‌شوند'), desc: t('IDE terminals and !command are your own shell. The agent’s browser tools run outside the sandbox. sudo runs outside it too.', 'ترمینال‌های IDE و !command پوستهٔ خودتان هستند. ابزارهای مرورگر عامل بیرون از سندباکس اجرا می‌شوند. sudo هم بیرون از آن اجرا می‌شود.') },
    { title: t('Not an air gap', 'خلأ شبکه‌ای نیست'), desc: t('It checks GitHub for updates once a day unless switched off, and has web tools. Turn off what you do not want.', 'مگر خاموش کنید روزی یک‌بار برای به‌روزرسانی به GitHub سر می‌زند و ابزار وب دارد. آنچه نمی‌خواهید را خاموش کنید.') },
    { title: t('A second look, not a guarantee', 'نگاه دوم، نه تضمین'), desc: t('Under Farzan Arena, a classifier called Laya can look at risky commands and add a question. It is a second look, not a sandbox.', 'زیر Farzan Arena یک طبقه‌بند به نام Laya می‌تواند فرمان‌های پرخطر را ببیند و پرسشی اضافه کند. نگاه دوم است، نه سندباکس.') },
  ]

  return (
    <>
      <ArticleOpener
        section={t('Security', 'امنیت')}
        title={<>{fa ? 'عاملی که در' : 'An agent kept'}<br /><em>{fa ? 'چارچوب می‌ماند.' : 'in bounds.'}</em></>}
        standfirst={t(
          'An agent that runs commands is a risk you manage, not one you remove. Here is what Code Arena does to keep it in bounds, and where that stops.',
          'عاملی که فرمان اجرا می‌کند خطری است که مدیریتش می‌کنید، نه حذفش. این است آنچه Code Arena برای نگه‌داشتنش در چارچوب می‌کند، و جایی که تمام می‌شود.',
        )}
        actions={[{ label: t('Report a vulnerability', 'گزارش آسیب‌پذیری'), href: `${SITE.github}/security`, external: true, solid: true }]}
      />
      <Chapter number="01" label={t('Modes', 'حالت‌ها')}>
        <ChapterHead title={fa ? 'چهار حالت مجوز.' : 'Four permission modes.'} standfirst={t('Set with --mode or /mode. The one-shot -p cannot ask, so it refuses what would need to, unless the mode allows it.', 'با --mode یا /mode تنظیم می‌شود. فرمان یک‌بارهٔ -p نمی‌تواند بپرسد؛ پس آنچه نیاز به پرسیدن دارد را رد می‌کند، مگر حالت اجازه دهد.')} />
        <div className="table-scroll">
          <table className="table">
            <caption className="sr-only">{t('Permission modes', 'حالت‌های مجوز')}</caption>
            <thead><tr><th scope="col">{t('Mode', 'حالت')}</th><th scope="col">{t('What it does', 'چه می‌کند')}</th></tr></thead>
            <tbody>
              {modes.map(([mode, what]) => (
                <tr key={mode}><td dir="ltr"><code>{mode}</code></td><td>{what}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Chapter>
      <Chapter number="02" label={t('Bounds', 'چارچوب')}>
        <ChapterHead title={fa ? 'آنچه در چارچوبش نگه می‌دارد.' : 'What keeps it in bounds.'} standfirst={t('Layers, each with its own job.', 'لایه‌ها، هرکدام با کار خودش.')} />
        <IndexList items={bounds} />
      </Chapter>
      <Chapter number="03" label={t('Limits', 'محدودیت‌ها')}>
        <ChapterHead title={fa ? 'آنچه پوشش نمی‌دهد.' : 'What it does not cover.'} standfirst={t('Said plainly, so you can decide where to run it.', 'صریح گفته شده تا بتوانید تصمیم بگیرید کجا اجرایش کنید.')} />
        <IndexList items={limits} />
      </Chapter>
      <CtaBand />
    </>
  )
}
