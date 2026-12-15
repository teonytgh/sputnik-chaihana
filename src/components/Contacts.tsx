import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { SITE, img } from '../data/site'
import { useLang } from '../i18n/LangContext'
import { Button, LinkButton } from './ui/Button'
import { IconArrow, IconInstagram, IconPhone, IconPin, IconTruck, IconWhatsapp } from './ui/Icons'
import { CornerMotif } from './ui/Ornament'
import { EASE, FadeUp, SectionHead } from './ui/Reveal'

/** Внутри чужого iframe (превью/песочница) встраивание Google Maps блокируется — сразу даём ссылку */
const EMBED_BLOCKED = (() => {
  try {
    return window.self !== window.top
  } catch {
    return true
  }
})()

function MapEmbed() {
  const { t } = useLang()
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  // если карта не загрузилась (блокировка сети/встраивания) — показываем запасной вариант
  useEffect(() => {
    if (state !== 'loading') return
    const id = setTimeout(() => setState((s) => (s === 'loading' ? 'error' : s)), 8000)
    return () => clearTimeout(id)
  }, [state])
  return (
    <div className="map">
      <img className="map__bg" src={img('exterior-sm.webp')} alt="" aria-hidden="true" loading="lazy" />
      <CornerMotif className="map__corner map__corner--tl" />
      <CornerMotif className="map__corner map__corner--br" />
      {(state === 'loading' || state === 'ready') && (
        <iframe
          className={`map__frame ${state === 'ready' ? 'is-ready' : ''}`}
          title={t.contacts.mapTitle}
          src={SITE.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setState('ready')}
        />
      )}
      <AnimatePresence>
        {state !== 'ready' && (
          <motion.div className="map__cover" exit={{ opacity: 0, transition: { duration: 0.5 } }}>
            <span className="map__pin" aria-hidden="true">
              <IconPin width={26} height={26} />
            </span>
            {state === 'error' ? (
              <>
                <p className="map__error" role="status">
                  {t.contacts.mapError}
                </p>
                <LinkButton variant="gold" href={SITE.mapLink} icon={<IconArrow />}>
                  {t.contacts.openMaps}
                </LinkButton>
              </>
            ) : (
              <Button variant="gold" loading={state === 'loading'} disabled={state === 'loading'} onClick={() => setState(EMBED_BLOCKED ? 'error' : 'loading')}>
                {state === 'loading' ? t.contacts.mapLoading : t.contacts.showMap}
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {state === 'ready' && <p className="map__note">{t.contacts.mapNote}</p>}
    </div>
  )
}

export function Contacts() {
  const { t, lang } = useLang()
  return (
    <section className="contacts section section--dark" id="contacts">
      <div className="contacts__glow" aria-hidden="true" />
      <div className="container contacts__grid">
        <div className="contacts__info">
          <SectionHead kicker={t.contacts.kicker} title={[t.contacts.title]} key={lang} />

          <dl className="info-list">
            <FadeUp className="info-row">
              <dt>
                <IconPin width={18} height={18} /> {t.contacts.addressLabel}
              </dt>
              <dd>
                <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="link-underline">
                  {t.contacts.address}
                </a>
              </dd>
            </FadeUp>
            <FadeUp className="info-row" delay={0.08}>
              <dt>
                <IconPhone width={18} height={18} /> {t.contacts.phoneLabel}
              </dt>
              <dd>
                <a href={SITE.phoneHref} className="info-phone link-underline">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </FadeUp>
            {SITE.hours && (
              <FadeUp className="info-row" delay={0.12}>
                <dt>{t.contacts.hoursLabel}</dt>
                <dd>{SITE.hours[lang]}</dd>
              </FadeUp>
            )}
            <FadeUp className="info-row" delay={0.16}>
              <dt>{t.contacts.socialLabel}</dt>
              <dd className="info-social">
                <a href={SITE.instagramHref} target="_blank" rel="noopener noreferrer" className="social-pill">
                  <IconInstagram width={18} height={18} /> @{SITE.instagramHandle}
                </a>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="social-pill">
                  <IconWhatsapp width={18} height={18} /> WhatsApp
                </a>
              </dd>
            </FadeUp>
          </dl>

          <FadeUp delay={0.2} className="delivery">
            <IconTruck width={22} height={22} />
            <span>{t.contacts.delivery}</span>
          </FadeUp>

          <FadeUp delay={0.25} className="contacts__ctas">
            <LinkButton variant="gold" size="lg" href={SITE.mapLink} icon={<IconArrow />}>
              {t.contacts.route}
            </LinkButton>
            <LinkButton variant="line" size="lg" href={SITE.whatsappHref} icon={<IconWhatsapp />}>
              {t.contacts.whatsapp}
            </LinkButton>
          </FadeUp>
        </div>

        <motion.div
          className="contacts__map"
          initial={{ clipPath: 'inset(8% 8% 8% 8% round 200px 200px 0 0)', opacity: 0 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 200px 200px 0 0)', opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <MapEmbed />
        </motion.div>
      </div>
    </section>
  )
}
