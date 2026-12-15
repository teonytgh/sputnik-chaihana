import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { ALL_ITEMS, MENU, type MenuItem } from '../data/menu'
import { SITE } from '../data/site'
import { useRoute } from '../hooks/useRoute'
import { useLang } from '../i18n/LangContext'
import { Lightbox, type LightboxItem } from './Lightbox'
import { Button, LinkButton } from './ui/Button'
import { IconArrow, IconWhatsapp, IconZoom } from './ui/Icons'
import { HornMotif } from './ui/Ornament'
import { EASE, SectionHead } from './ui/Reveal'

export function useMenuLightbox() {
  const { lang } = useLang()
  const [index, setIndex] = useState<number | null>(null)
  const items: LightboxItem[] = useMemo(
    () =>
      ALL_ITEMS.flatMap((it) =>
        it.photos.map((p, k) => ({ id: `${it.id}-${k}`, src: p.src, w: p.w, h: p.h, caption: it.name[lang] })),
      ),
    [lang],
  )
  const openItem = (id: string) => setIndex(items.findIndex((x) => x.id === `${id}-0`))
  const node = <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
  return { openItem, node }
}

export function MenuCard({ item, onZoom, i = 0 }: { item: MenuItem; onZoom: (id: string) => void; i?: number }) {
  const { t, lang } = useLang()
  const photo = item.photos[0]
  return (
    <motion.article
      className="dish"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
      transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
    >
      {photo ? (
        <button type="button" className="dish__photo" onClick={() => onZoom(item.id)} aria-label={`${t.menu.zoom}: ${item.name[lang]}`}>
          <img src={photo.src} alt="" loading="lazy" width={photo.w} height={photo.h} />
          <span className="dish__zoom" aria-hidden="true">
            <IconZoom width={18} height={18} />
          </span>
        </button>
      ) : (
        <span className="dish__photo dish__photo--empty" aria-hidden="true">
          <HornMotif width={56} />
        </span>
      )}
      <div className="dish__body">
        <div className="dish__row">
          <h3 className="dish__name">{item.name[lang]}</h3>
          <span className="dish__leader" aria-hidden="true" />
          <span className={`dish__price ${item.price === null ? 'is-request' : ''}`}>
            {item.price === null ? t.menu.priceOnRequest : `${item.price.toLocaleString('ru-RU')} ${t.menu.som}`}
          </span>
        </div>
        {item.portion && <span className="dish__portion">{item.portion[lang]}</span>}
        <p className="dish__desc">{item.description[lang]}</p>
      </div>
    </motion.article>
  )
}

/** Блок меню на главной: вкладки категорий с анимацией переключения */
export function MenuSection() {
  const { t, lang } = useLang()
  const { go } = useRoute()
  const [cat, setCat] = useState(MENU[0].id)
  const { openItem, node } = useMenuLightbox()
  const current = MENU.find((c) => c.id === cat)!

  return (
    <section className="menu section section--dark" id="menu">
      <div className="container">
        <SectionHead kicker={t.menu.kicker} title={[t.menu.title]} lead={t.menu.lead} key={lang} />

        <div className="tabs" role="tablist" aria-label={t.menu.categories}>
          {MENU.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={cat === c.id}
              tabIndex={cat === c.id ? 0 : -1}
              onKeyDown={(e) => {
                const i = MENU.findIndex((m) => m.id === cat)
                const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
                if (!d) return
                e.preventDefault()
                const next = MENU[(i + d + MENU.length) % MENU.length].id
                setCat(next)
                document.getElementById(`tab-${next}`)?.focus()
              }}
              aria-controls="menu-panel"
              className={`tabs__btn ${cat === c.id ? 'is-active' : ''}`}
              onClick={() => setCat(c.id)}
            >
              {cat === c.id && <motion.span layoutId="menu-tab" className="tabs__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="tabs__label">{c.title[lang]}</span>
            </button>
          ))}
        </div>

        <div className="menu__panel" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${cat}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={cat + lang}
              className="dish-grid"
              initial={{ opacity: 0, clipPath: 'inset(0 0 12% 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {current.items.map((it, i) => (
                <MenuCard key={it.id} item={it} onZoom={openItem} i={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="menu__foot">
          <p className="menu__note">{t.menu.note}</p>
          <div className="menu__actions">
            <Button variant="gold" icon={<IconArrow />} onClick={() => go('menu')}>
              {t.menu.openFull}
            </Button>
            <LinkButton variant="line" href={SITE.whatsappHref} icon={<IconWhatsapp />}>
              {t.menu.order}
            </LinkButton>
          </div>
        </div>
      </div>
      {node}
    </section>
  )
}
