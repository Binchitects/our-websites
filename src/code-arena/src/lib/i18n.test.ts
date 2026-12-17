import { describe, expect, it } from 'vitest'
import { langFromPath, localizePath, switchLangPath } from './i18n'
import { routeMeta } from './route-meta'

describe('i18n', () => {
  it('reads the language from the URL', () => {
    expect(langFromPath('/')).toBe('en')
    expect(langFromPath('/features')).toBe('en')
    expect(langFromPath('/fa')).toBe('fa')
    expect(langFromPath('/fa/features')).toBe('fa')
  })

  it('prefixes every site path for Persian and keeps query and hash', () => {
    expect(localizePath('/', 'fa')).toBe('/fa')
    expect(localizePath('/features', 'fa')).toBe('/fa/features')
    expect(localizePath('/contact?topic=license', 'fa')).toBe('/fa/contact?topic=license')
    expect(localizePath('/features#tools', 'fa')).toBe('/fa/features#tools')
    expect(localizePath('/features', 'en')).toBe('/features')
  })

  it('switches to the same page in the other language', () => {
    expect(switchLangPath('/fa/features', 'en')).toBe('/features')
    expect(switchLangPath('/features', 'fa')).toBe('/fa/features')
    expect(switchLangPath('/fa', 'en')).toBe('/')
  })

  it('has Persian route metadata', () => {
    const meta = routeMeta('/features', 'fa')
    expect(meta.path).toBe('/fa/features')
    expect(meta.title).toContain('قابلیت')
    expect(routeMeta('/features', 'en').path).toBe('/features')
  })
})
