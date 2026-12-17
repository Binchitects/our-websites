import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter, ChapterHead } from '@/components/ui/Chapter'
import { CtaBand } from '@/components/ui/CtaBand'
import { IndexList } from '@/components/ui/IndexList'
import { usePageSeo } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { useT } from '@/lib/pick'

export function Features() {
  usePageSeo('/features')
  const { fa, t } = useT()

  const agent = [
    { title: t('Plan mode', 'حالت برنامه'), desc: t('A plan with steps and checks, reviewed with /plan approve, change or reject. Steps that wait for nothing run in parallel in git worktrees.', 'برنامه‌ای با گام و بررسی، که با /plan approve، change یا reject مرور می‌شود. گام‌های بدون انتظار هم‌زمان در worktreeهای git اجرا می‌شوند.') },
    { title: t('Goals and loops', 'هدف و حلقه'), desc: t('/goal runs until a check passes or a budget of steps, minutes or tokens is spent. /loop 30m repeats a prompt.', '/goal تا قبولی یک بررسی یا اتمام بودجهٔ گام، دقیقه یا توکن ادامه می‌دهد. /loop 30m یک پرسش را تکرار می‌کند.') },
    { title: t('Sub-agents', 'زیرعامل‌ها'), desc: t('Up to four at once, with read-only explore and verify agents built in. A team mode exists, off by default: it is slower and uses many more tokens.', 'تا چهار تا هم‌زمان، با عامل‌های فقط‌خواندنی explore و verify داخلی. حالت تیمی هست و پیش‌فرض خاموش است: کندتر است و توکن بسیار بیشتری مصرف می‌کند.') },
    { title: t('Long sessions that hold', 'نشست‌های بلند که دوام می‌آورند'), desc: t('Compaction at 80% of the window, big results set aside, rewind checkpoints, forks, and sessions searchable in SQLite.', 'فشرده‌سازی در ۸۰٪ پنجره، کنار گذاشتن نتیجه‌های بزرگ، نقطه‌های بازگشت، شاخه‌کردن و نشست‌های قابل جست‌وجو در SQLite.') },
    { title: t('Memory', 'حافظه'), desc: t('A local memory file, a project .remember/MEMORY.md that you can commit, and skills the agent saves for itself. Signed in to Arena, the Arena’s memory too.', 'یک فایل حافظهٔ محلی، فایل .remember/MEMORY.md پروژه که می‌توانید commit کنید و مهارت‌هایی که عامل برای خود ذخیره می‌کند. وقتی به Arena وارد باشد، حافظهٔ Arena هم.') },
    { title: t('Commits by hunk', 'commit به‌تفکیک hunk'), desc: t('/commit writes messages in your repository’s style, hunk by hunk. Automatic commits are off unless you turn them on.', '/commit پیام‌ها را به سبک مخزن شما و hunk به hunk می‌نویسد. commit خودکار مگر روشنش کنید خاموش است.') },
  ]

  const ide = [
    { title: t('The workbench', 'workbench'), desc: t('Title bar with menus and command centre, activity bar, side bars, editor groups, panel and status bar, in VS Code’s sizes with Codicons and themes. Panes dock and float; the layout is saved per folder.', 'نوار عنوان با منو و مرکز فرمان، نوار فعالیت، نوارهای کناری، گروه‌های ویرایشگر، پانل و نوار وضعیت، با اندازه‌های VS Code، Codicon و پوسته. پنل‌ها نشسته یا شناور می‌شوند و چیدمان برای هر پوشه ذخیره می‌شود.') },
    { title: t('Editor', 'ویرایشگر'), desc: t('Find and replace, folding, minimap, sticky scroll, snippets, inline completion as ghost text, compare and three-way merge editors, a Markdown preview and notebooks.', 'جست‌وجو و جایگزینی، تاشدن، minimap، sticky scroll، snippet، تکمیل درون‌خطی به شکل متن شبح، ویرایشگرهای مقایسه و ادغام سه‌طرفه، پیش‌نمایش Markdown و notebook.') },
    { title: t('Language servers and debugger', 'زبان‌سرور و دیباگر'), desc: t('Completion, hover, go to definition, references, rename and code actions through servers you install, and a debugger over the Debug Adapter Protocol. Servers and adapters run only after you trust the folder.', 'تکمیل، hover، رفتن به تعریف، ارجاع‌ها، تغییر نام و code action از طریق سرورهایی که نصب می‌کنید، و دیباگر روی Debug Adapter Protocol. سرورها و آداپتورها فقط پس از اعتماد به پوشه اجرا می‌شوند.') },
    { title: t('Git and terminals', 'git و ترمینال'), desc: t('Branches, history, staging by range and hunk, merge conflicts, and real terminals.', 'شاخه‌ها، تاریخچه، stage کردن به‌تفکیک بازه و hunk، تعارض‌های ادغام و ترمینال‌های واقعی.') },
    { title: t('Two layouts', 'دو چیدمان'), desc: t('Workflow mode puts the chat first with an Automation view. Coding mode is the workbench. Switch in place.', 'حالت جریان کار گفتگو را اول می‌گذارد و نمای خودکارسازی دارد. حالت کدنویسی همان workbench است. در همان‌جا جابه‌جا می‌شوید.') },
    { title: t('SSH and a browser view', 'SSH و نمای مرورگر'), desc: t('code-arena ide --ssh HOST opens a window against a Linux host. --browser serves the IDE as a page on 127.0.0.1.', 'code-arena ide --ssh HOST پنجره‌ای روی یک میزبان Linux باز می‌کند. --browser نمای IDE را به‌صورت صفحه روی 127.0.0.1 سرو می‌کند.') },
  ]

  const extend = [
    { title: 'MCP', desc: t('An MCP client over stdio and streamable HTTP, with a project .mcp.json.', 'یک کلاینت MCP روی stdio و streamable HTTP، با فایل .mcp.json پروژه.') },
    { title: t('Hooks', 'hookها'), desc: t('SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Notification, Stop, SubagentStop and PreCompact. A project’s hooks run only after you trust them.', 'SessionStart، UserPromptSubmit، PreToolUse، PostToolUse، Notification، Stop، SubagentStop و PreCompact. hookهای پروژه فقط پس از اعتماد شما اجرا می‌شوند.') },
    { title: t('Plugins, skills and commands', 'افزونه، مهارت و فرمان'), desc: t('Plugins from a git URL or a folder; commands, skills and sub-agents as Markdown files; 35 skills built in.', 'افزونه از نشانی git یا یک پوشه؛ فرمان‌ها، مهارت‌ها و زیرعامل‌ها به‌شکل فایل Markdown؛ ۳۵ مهارت داخلی.') },
    { title: t('Model routing', 'مسیریابی مدل'), desc: t('Choose a model, a thinking level and fallbacks per kind of request with agent.routes.', 'با agent.routes برای هر نوع درخواست مدل، سطح تفکر و جایگزین انتخاب کنید.') },
    { title: t('Your instructions', 'دستورالعمل‌های شما'), desc: t('It reads ARENA.md, AGENTS.md, CLAUDE.md and QWEN.md. Other agents’ folders are read only when compat.agents names them.', 'ARENA.md، AGENTS.md، CLAUDE.md و QWEN.md را می‌خواند. پوشه‌های عامل‌های دیگر فقط وقتی که compat.agents نامشان را ببرد خوانده می‌شوند.') },
    { title: t('A browser it can drive', 'مرورگری که می‌تواند براند'), desc: t('21 tools over the DevTools protocol, on its own profile of Chrome, Chromium, Edge or Brave. It never uses your profile.', '۲۱ ابزار روی پروتکل DevTools، با پروفایل جداگانهٔ خودش از Chrome، Chromium، Edge یا Brave. هرگز از پروفایل شما استفاده نمی‌کند.') },
  ]

  return (
    <>
      <ArticleOpener
        section={t('Features', 'قابلیت‌ها')}
        title={<>{fa ? 'آنچه در جعبه است،' : 'What is in the box,'}<br /><em>{fa ? 'نه آنچه وعده است.' : 'not what is promised.'}</em></>}
        standfirst={t(
          'Everything listed here ships in a release you can download. What is unfinished or unproven is on the home page, under Status.',
          'هرچه اینجا فهرست شده در انتشاری هست که می‌توانید دانلود کنید. آنچه ناتمام یا اثبات‌نشده است در صفحهٔ اصلی، زیر «وضعیت» آمده.',
        )}
        actions={[
          { label: t('Install', 'نصب'), href: '/install', solid: true },
          { label: t('Changelog', 'تغییرات'), href: SITE.changelog, external: true },
        ]}
        aside={
          <>
            <p className="micro micro-ink">{t('The short version', 'نسخهٔ کوتاه')}</p>
            <ul className="mini-list" style={{ marginTop: '10px' }}>
              <li>{t('Plans, goals, loops, schedules', 'برنامه، هدف، حلقه، زمان‌بندی')}</li>
              <li>{t('Terminal, one-shot and IDE', 'ترمینال، فرمان یک‌باره و IDE')}</li>
              <li>{t('MCP, hooks, plugins, skills', 'MCP، hook، افزونه، مهارت')}</li>
              <li>{t('Your model, or Farzan Arena’s', 'مدل شما، یا مدل Farzan Arena')}</li>
            </ul>
          </>
        }
      />
      <Chapter number="01" label={t('The agent', 'عامل')}>
        <ChapterHead title={fa ? 'کار طولانی، قابل‌اتکا.' : 'Long work, held together.'} standfirst={t('How it plans, checks and remembers.', 'چگونه برنامه می‌دهد، بررسی می‌کند و به یاد می‌آورد.')} />
        <IndexList items={agent} />
      </Chapter>
      <Chapter number="02" label="IDE">
        <ChapterHead title={fa ? 'IDE بومی.' : 'A native IDE.'} standfirst={t('A window drawn by the program itself, not a web view. Language servers and debug adapters are yours to install.', 'پنجره‌ای که خود برنامه رسم می‌کند، نه یک web view. زبان‌سرورها و آداپتورهای دیباگ را خودتان نصب می‌کنید.')} />
        <IndexList items={ide} />
        <p className="note mt-s">{t('There is no extension host: Code Arena reads declarative contributions such as themes and snippets from VSIX packages, and does not run VS Code extensions.', 'میزبان افزونه وجود ندارد: Code Arena مشارکت‌های اعلانی مثل پوسته و snippet را از بسته‌های VSIX می‌خواند و افزونه‌های VS Code را اجرا نمی‌کند.')}</p>
      </Chapter>
      <Chapter number="03" label={t('Extend', 'گسترش')}>
        <ChapterHead title={fa ? 'به ابزارهای خودتان وصل شوید.' : 'Wire it to your own tools.'} standfirst={t('Open standards where they exist, plain files where they do not.', 'استانداردهای باز هرجا هست، فایل ساده هرجا نیست.')} />
        <IndexList items={extend} />
      </Chapter>
      <CtaBand />
    </>
  )
}
