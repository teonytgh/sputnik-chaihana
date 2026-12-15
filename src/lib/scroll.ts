import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initLenis() {
  if (typeof window === 'undefined') return null
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return null
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) })
  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export const HEADER_OFFSET = 76

export function scrollToId(id: string, immediate = false, offset = HEADER_OFFSET) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: -offset + 1, immediate, duration: 1.3, force: true })
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY - offset + 1
    window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
  }
}

export function scrollTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

/** Удерживает фокус Tab внутри модального окна */
export function trapFocus(e: KeyboardEvent, root: HTMLElement | null) {
  if (!root) return
  const els = Array.from(
    root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null)
  if (!els.length) return
  const first = els[0]
  const last = els[els.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  } else if (!root.contains(document.activeElement)) {
    e.preventDefault()
    first.focus()
  }
}

export function lockScroll(lock: boolean) {
  if (lenis) {
    if (lock) lenis.stop()
    else lenis.start()
  }
  document.documentElement.classList.toggle('is-locked', lock)
}
