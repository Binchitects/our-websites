import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/ui/LocalLink'

import { AgentTrace } from '@/components/product/AgentTrace'
import { CodeArenaPlate } from '@/components/product/CodeArenaPlate'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { CtaBand } from '@/components/ui/CtaBand'
import { Faq } from '@/components/ui/Faq'
import { IndexList } from '@/components/ui/IndexList'
import { Plate } from '@/components/ui/Plate'
import { Spectrum } from '@/components/ui/Spectrum'
import { FAQ_EN, FAQ_FA } from '@/lib/faq'
import { usePageSeo } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

const session = `$ code-arena --plan
plan  5 steps  (approve / change / reject)
 1  read limiter.go + callers
 2  find the budget's references
 3  share one limiter
 4  run go test ./gateway/...
 5  commit by hunk
$ /plan approve
 3  edit_file limiter.go   +1 -1
 4  run_shell go test
    ok  gateway  0.42s
 5  /commit  1 file`

/** The product's home: the claim, the proof, the install, and an honest account of where it stands. */
export function Home() {
  usePageSeo('/')
  const { fa, t } = useT()

  const ways = [
    {
      title: t('Chat in the terminal', 'گفتگو در ترمینال'),
      desc: t('code-arena opens a chat in the folder you are in. Slash commands, queued messages, rewind to any earlier point.', 'code-arena در پوشه‌ای که هستید یک گفتگو باز می‌کند. دستورهای اسلش، پیام‌های صف‌شده و بازگشت به هر نقطهٔ قبلی.'),
      tag: 'code-arena',
    },
    {
      title: t('One answer, for scripts', 'یک پاسخ، برای اسکریپت‌ها'),
      desc: t('-p “prompt” answers once and exits, with JSON or streamed JSON output. It refuses what would need to ask, unless the mode allows it.', '‎-p «پرسش» یک‌بار پاسخ می‌دهد و خارج می‌شود، با خروجی JSON یا JSON جریانی. آنچه نیاز به پرسیدن دارد را رد می‌کند، مگر حالت اجازه دهد.'),
      tag: '-p',
    },
    {
      title: t('A native IDE', 'یک IDE بومی'),
      desc: t('A window laid out as VS Code’s workbench: editor, git, terminals, language servers, debugger and the agent chat in one place.', 'پنجره‌ای با چیدمان workbench در VS Code: ویرایشگر، git، ترمینال، زبان‌سرور، دیباگر و گفتگوی عامل در یک‌جا.'),
      tag: 'ide',
    },
    {
      title: t('Work on a schedule', 'کار زمان‌بندی‌شده'),
      desc: t('Run a prompt in a folder every thirty minutes to every week, from the IDE or an operating-system timer.', 'یک پرسش را هر سی دقیقه تا هر هفته در یک پوشه اجرا کنید، از IDE یا از زمان‌بند سیستم‌عامل.'),
      tag: 'schedule',
    },
  ]

  const steps = [
    [t('Plan', 'برنامه'), t('For long work it writes the steps, files and checks first. You approve, change or reject the plan before an edit happens.', 'برای کار طولانی اول گام‌ها، فایل‌ها و بررسی‌ها را می‌نویسد. پیش از هر ویرایش، برنامه را تأیید، تغییر یا رد می‌کنید.')],
    [t('Ground', 'پایه‌گذاری'), t('Each step reads the code before it edits. Steps that wait for nothing run at once, in git worktrees.', 'هر گام پیش از ویرایش کد را می‌خواند. گام‌هایی که منتظر چیزی نیستند هم‌زمان در worktreeهای git اجرا می‌شوند.')],
    [t('Check', 'بررسی'), t('A step is done when the test, build or linter it named passes. A goal runs until its check passes or its budget is spent.', 'گام وقتی تمام است که تست، build یا linter نام‌برده‌اش قبول شود. یک هدف تا قبولی بررسی یا اتمام بودجه ادامه می‌یابد.')],
    [t('Carry on', 'ادامه'), t('Long sessions set big results aside and compact before they overflow. A half-done plan is carried into the next session.', 'نشست‌های طولانی نتیجه‌های بزرگ را کنار می‌گذارند و پیش از سرریز فشرده می‌کنند. برنامهٔ نیمه‌کاره به نشست بعد می‌رسد.')],
  ]

  const status = [
    {
      title: t('Young', 'جوان'),
      desc: t('The first Rust release was on 26 November 2026. Releases have come every few days. Since 1.0 the settings, session and memory formats and the command line are kept from version to version.', 'نخستین انتشار Rust در ۵ آذر ۱۴۰۵ بود و انتشارها هر چند روز یک‌بار آمده‌اند. از ۱.۰ قالب تنظیمات، نشست و حافظه و خط فرمان از نسخه‌ای به نسخهٔ بعد حفظ می‌شود.'),
    },
    {
      title: t('Best seen on Linux', 'بهترین تجربه روی Linux'),
      desc: t('The native window was looked at on Linux. The Windows and macOS windows, GPU drawing and high-DPI screens have had less eyes on them. The terminal agent is the part to lean on first.', 'پنجرهٔ بومی روی Linux دیده شده است. پنجره‌های Windows و macOS، رسم با GPU و صفحه‌های با DPI بالا کمتر دیده شده‌اند. بخشی که اول می‌توان تکیه کرد عامل ترمینالی است.'),
    },
    {
      title: t('Unsigned downloads', 'دانلودهای بدون امضا'),
      desc: t('Releases carry a SHA-256 list, not a signature yet. The Windows program is not Authenticode-signed and the macOS program is not notarised, so expect a warning on first run.', 'انتشارها فهرست SHA-256 دارند، هنوز امضا ندارند. برنامهٔ Windows امضای Authenticode ندارد و برنامهٔ macOS notarize نشده؛ در اجرای اول هشدار انتظار داشته باشید.'),
    },
    {
      title: t('Measured on one setup', 'سنجیده‌شده روی یک پیکربندی'),
      desc: t('Its own quality gate runs on a self-hosted Qwen model, one run per task. We have not compared it with other tools and make no claim to.', 'آزمون کیفیت خودش روی یک مدل Qwen خودمیزبان اجرا می‌شود، یک بار برای هر کار. با ابزارهای دیگر مقایسه‌اش نکرده‌ایم و ادعایی هم نداریم.'),
    },
  ]

  return (
    <>
      <section className="hero">
        <div className="shell">
          <div className="hero-dateline dateline">
            <span className="dateline-strong">Code Arena</span>
            <span className="dot-sep">/</span>
            <span>{t('Open-source coding agent', 'عامل کدنویسی متن‌باز')}</span>
            <span className="dot-sep dateline-hide">/</span>
            <span className="dateline-hide">Binchitects</span>
            <span className="push">v{SITE.version}</span>
          </div>
          <Spectrum />

          <div className="hero-grid">
            <div>
              <h1>
                {fa ? 'برنامه می‌دهد،' : 'It plans,'}
                <br />
                <em>{fa ? 'ویرایش و بررسی می‌کند.' : 'edits and checks.'}</em>
              </h1>
              <p className="hero-lead">
                {t(
                  'Code Arena is one program for the terminal and an IDE. It reads your project, plans long work for your approval, edits, runs the check it named, and keeps going until it passes — with Farzan Arena or any model you choose.',
                  'Code Arena یک برنامه برای ترمینال و یک IDE است. پروژهٔ شما را می‌خواند، کار طولانی را برای تأیید شما برنامه می‌دهد، ویرایش می‌کند، بررسی نام‌برده را اجرا می‌کند و تا قبولی ادامه می‌دهد — با Farzan Arena یا هر مدلی که انتخاب کنید.',
                )}
              </p>
              <div className="hero-actions">
                <Link to="/install" className="btn btn-solid btn-lg">
                  {t('Install', 'نصب')}
                  <ArrowRight size={15} aria-hidden />
                </Link>
                <Link to="/features" className="btn btn-outline btn-lg">
                  {t('See what it does', 'ببینید چه می‌کند')}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
              <div className="hero-meta">
                <span>MIT</span>
                <span>·</span>
                <span>Linux · macOS · Windows</span>
                <span>·</span>
                <span>{t('x64 and Arm', 'x64 و Arm')}</span>
              </div>
            </div>

            <div dir="ltr">
              <CodeBlock code={session} label={t('an example session', 'نمونه‌ای از یک نشست')} />
            </div>
          </div>

          <div className="hero-foot">
            <p>
              {t(
                'No account on our servers. Install it, point it at a model, and open a folder.',
                'حسابی روی سرورهای ما لازم نیست. نصبش کنید، به یک مدل وصلش کنید و پوشه‌ای را باز کنید.',
              )}
            </p>
            <a href="#ways" className="index-link">
              {t('Ways to use it', 'راه‌های استفاده')}
            </a>
          </div>
        </div>
      </section>

      <Chapter number="01" label={t('Ways to use it', 'راه‌های استفاده')} id="ways">
        <ChapterHead
          title={fa ? 'یک عامل، چهار در.' : 'One agent, four doors.'}
          standfirst={t(
            'The same agent, sessions, memory and settings sit behind the terminal chat, the one-shot command, the IDE and the schedule.',
            'همان عامل، نشست‌ها، حافظه و تنظیمات پشت گفتگوی ترمینال، فرمان یک‌باره، IDE و زمان‌بندی قرار دارند.',
          )}
          action={
            <Link to="/features" className="arrow-link">
              {t('All the features', 'همهٔ قابلیت‌ها')}
              <ArrowRight size={13} aria-hidden />
            </Link>
          }
        />
        <IndexList items={ways} />
      </Chapter>

      <Chapter number="02" label={t('The agent', 'عامل')}>
        <ChapterHead
          title={fa ? 'اول برنامه، بعد اثبات.' : 'A plan first, then proof.'}
          standfirst={t(
            'Long work does not go straight to an edit. Each step is grounded in the code and is done only when its check passes.',
            'کار طولانی مستقیم به ویرایش نمی‌رسد. هر گام در کد پایه‌گذاری می‌شود و فقط با قبولی بررسی‌اش تمام است.',
          )}
        />
        <Plate
          figure={t('FIG. 02', 'شکل ۰۲')}
          caption={t('The trace of one session: a plan you approve, each step grounded, a check that must pass, and a repair path if it does not.', 'رد یک نشست: برنامه‌ای که تأیید می‌کنید، هر گام پایه‌گذاری‌شده، بررسی‌ای که باید قبول شود و مسیر تعمیر اگر نشد.')}
        >
          <AgentTrace />
        </Plate>
        <div className="runbook mt-l">
          {steps.map(([title, body], index) => (
            <div key={title} className="runbook-step">
              <span className="runbook-num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter number="03" label={t('The IDE', 'IDE')}>
        <ChapterHead
          title={fa ? 'کارگاهی که می‌شناسید.' : 'A workbench you know.'}
          standfirst={t(
            'The IDE is laid out as VS Code’s workbench, drawn natively. The agent chat sits beside the editor, with its changes as diffs you can accept or rewind.',
            'IDE با چیدمان workbench در VS Code و به‌صورت بومی رسم می‌شود. گفتگوی عامل کنار ویرایشگر است و تغییراتش به شکل diff است که می‌توانید بپذیرید یا برگردانید.',
          )}
        />
        <Plate
          figure={t('FIG. 03', 'شکل ۰۳')}
          caption={t('A sketch of a session in the IDE: the folder, the changed line, the plan and the check that passed.', 'طرحی از یک نشست در IDE: پوشه، خط تغییرکرده، برنامه و بررسی‌ای که قبول شد.')}
        >
          <CodeArenaPlate />
        </Plate>
      </Chapter>

      <Chapter number="04" label={t('Your model', 'مدل شما')}>
        <ChapterHead
          title={fa ? 'مدل را شما انتخاب می‌کنید.' : 'You choose the model.'}
          standfirst={t(
            'Sign in to your Farzan Arena to use its models, tools and memory as yourself. Or bring a provider key, or a model on your own network.',
            'به Farzan Arena خودتان وارد شوید تا از مدل‌ها، ابزارها و حافظه‌اش با هویت خودتان استفاده کنید. یا کلید یک ارائه‌دهنده بیاورید، یا مدلی در شبکهٔ خودتان.',
          )}
          action={
            <Link to="/farzan-arena" className="arrow-link">
              {t('With Farzan Arena', 'با Farzan Arena')}
              <ArrowRight size={13} aria-hidden />
            </Link>
          }
        />
        <div className="spread spread-start">
          <div dir="ltr">
            <CodeBlock
              label="farzan arena"
              code={`$ code-arena login --url https://arena.internal
$ code-arena models
$ code-arena doctor`}
            />
          </div>
          <div dir="ltr">
            <CodeBlock
              label={t('your own provider', 'ارائه‌دهندهٔ خودتان')}
              code={`$ code-arena login --provider ollama --url http://localhost:11434
$ code-arena -p "list the TODOs in src/" --model ollama:qwen3`}
            />
          </div>
        </div>
        <p className="note mt-s">
          {t(
            'Anthropic, OpenAI, DeepSeek, OpenRouter, Mistral, Ollama and any OpenAI-compatible URL work as providers.',
            'Anthropic، OpenAI، DeepSeek، OpenRouter، Mistral، Ollama و هر نشانی سازگار با OpenAI به‌عنوان ارائه‌دهنده کار می‌کنند.',
          )}
        </p>
      </Chapter>

      <Chapter number="05" label={t('Install', 'نصب')} id="install">
        <ChapterHead
          title={fa ? 'یک خط، بدون دسترسی مدیر.' : 'One line, no admin rights.'}
          standfirst={t(
            'The installer checks the archive against the release’s SHA-256 list and puts the program in your home folder.',
            'نصب‌کننده آرشیو را با فهرست SHA-256 انتشار بررسی می‌کند و برنامه را در پوشهٔ خانگی شما می‌گذارد.',
          )}
          action={
            <Link to="/install" className="arrow-link">
              {t('Install guide', 'راهنمای نصب')}
              <ArrowRight size={13} aria-hidden />
            </Link>
          }
        />
        <div className="spread spread-start" dir="ltr">
          <CodeBlock label="linux · macos" code={`$ curl -fsSL ${SITE.installSh} | sh`} />
          <CodeBlock label="windows · powershell" code={`$ irm ${SITE.installPs1} | iex`} />
        </div>
      </Chapter>

      <Chapter number="06" label={t('Status', 'وضعیت')} id="status">
        <ChapterHead
          title={fa ? 'آنچه باید پیش از امتحان بدانید.' : 'What to know before you try it.'}
          standfirst={t(
            'The project says its status is early, and we would rather you hear that here than discover it.',
            'خود پروژه وضعیتش را «اولیه» می‌نامد و ترجیح می‌دهیم همین‌جا بشنوید تا خودتان کشف کنید.',
          )}
          action={
            <a href={SITE.changelog} target="_blank" rel="noreferrer noopener" className="arrow-link">
              {t('Read the changelog', 'تغییرات را بخوانید')}
              <ArrowUpRight size={13} aria-hidden />
            </a>
          }
        />
        <IndexList items={status} />
      </Chapter>

      <Chapter number="07" label={t('Questions', 'پرسش‌ها')} id="questions">
        <ChapterHead
          title={fa ? 'پیش از نصب.' : 'Before you install it.'}
          standfirst={t('The questions a developer asks first.', 'پرسش‌هایی که یک توسعه‌دهنده اول می‌پرسد.')}
        />
        <Faq items={fa ? FAQ_FA : FAQ_EN} />
      </Chapter>

      <CtaBand />
    </>
  )
}
