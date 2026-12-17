import { useLang } from '@/lib/i18n'

/** Pick the English or the Persian string for the page's language. */
export function useT() {
  const fa = useLang() === 'fa'
  return { fa, t: (en: string, faText: string) => (fa ? faText : en) }
}
