import { ArrowUpRight } from 'lucide-react'

import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { CtaBand } from '@/components/ui/CtaBand'
import { IndexList } from '@/components/ui/IndexList'
import { usePageSeo } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

export function FarzanArena() {
  usePageSeo('/farzan-arena')
  const { fa, t } = useT()

  const items = [
    { title: t('One key, one budget', 'یک کلید، یک بودجه'), desc: t('Sign in with your Arena API key. Models come from the Arena’s gateway and every request is booked to you.', 'با کلید API خود در Arena وارد شوید. مدل‌ها از دروازهٔ Arena می‌آیند و هر درخواست به نام شما ثبت می‌شود.') },
    { title: t('Chats that follow you', 'گفتگوهایی که دنبال شما می‌آیند'), desc: t('Sessions sync both ways with the web chat, so you can start in one and carry on in the other.', 'نشست‌ها دوطرفه با چت وب هم‌گام می‌شوند؛ در یکی شروع کنید و در دیگری ادامه دهید.') },
    { title: t('Arena’s memory, skills and projects', 'حافظه، مهارت‌ها و پروژه‌های Arena'), desc: t('The agent and the chat know the same things, and a project’s goals and tasks are shared.', 'عامل و چت چیزهای یکسانی می‌دانند و هدف‌ها و کارهای یک پروژه مشترک است.') },
    { title: t('Core Intel code search', 'جست‌وجوی کد Core Intel'), desc: t('Symbols, references, merge requests and documentation packs from your GitLab, each person seeing only what their own account can read.', 'نمادها، ارجاع‌ها، merge requestها و بسته‌های مستندات از GitLab شما، به‌گونه‌ای که هر فرد فقط آنچه حساب خودش می‌تواند بخواند را ببیند.') },
    { title: t('Agents and automations', 'عامل‌ها و خودکارسازی‌ها'), desc: t('Run and follow Arena’s agents with /arena-agents, and run its automations with /arena-tasks.', 'عامل‌های Arena را با /arena-agents اجرا و دنبال کنید و خودکارسازی‌هایش را با /arena-tasks اجرا کنید.') },
    { title: t('Updates from your server', 'به‌روزرسانی از سرور شما'), desc: t('From Arena 8.9 an admin can publish Code Arena versions, signed with the stack’s own CA, and developers update from there.', 'از Arena ۸.۹ مدیر می‌تواند نسخه‌های Code Arena را که با CA خود استک امضا شده منتشر کند و توسعه‌دهندگان از همان به‌روز می‌شوند.') },
  ]

  return (
    <>
      <ArticleOpener
        section="Farzan Arena"
        title={<>{fa ? 'با Farzan Arena،' : 'With Farzan Arena,'}<br /><em>{fa ? 'یک هویت برای همه‌چیز.' : 'one identity for it all.'}</em></>}
        standfirst={t(
          'Farzan Arena is Binchitects’ self-hosted AI platform: chat, studio, meetings, agents and a code index on your own GPUs. Code Arena began there and works with every Arena server from 8.0 on.',
          'Farzan Arena پلتفرم هوش مصنوعی خودمیزبان Binchitects است: چت، استودیو، جلسه‌ها، عامل‌ها و نمایهٔ کد روی GPUهای خودتان. Code Arena از همان‌جا آغاز شد و با هر سرور Arena از ۸.۰ به بعد کار می‌کند.',
        )}
        actions={[{ label: t('About Farzan Arena', 'دربارهٔ Farzan Arena'), href: SITE.platform, external: true, solid: true }]}
        aside={
          <>
            <p className="micro micro-ink">{t('Optional', 'اختیاری')}</p>
            <ul className="mini-list" style={{ marginTop: '10px' }}>
              <li>{t('Code Arena runs without an Arena', 'Code Arena بدون Arena هم اجرا می‌شود')}</li>
              <li>{t('Arena is AGPL or commercial; Code Arena is MIT', 'Arena تحت AGPL یا تجاری است؛ Code Arena تحت MIT')}</li>
            </ul>
          </>
        }
      />
      <Chapter number="01" label={t('Connected', 'متصل')}>
        <ChapterHead title={fa ? 'آنچه اتصال اضافه می‌کند.' : 'What the connection adds.'} standfirst={t('Nothing here is needed to use Code Arena. All of it is there if you run an Arena.', 'برای استفاده از Code Arena هیچ‌کدام لازم نیست. اگر Arena دارید، همه هست.')} />
        <IndexList items={items} />
        <div className="spread spread-start mt-l" dir="ltr">
          <CodeBlock label="connect" code={`$ code-arena login --url https://arena.internal
$ code-arena login --url https://arena.internal --ca ca.crt   # a company CA
$ code-arena doctor`} />
          <div dir={fa ? 'rtl' : 'ltr'}>
            <div className="subhead"><h3>{t('Run an Arena of your own', 'Arena خودتان را اجرا کنید')}</h3></div>
            <p className="body">{t('Farzan Arena runs on your hardware, even with no internet. It is free under the AGPL, with a commercial licence for what the AGPL does not fit.', 'Farzan Arena روی سخت‌افزار شما اجرا می‌شود، حتی بدون اینترنت. تحت AGPL رایگان است و برای مواردی که AGPL پاسخ نمی‌دهد مجوز تجاری دارد.')}</p>
            <div className="row mt-s">
              <a href={SITE.platform} target="_blank" rel="noreferrer noopener" className="arrow-link">
                farzan.binchitects.com
                <ArrowUpRight size={13} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Chapter>
      <CtaBand />
    </>
  )
}
