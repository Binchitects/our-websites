export const SITE = {
  name: 'Code Arena',
  product: 'Code Arena',
  domain: 'code-arena.binchitects.com',
  url: 'https://code-arena.binchitects.com',
  version: '1.7.0',
  description:
    'Code Arena is a coding agent for the terminal and an IDE in one program: it plans, edits, runs and checks your code. Open source (MIT) for Linux, macOS and Windows; works with Farzan Arena or your own model.',
  descriptionFa:
    'Code Arena یک عامل کدنویسی است که ترمینال و IDE را در یک برنامه دارد: برنامه می‌دهد، ویرایش و اجرا می‌کند و بررسی می‌کند. متن‌باز (MIT) برای Linux، macOS و Windows؛ با Farzan Arena یا مدل خودتان کار می‌کند.',
  github: 'https://github.com/Binchitects/code-arena',
  org: 'https://github.com/Binchitects',
  studio: 'https://binchitects.com',
  platform: 'https://farzan.binchitects.com',
  platformContact: 'https://farzan.binchitects.com/contact',
  issues: 'https://github.com/Binchitects/code-arena/issues',
  releases: 'https://github.com/Binchitects/code-arena/releases',
  latest: 'https://github.com/Binchitects/code-arena/releases/latest',
  changelog: 'https://github.com/Binchitects/code-arena/blob/main/CHANGELOG.md',
  licence: 'https://github.com/Binchitects/code-arena/blob/main/LICENSE',
  installSh: 'https://github.com/Binchitects/code-arena/releases/latest/download/install.sh',
  installPs1: 'https://github.com/Binchitects/code-arena/releases/latest/download/install.ps1',
} as const

export type NavItem = { label: string; labelFa: string; href: string }

export const NAV: NavItem[] = [
  { label: 'Features', labelFa: 'قابلیت‌ها', href: '/features' },
  { label: 'Install', labelFa: 'نصب', href: '/install' },
  { label: 'Security', labelFa: 'امنیت', href: '/security' },
  { label: 'Farzan Arena', labelFa: 'Farzan Arena', href: '/farzan-arena' },
]

export type FooterLink = { label: string; labelFa: string; href: string; external?: boolean }
export type FooterColumn = { title: string; titleFa: string; links: FooterLink[] }

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Product',
    titleFa: 'محصول',
    links: [
      { label: 'Features', labelFa: 'قابلیت‌ها', href: '/features' },
      { label: 'Install', labelFa: 'نصب', href: '/install' },
      { label: 'Security and safety', labelFa: 'امنیت و ایمنی', href: '/security' },
      { label: 'With Farzan Arena', labelFa: 'با Farzan Arena', href: '/farzan-arena' },
    ],
  },
  {
    title: 'Project',
    titleFa: 'پروژه',
    links: [
      { label: 'Source', labelFa: 'کد منبع', href: SITE.github, external: true },
      { label: 'Releases', labelFa: 'انتشارها', href: SITE.releases, external: true },
      { label: 'Changelog', labelFa: 'تغییرات', href: SITE.changelog, external: true },
      { label: 'Issues', labelFa: 'ایشوها', href: SITE.issues, external: true },
      { label: 'MIT licence', labelFa: 'مجوز MIT', href: SITE.licence, external: true },
    ],
  },
  {
    title: 'Company',
    titleFa: 'شرکت',
    links: [
      { label: 'Binchitects', labelFa: 'Binchitects', href: SITE.studio, external: true },
      { label: 'Farzan Arena', labelFa: 'Farzan Arena', href: SITE.platform, external: true },
      { label: 'Talk to us', labelFa: 'با ما حرف بزنید', href: SITE.platformContact, external: true },
      { label: 'Privacy note', labelFa: 'یادداشت حریم خصوصی', href: '/privacy' },
    ],
  },
]
