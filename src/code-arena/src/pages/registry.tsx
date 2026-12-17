import { useEffect, useState, type ComponentType } from 'react'

export type PageName = 'Home' | 'Features' | 'Install' | 'Security' | 'FarzanArena' | 'Privacy' | 'NotFound'

const LOADERS: Record<PageName, () => Promise<Record<string, unknown>>> = {
  Home: () => import('./Home'),
  Features: () => import('./Features'),
  Install: () => import('./Install'),
  Security: () => import('./Security'),
  FarzanArena: () => import('./FarzanArena'),
  Privacy: () => import('./Privacy'),
  NotFound: () => import('./NotFound'),
}

const CACHE: Partial<Record<PageName, ComponentType>> = {}

export async function loadPage(name: PageName): Promise<void> {
  if (CACHE[name]) return
  const module = await LOADERS[name]()
  CACHE[name] = module[name] as ComponentType
}

export async function preloadAll(): Promise<void> {
  await Promise.all((Object.keys(LOADERS) as PageName[]).map(loadPage))
}

export function pageForPath(pathname: string): PageName {
  const path = pathname.replace(/^\/fa(?=\/|$)/, '') || '/'
  const page = path.replace(/^\//, '')
  switch (page) {
    case '':
      return 'Home'
    case 'features':
      return 'Features'
    case 'install':
      return 'Install'
    case 'security':
      return 'Security'
    case 'farzan-arena':
      return 'FarzanArena'
    case 'privacy':
      return 'Privacy'
    default:
      return 'NotFound'
  }
}

/** Renders a page from the preloaded chunk cache; loads it on navigation. */
export function Page({ name }: { name: PageName }) {
  const [Component, setComponent] = useState<ComponentType | undefined>(() => CACHE[name])

  useEffect(() => {
    let live = true
    if (!CACHE[name]) {
      loadPage(name).then(() => {
        if (live) setComponent(() => CACHE[name])
      })
    }
    return () => {
      live = false
    }
  }, [name])

  if (!Component) return null
  const Content = Component
  return <Content />
}
