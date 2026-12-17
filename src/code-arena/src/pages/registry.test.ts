import { describe, expect, it } from 'vitest'
import { pageForPath } from './registry'

describe('pageForPath', () => {
  it('maps English and Persian routes onto the same page chunks', () => {
    expect(pageForPath('/')).toBe('Home')
    expect(pageForPath('/fa')).toBe('Home')
    expect(pageForPath('/features')).toBe('Features')
    expect(pageForPath('/fa/install')).toBe('Install')
    expect(pageForPath('/farzan-arena')).toBe('FarzanArena')
  })

  it('treats unknown and nested paths as the 404 page', () => {
    expect(pageForPath('/not-a-route')).toBe('NotFound')
    expect(pageForPath('/fa/not-a-route')).toBe('NotFound')
    expect(pageForPath('/features/extra')).toBe('NotFound')
  })

  it('does not mistake a word starting with fa for the Persian prefix', () => {
    expect(pageForPath('/faq')).toBe('NotFound')
  })
})
