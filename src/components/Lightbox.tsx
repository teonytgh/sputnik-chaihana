import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../i18n/LangContext'
import { lockScroll, trapFocus } from '../lib/scroll'
import { IconChevron, IconClose } from './ui/Icons'
import { EASE } from './ui/Reveal'

export type LightboxItem = { id: string; src: string; w: number; h: number; caption: string }

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '18%' : '-18%', opacity: 0, scale: 0.96, clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }),
  center: { x: '0%', opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0%)' },
  exit: (dir: number) => ({ x: dir > 0 ? '-12%' : '12%', opacity: 0, scale: 0.98 }),
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const { t } = useLang()
  const [dir, setDir] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const open = index !== null
  const count = items.length

  const paginate = useCallback(
    (d: number) => {
      if (index === null || count < 2) return
      setDir(d)
      onIndex((index + d + count) % count)
    },
    [index, count, onIndex],
  )

  const handlers = useRef({ onClose, paginate })
  handlers.current = { onClose, paginate }
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement as HTMLElement
    lockScroll(true)
    requestAnimationFrame(() => closeRef.current?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose()
      if (e.key === 'ArrowRight') handlers.current.paginate(1)
      if (e.key === 'ArrowLeft') handlers.current.paginate(-1)
      if (e.key === 'Tab') trapFocus(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      lastFocus.current?.focus?.()
    }
  }, [open])

  // предзагрузка соседних фото
  useEffect(() => {
    if (index === null) return
    ;[1, -1].forEach((d) => {
      const it = items[(index + d + count) % count]
      if (it) new Image().src = it.src
    })
  }, [index, items, count])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2
    if (swipe < -70) paginate(1)
    else if (swipe > 70) paginate(-1)
  }

  const item = index !== null ? items[index] : null
  // не растягиваем фото сверх 2× от исходника, чтобы сохранить качество
  const maxW = item ? Math.min(item.w * 2, 1600) : 0

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          transition={{ duration: 0.4 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <div className="lightbox__top">
            <span className="lightbox__count" aria-live="polite">
              {String(index! + 1).padStart(2, '0')} <i>{t.lightbox.of}</i> {String(count).padStart(2, '0')}
            </span>
            <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label={t.lightbox.close}>
              <IconClose />
            </button>
          </div>

          <div className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.figure
                key={item.id}
                className="lightbox__figure"
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.75, ease: EASE }}
                drag={count > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={onDragEnd}
              >
                <motion.img
                  src={item.src}
                  alt={item.caption}
                  width={item.w}
                  height={item.h}
                  style={{ maxWidth: `min(${maxW}px, 100%)` }}
                  draggable={false}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.1, ease: EASE }}
                />
                <figcaption>{item.caption}</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {count > 1 && (
            <div className="lightbox__nav">
              <button type="button" className="icon-btn icon-btn--lg" onClick={() => paginate(-1)} aria-label={t.lightbox.prev}>
                <IconChevron dir="left" />
              </button>
              <span className="lightbox__hint">{t.lightbox.hint}</span>
              <button type="button" className="icon-btn icon-btn--lg" onClick={() => paginate(1)} aria-label={t.lightbox.next}>
                <IconChevron />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
