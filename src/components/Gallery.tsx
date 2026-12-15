import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { GALLERY, type GalleryPhoto, type GalleryTag } from '../data/gallery'
import { useLang } from '../i18n/LangContext'
import { Lightbox, type LightboxItem } from './Lightbox'
import { IconZoom } from './ui/Icons'
import { EASE, SectionHead } from './ui/Reveal'

type Filter = 'all' | GalleryTag
const FILTERS: Filter[] = ['all', 'interior', 'cabins', 'dishes', 'exterior', 'drinks', 'details']

function Tile({ p, i, onOpen }: { p: GalleryPhoto; i: number; onOpen: () => void }) {
  const { t, lang } = useLang()
  const ref = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const small = p.w < 1000

  return (
    <motion.button
      ref={ref}
      layout
      type="button"
      className={`tile tile--${p.span ?? 'std'} ${small ? 'tile--lowres' : ''}`}
      onClick={onOpen}
      aria-label={`${t.gallery.open}: ${p.caption[lang]}`}
      initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 1, delay: (i % 4) * 0.08, ease: EASE, layout: { duration: 0.6, ease: EASE } }}
    >
      <motion.img
        src={p.thumb}
        alt=""
        loading="lazy"
        decoding="async"
        width={p.w}
        height={p.h}
        style={{ y, scale: 1.14 }}
      />
      <span className="tile__shade" aria-hidden="true" />
      <span className="tile__caption">
        <span>{p.caption[lang]}</span>
        <IconZoom width={18} height={18} />
      </span>
    </motion.button>
  )
}

export function Gallery() {
  const { t, lang } = useLang()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const photos = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((p) => p.tag === filter)), [filter])
  const items: LightboxItem[] = useMemo(
    () => photos.map((p) => ({ id: p.id, src: p.src, w: p.w, h: p.h, caption: p.caption[lang] })),
    [photos, lang],
  )

  return (
    <section className="gallery section section--cream" id="gallery">
      <div className="container">
        <div className="gallery__head">
          <SectionHead kicker={t.gallery.kicker} title={[t.gallery.title]} key={lang} />
          <div className="chips" role="group" aria-label={t.gallery.kicker}>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {filter === f && <motion.span layoutId="chip-pill" className="chip__pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="chip__label">{t.gallery.filters[f]}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className={`masonry masonry--${filter}`}>
          <AnimatePresence mode="popLayout">
            {photos.map((p, i) => (
              <Tile key={p.id} p={p} i={i} onOpen={() => setLightboxIndex(i)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Lightbox items={items} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onIndex={setLightboxIndex} />
    </section>
  )
}

