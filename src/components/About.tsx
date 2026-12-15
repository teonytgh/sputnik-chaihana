import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Lightbox } from './Lightbox'
import { CABINS } from '../data/gallery'
import { img } from '../data/site'
import { useLang } from '../i18n/LangContext'
import { IconDoor, IconGift, IconTruck } from './ui/Icons'
import { HornMotif } from './ui/Ornament'
import { EASE, FadeUp, MaskImage, SectionHead } from './ui/Reveal'

const FEATURE_ICONS = [IconDoor, IconTruck, IconGift]

export function About() {
  const { t, lang } = useLang()
  const [cabin, setCabin] = useState<number | null>(null)
  const cabinItems = useMemo(
    () => CABINS.map((c, i) => ({ id: c.id, src: c.src, w: c.w, h: c.h, caption: `${c.caption[lang]} · ${i + 1}` })),
    [lang],
  )
  return (
    <section className="about section section--cream" id="about">
      <div className="pattern-band" aria-hidden="true" />
      <div className="container about__grid">
        <div className="about__media">
          <MaskImage
            src={img('interior-1.webp')}
            srcSet={`${img('interior-1-sm.webp')} 800w, ${img('interior-1.webp')} 1600w`}
            sizes="(max-width: 900px) 80vw, 38vw"
            alt={t.about.photoAlt}
            className="about__photo about__photo--main"
            from="bottom"
            parallax={9}
            width={1600}
            height={2133}
          />
          <MaskImage
            src={img('shelf-sm.webp')}
            alt={t.about.shelfAlt}
            className="about__photo about__photo--small"
            from="left"
            delay={0.25}
            parallax={6}
            width={800}
            height={600}
          />
          <HornMotif className="about__horn" width={90} />
        </div>

        <div className="about__copy">
          <SectionHead kicker={t.about.kicker} title={t.about.titleLines} key={lang} />
          <FadeUp delay={0.1}>
            <p className="about__p about__p--lead">{t.about.p1}</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="about__p">{t.about.p2}</p>
          </FadeUp>

          <ul className="features">
            {t.about.features.map((f, i) => {
              const Icon = FEATURE_ICONS[i]
              return (
                <FadeUp as="li" key={f.title} delay={0.1 + i * 0.1} className="feature">
                  <span className="feature__icon">
                    <Icon width={22} height={22} />
                  </span>
                  <span>
                    <strong className="feature__title">{f.title}</strong>
                    <span className="feature__text">{f.text}</span>
                  </span>
                </FadeUp>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="container cabins">
        <FadeUp>
          <h3 className="cabins__title">{t.about.cabinsTitle}</h3>
        </FadeUp>
        <div className="cabins__strip">
          {CABINS.map((c, i) => (
            <motion.button
              type="button"
              key={c.id}
              className="cabins__item"
              onClick={() => setCabin(i)}
              aria-label={`${c.caption[lang]} ${i + 1}`}
              initial={{ opacity: 0, y: 30, clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: EASE }}
            >
              <img src={c.thumb} alt="" loading="lazy" width={c.w} height={c.h} />
            </motion.button>
          ))}
        </div>
      </div>
      <Lightbox items={cabinItems} index={cabin} onClose={() => setCabin(null)} onIndex={setCabin} />
    </section>
  )
}

export function Marquee() {
  const { t } = useLang()
  const items = [...t.marquee, ...t.marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {items.map((w, i) => (
              <span className="marquee__item" key={i}>
                {w}
                <HornMotif width={34} className="marquee__sep" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
