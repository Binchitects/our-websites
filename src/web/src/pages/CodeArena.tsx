import { ArrowUpRight } from 'lucide-react'

import { CodeArenaPlate } from '@/components/product/CodeArenaPlate'
import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { CtaBand } from '@/components/ui/CtaBand'
import { Faq } from '@/components/ui/Faq'
import { IndexList } from '@/components/ui/IndexList'
import { Plate } from '@/components/ui/Plate'
import { SITE } from '@/lib/site'
import { usePageSeo } from '@/lib/seo'
import { useLang } from '@/lib/i18n'

const connect = `$ curl -fsSL https://github.com/Binchitects/code-arena/releases/latest/download/install.sh | sh
$ code-arena login --url https://arena.internal   # asks for your API key
$ cd your-project && code-arena`

const withArena = [
  {
    title: 'The same key, the same rights',
    desc: 'It signs in with the person’s Arena API key. Models come from your gateway, tools from your Arena, and every request is booked to that person’s budget.',
  },
  {
    title: 'Chats that follow you',
    desc: 'A session is synced both ways with the web chat. Memory, skills, checklists and projects are the Arena’s, so the agent and the chat know the same things.',
  },
  {
    title: 'Core Intel inside the agent',
    desc: 'Code search, symbols and documentation packs answer within each person’s own GitLab rights, enforced in SQL.',
  },
  {
    title: 'Arena’s own agents and automations',
    desc: 'Run and follow the agents built in Agent Studio, and run Arena’s scheduled automations, from the terminal or the IDE.',
  },
  {
    title: 'Updates from your server',
    desc: 'Since 8.9 the Arena can be Code Arena’s update server: an admin publishes a version, signed with the stack’s own CA, and developers update from it.',
  },
  {
    title: 'Works without an Arena too',
    desc: 'Code Arena also runs on its own, with a provider key or a local Ollama or vLLM. It is MIT licensed and has its own site and releases.',
  },
]

const withArenaFa = [
  { title: 'همان کلید، همان اختیارات', desc: 'با کلید API فرد در Arena وارد می‌شود. مدل‌ها از دروازهٔ شما می‌آیند، ابزارها از Arena شما و هر درخواست به بودجهٔ همان فرد ثبت می‌شود.' },
  { title: 'چت‌هایی که دنبالتان می‌آیند', desc: 'نشست دوطرفه با چت وب هم‌گام است. حافظه، مهارت‌ها، چک‌لیست‌ها و پروژه‌ها از آنِ Arena هستند؛ پس عامل و چت چیزهای یکسانی می‌دانند.' },
  { title: 'Core Intel داخل عامل', desc: 'جست‌وجوی کد، نمادها و بسته‌های مستندات در محدودهٔ اختیارات GitLab خود هر فرد پاسخ می‌دهند و در SQL اعمال می‌شوند.' },
  { title: 'عامل‌ها و خودکارسازی‌های Arena', desc: 'عامل‌هایی که در Agent Studio ساخته‌اید و خودکارسازی‌های زمان‌بندی‌شدهٔ Arena را از ترمینال یا IDE اجرا و دنبال کنید.' },
  { title: 'به‌روزرسانی از سرور خودتان', desc: 'از نسخهٔ ۸.۹ Arena می‌تواند سرور به‌روزرسانی Code Arena باشد: مدیر نسخه‌ای را منتشر می‌کند که با CA خود استک امضا شده و توسعه‌دهندگان از همان به‌روز می‌شوند.' },
  { title: 'بدون Arena هم کار می‌کند', desc: 'Code Arena مستقل هم اجرا می‌شود، با کلید یک ارائه‌دهنده یا Ollama یا vLLM محلی. مجوزش MIT است و سایت و انتشارهای خودش را دارد.' },
]

const faqs = [
  {
    question: 'Is Code Arena part of Farzan Arena?',
    answer:
      'It began there and is now a program of its own, written in Rust, with its own releases and its own site. It works with every Farzan Arena server from 8.0 on, and it also runs without one.',
  },
  {
    question: 'What licence is Code Arena under?',
    answer:
      'MIT. Farzan Arena, the platform, is AGPL-3.0-only or a commercial licence. The two are separate projects with separate licences.',
  },
  {
    question: 'Where do I download it?',
    answer: 'From the Code Arena site or its GitHub releases. Linux, macOS and Windows, on x64 and Arm.',
  },
]
const faqsFa = [
  { question: 'آیا Code Arena بخشی از Farzan Arena است؟', answer: 'از همان‌جا آغاز شد و حالا برنامه‌ای مستقل است، نوشته‌شده با Rust، با انتشارها و سایت خودش. با هر سرور Farzan Arena از نسخهٔ ۸.۰ به بعد کار می‌کند و بدون آن هم اجرا می‌شود.' },
  { question: 'مجوز Code Arena چیست؟', answer: 'MIT. خود پلتفرم Farzan Arena تحت AGPL-3.0-only یا مجوز تجاری است. این دو پروژهٔ جدا با مجوزهای جدا هستند.' },
  { question: 'از کجا دانلودش کنم؟', answer: 'از سایت Code Arena یا انتشارهای GitHub آن. Linux، macOS و Windows، روی x64 و Arm.' },
]

/** On this site Code Arena is the part that belongs to the platform; the product has its own site. */
export function CodeArena() {
  usePageSeo('/code-arena')
  const fa = useLang() === 'fa'

  return (
    <>
      <ArticleOpener
        section="Code Arena"
        title={
          <>
            {fa ? 'عامل کدنویسی' : 'The coding agent'}
            <br />
            <em>{fa ? 'Arena شما.' : 'of your Arena.'}</em>
          </>
        }
        standfirst={
          fa
            ? 'Code Arena یک برنامه برای ترمینال و یک IDE است که کد پوشهٔ پروژه را می‌خواند، تغییر می‌دهد و اجرا می‌کند. با Farzan Arena شما وارد می‌شود و با هویت همان فرد کار می‌کند. حالا سایت و انتشارهای خودش را دارد.'
            : 'Code Arena is one program for the terminal and an IDE that reads, changes and runs the code in a project folder. Signed in to your Farzan Arena it works as the person, with their key, their rights and their budget. It now has its own site and releases.'
        }
        actions={[
          { label: fa ? 'سایت Code Arena' : 'Code Arena’s own site', href: SITE.codeArenaSite, external: true, solid: true },
          { label: fa ? 'کد منبع' : 'Source on GitHub', href: SITE.codeArenaRepo, external: true },
        ]}
        aside={
          <>
            <p className="micro micro-ink">{fa ? 'نسخهٔ کوتاه' : 'The short version'}</p>
            <ul className="mini-list" style={{ marginTop: '10px' }}>
              <li>{fa ? 'نوشته‌شده با Rust، مجوز MIT' : 'Written in Rust, MIT licensed'}</li>
              <li>{fa ? 'Linux، macOS و Windows' : 'Linux, macOS and Windows'}</li>
              <li>{fa ? 'با Arena ۸.۰ و بعدتر کار می‌کند' : 'Works with Arena 8.0 and later'}</li>
              <li>{fa ? 'بدون Arena هم اجرا می‌شود' : 'Runs without an Arena too'}</li>
            </ul>
          </>
        }
      />

      <Chapter number="01" label={fa ? 'با Arena' : 'With Arena'}>
        <ChapterHead
          title={fa ? 'یک ورود، یک بودجه، یک حافظه.' : 'One sign-in, one budget, one memory.'}
          standfirst={
            fa
              ? 'وقتی Code Arena به Farzan Arena وصل است، چیزهایی را دارد که یک عامل مستقل ندارد: هویت، حافظه و نمایهٔ کدی که اختیارات هر فرد را می‌شناسد.'
              : 'Connected to Farzan Arena, Code Arena has what a stand-alone agent does not: an identity, a memory, and a code index that knows each person’s rights.'
          }
        />
        <Plate
          figure={fa ? 'شکل ۰۳' : 'FIG. 03'}
          caption={
            fa
              ? 'نمونه‌ای از یک نشست: یک خط تغییرکرده و بررسی‌ای که قبول شد.'
              : 'An example session: one changed line and the check that passed.'
          }
        >
          <CodeArenaPlate />
        </Plate>
        <div className="mt-l">
          <IndexList items={fa ? withArenaFa : withArena} />
        </div>
        <div className="spread spread-start mt-l">
          <CodeBlock code={connect} label={fa ? 'نصب و ورود' : 'install and sign in'} />
          <div>
            <div className="subhead">
              <h3>{fa ? 'همه‌چیز دربارهٔ Code Arena' : 'Everything about Code Arena'}</h3>
            </div>
            <p className="body">
              {fa
                ? 'ویژگی‌ها، نصب، امنیت و وضعیت پروژه در سایت خود Code Arena آمده است.'
                : 'Features, install, security and the project’s honest status are on Code Arena’s own site.'}
            </p>
            <div className="row mt-s">
              <a href={SITE.codeArenaSite} target="_blank" rel="noreferrer noopener" className="arrow-link">
                code-arena.binchitects.com
                <ArrowUpRight size={13} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter number="02" label={fa ? 'پرسش‌ها' : 'Questions'}>
        <ChapterHead
          title={fa ? 'پیش از نصب.' : 'Before you install it.'}
          standfirst={fa ? 'کوتاه و روشن.' : 'Short and plain.'}
        />
        <Faq items={fa ? faqsFa : faqs} />
      </Chapter>

      <CtaBand />
    </>
  )
}
