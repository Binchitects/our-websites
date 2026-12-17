
import { Link } from '@/components/ui/LocalLink'
import { ArticleOpener } from '@/components/ui/ArticleOpener'
import { Chapter } from '@/components/ui/Chapter'
import { usePageSeo } from '@/lib/seo'
import { useLang } from '@/lib/i18n'

export function Privacy() {
  usePageSeo('/privacy')
  const fa = useLang() === 'fa'

  return (
    <>
      <ArticleOpener
        section={fa ? 'حریم خصوصی' : 'Privacy'}
        title={fa ? 'این سایت چه چیزی نگه می‌دارد.' : 'What this site keeps.'}
        standfirst={
          fa
            ? 'خلاصه: تقریباً هیچ.'
            : 'In short: next to nothing.'
        }
      />

      <Chapter number="01" label={fa ? 'یادداشت' : 'The note'}>
        <div className="prose">
          <h2>{fa ? 'فرم و ردیابی' : 'Forms and tracking'}</h2>
          <p>
            {fa
              ? 'این سایت فرم ندارد، کوکی تبلیغاتی یا تحلیلی نمی‌گذارد و هیچ اسکریپت یا فونت شخص ثالثی بار نمی‌کند. فونت‌ها از همین سایت سرو می‌شوند.'
              : 'This site has no forms, sets no advertising or analytics cookies and loads no third-party script or font. The fonts are served from this site.'}
          </p>
          <h2>{fa ? 'در مرورگر شما' : 'In your browser'}</h2>
          <p>
            {fa
              ? 'تنها چیزی که ذخیره می‌شود انتخاب پوستهٔ شماست، در local storage، با کلید '
              : 'The only thing stored is your theme choice, in local storage, under '}
            <code>code-arena-theme</code>
            {fa ? '. هر زمان می‌توانید پاکش کنید.' : '. You can clear it at any time.'}
          </p>
          <h2>{fa ? 'سرور' : 'The server'}</h2>
          <p>
            {fa
              ? 'سرور وب مثل هر سرور دیگری درخواست‌ها را در گزارش دسترسی ثبت می‌کند: زمان، مسیر، وضعیت و user-agent. نشانی شبکه‌ای ثبت نمی‌شود.'
              : 'The web server keeps an access log like any other: time, path, status and user-agent. The network address is not logged.'}
          </p>
          <h2>{fa ? 'خود برنامه' : 'The program itself'}</h2>
          <p>
            {fa
              ? 'این یادداشت دربارهٔ سایت است. دربارهٔ برنامه: روزی یک‌بار برای به‌روزرسانی از Arena شما یا github.com می‌پرسد، بدون ارسال کلید، نشانی Arena یا نسخه، و می‌توانید خاموشش کنید. جزئیات در صفحهٔ نصب است.'
              : 'This note is about the site. About the program: once a day it asks your Arena, or github.com, whether a new version exists, without sending a key, an Arena address or its version, and you can switch that off. The install page has the details.'}{' '}
            <Link to="/install" className="text-link">{fa ? 'نصب' : 'Install'}</Link>
          </p>
        </div>
      </Chapter>
    </>
  )
}
