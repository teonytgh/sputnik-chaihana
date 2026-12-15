import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { scrollToId, scrollTop } from '../lib/scroll'

export type Route = 'home' | 'menu'

type Ctx = {
  route: Route
  /** Переход со «шторкой»: закрываем экран, меняем страницу, открываем */
  go: (route: Route, sectionId?: string) => void
  curtain: 'idle' | 'cover' | 'reveal'
  onCurtainCovered: () => void
}

const RouteCtx = createContext<Ctx | null>(null)

const fromHash = (): Route => (window.location.hash.startsWith('#/menu') ? 'menu' : 'home')

export function RouteProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(fromHash)
  const [curtain, setCurtain] = useState<Ctx['curtain']>('idle')
  const pending = useRef<{ route: Route; section?: string } | null>(null)

  const go = useCallback(
    (next: Route, sectionId?: string) => {
      if (next === route) {
        if (sectionId) scrollToId(sectionId)
        else scrollTop(false)
        return
      }
      pending.current = { route: next, section: sectionId }
      setCurtain('cover')
    },
    [route],
  )

  const onCurtainCovered = useCallback(() => {
    const p = pending.current
    if (!p) return
    const hash = p.route === 'menu' ? '#/menu' : ''
    history.pushState(null, '', hash || window.location.pathname + window.location.search)
    setRoute(p.route)
    requestAnimationFrame(() => {
      if (p.section) {
        // ждём рендер новой страницы
        setTimeout(() => scrollToId(p.section!, true), 30)
      } else scrollTop(true)
      setCurtain('reveal')
      pending.current = null
      setTimeout(() => setCurtain('idle'), 900)
    })
  }, [])

  useEffect(() => {
    const onPop = () => {
      setRoute(fromHash())
      scrollTop(true)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return <RouteCtx.Provider value={{ route, go, curtain, onCurtainCovered }}>{children}</RouteCtx.Provider>
}

export function useRoute() {
  const ctx = useContext(RouteCtx)
  if (!ctx) throw new Error('useRoute must be used inside RouteProvider')
  return ctx
}
