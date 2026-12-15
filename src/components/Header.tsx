import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { SITE, img } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useRoute } from '../hooks/useRoute'
import { useLang } from '../i18n/LangContext'
import type { Lang } from '../i18n/dict'
import { lockScroll, trapFocus } from '../lib/scroll'
import { EASE } from './ui/Reveal'
import { IconInstagram, IconPhone, IconWhatsapp } from './ui/Icons'
import { HornMotif } from './ui/Ornament'

const SECTIONS = ['about', 'menu', 'gallery', 'contacts'] as const

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  const opts: { id: Lang; label: string }[] = [
    { id: 'ru', label: 'RU' },
    { id: 'ky', label: 'KG' },
  ]
  return (
    <div className={`lang-switch ${className ?? ''}`} role="group" aria-label={t.nav.lang}>
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          className={`lang-switch__btn ${lang === o.id ? 'is-active' : ''}`}
          aria-pressed={lang === o.id}
          onClick={() => setLang(o.id)}
        >
          {lang === o.id && (
            <motion.span layoutId={`lang-pill-${className ?? 'h'}`} className="lang-switch__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
          )}
          <span className="lang-switch__label">{o.label}</span>
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = useLang()
  const { route, go } = useRoute()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection([...SECTIONS], route === 'home')

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    setHidden(route === 'home' && y > 300 && y > prev && !open)
  })

  const shellRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    lockScroll(open)
    if (!open) return
    requestAnimationFrame(() => shellRef.current?.querySelector<HTMLElement>('.mobile-menu__link')?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab') trapFocus(e, shellRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const nav = (id: string) => {
    const wasOpen = open
    setOpen(false)
    // ждём снятия блокировки скролла после закрытия мобильного меню
    setTimeout(() => go('home', id), wasOpen ? 80 : 0)
  }

  return (
    <div ref={shellRef}>
      <motion.header
        className={`header ${solid || route === 'menu' ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="header__inner container">
          <a
            href="#"
            className="header__logo"
            onClick={(e) => {
              e.preventDefault()
              setOpen(false)
              go('home')
            }}
            aria-label={t.nav.home}
          >
            <img src={img('logo.png')} alt="Чайхана «Спутник»" width={909} height={337} />
          </a>

          <nav className="header__nav" aria-label={t.nav.label}>
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link ${active === id || (route === 'menu' && id === 'menu') ? 'is-active' : ''}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  nav(id)
                }}
              >
                <span className="nav-link__text" data-text={t.nav[id]}>
                  {t.nav[id]}
                </span>
                {(active === id || (route === 'menu' && id === 'menu')) && (
                  <motion.span layoutId="nav-dot" className="nav-link__dot" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <LangSwitch className="header__lang" />
            <a href={SITE.phoneHref} className="header__call">
              <IconPhone width={16} height={16} />
              <span>{SITE.phoneDisplay}</span>
            </a>
            <button
              type="button"
              className={`burger ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            aria-label={t.nav.label}
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div className="mobile-menu__pattern" aria-hidden="true" />
            <nav className="mobile-menu__nav" aria-label={t.nav.label}>
              {SECTIONS.map((id, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  className={`mobile-menu__link ${active === id ? 'is-active' : ''}`}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.7, ease: EASE }}
                  onClick={(e) => {
                    e.preventDefault()
                    nav(id)
                  }}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {t.nav[id]}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <HornMotif width={64} className="mobile-menu__horn" />
              <LangSwitch className="mobile-menu__lang" />
              <a href={SITE.phoneHref} className="mobile-menu__phone">
                {SITE.phoneDisplay}
              </a>
              <div className="mobile-menu__social">
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <IconWhatsapp />
                </a>
                <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <IconInstagram />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
