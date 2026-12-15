import { motion } from 'motion/react'
import { MenuCard, useMenuLightbox } from '../components/Menu'
import { LinkButton } from '../components/ui/Button'
import { IconPhone, IconWhatsapp } from '../components/ui/Icons'
import { HornMotif } from '../components/ui/Ornament'
import { EASE, TextReveal } from '../components/ui/Reveal'
import { MENU } from '../data/menu'
import { SITE } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLang } from '../i18n/LangContext'
import { scrollToId } from '../lib/scroll'

export function MenuPage() {
  const { t, lang } = useLang()
  const { openItem, node } = useMenuLightbox()
  const active = useActiveSection(MENU.map((c) => `cat-${c.id}`))

  return (
    <main className="menu-page" id="main">
      <header className="menu-page__hero">
        <div className="container">
          <HornMotif width={70} className="menu-page__horn" />
          <TextReveal as="h1" lines={[t.menu.pageTitle]} className="menu-page__title" immediate delay={0.25} key={lang} />
          <motion.p
            className="menu-page__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          >
            {t.menu.pageLead}
          </motion.p>
        </div>
      </header>

      <nav className="cat-nav" aria-label={t.menu.categories}>
        <div className="container cat-nav__inner">
          {MENU.map((c) => {
            const id = `cat-${c.id}`
            const on = active === id
            return (
              <a
                key={c.id}
                href={`#${id}`}
                className={`cat-nav__link ${on ? 'is-active' : ''}`}
                aria-current={on ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(id, false, 140)
                }}
              >
                {on && <motion.span layoutId="cat-pill" className="cat-nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="cat-nav__label">{c.title[lang]}</span>
              </a>
            )
          })}
        </div>
      </nav>

      <div className="container menu-page__body">
        {MENU.map((c, ci) => (
          <section key={c.id} id={`cat-${c.id}`} className="menu-cat" aria-labelledby={`h-${c.id}`}>
            <div className="menu-cat__head">
              <span className="menu-cat__num">0{ci + 1}</span>
              <h2 id={`h-${c.id}`} className="menu-cat__title">
                {c.title[lang]}
              </h2>
            </div>
            <div className="dish-grid">
              {c.items.map((it, i) => (
                <MenuCard key={it.id + lang} item={it} onZoom={openItem} i={i} />
              ))}
            </div>
          </section>
        ))}

        <div className="menu-page__cta">
          <p>{t.menu.note}</p>
          <div className="menu__actions">
            <LinkButton variant="gold" size="lg" href={SITE.whatsappHref} icon={<IconWhatsapp />}>
              {t.menu.order}
            </LinkButton>
            <LinkButton variant="line" size="lg" href={SITE.phoneHref} icon={<IconPhone />}>
              {SITE.phoneDisplay}
            </LinkButton>
          </div>
        </div>
      </div>
      {node}
    </main>
  )
}
