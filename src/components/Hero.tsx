import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { img } from '../data/site'
import { useRoute } from '../hooks/useRoute'
import { useLang } from '../i18n/LangContext'
import { Button } from './ui/Button'
import { IconArrow, IconPin } from './ui/Icons'
import { CornerMotif, HornMotif } from './ui/Ornament'
import { EASE, MaskImage, TextReveal } from './ui/Reveal'

const INTRO_DELAY = (() => {
  try {
    return sessionStorage.getItem('sputnik-intro') === '1' ? 0.1 : 1.35
  } catch {
    return 1.35
  }
})()

function RotatingBadge({ text }: { text: string }) {
  const chars = (text + text).slice(0, 52)
  return (
    <div className="badge" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="badge__ring">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="288">
            {chars}
          </textPath>
        </text>
      </svg>
      <img src={`${import.meta.env.BASE_URL}favicon-512.png`} alt="" className="badge__core" width={512} height={512} />
    </div>
  )
}

export function Hero() {
  const { t } = useLang()
  const { go } = useRoute()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const first = useRef(true)
  useEffect(() => {
    const id = setTimeout(() => (first.current = false), 3000)
    return () => clearTimeout(id)
  }, [])
  const d = INTRO_DELAY

  return (
    <section className="hero" ref={ref} id="top">
      <div className="hero__grain" aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: textY, opacity: textOpacity }}>
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: d, ease: EASE }}
          >
            <HornMotif width={44} />
            <span>{t.hero.eyebrow}</span>
          </motion.div>

          <TextReveal as="h1" lines={t.hero.titleLines} className="hero__title" immediate delay={first.current ? d + 0.1 : 0.05} key={t.hero.titleLines[0]} />

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d + 0.45, ease: EASE }}
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d + 0.6, ease: EASE }}
          >
            <Button size="lg" icon={<IconArrow />} onClick={() => go('home', 'menu')}>
              {t.hero.ctaMenu}
            </Button>
            <Button size="lg" variant="ghost" icon={<IconPin />} onClick={() => go('home', 'contacts')}>
              {t.hero.ctaFind}
            </Button>
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          <div className="hero__arch">
            <MaskImage
              src={img('interior-2.webp')}
              srcSet={`${img('interior-2-sm.webp')} 800w, ${img('interior-2.webp')} 1600w`}
              sizes="(max-width: 900px) 92vw, 44vw"
              alt={t.hero.photoAlt}
              className="hero__photo"
              immediate
              priority
              delay={d - 0.1}
              parallax={8}
              width={1600}
              height={2133}
            />
            <CornerMotif className="hero__corner hero__corner--tl" />
            <CornerMotif className="hero__corner hero__corner--br" />
          </div>
          <motion.div
            className="hero__badge-wrap"
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: d + 0.8, ease: EASE }}
          >
            <RotatingBadge text={t.hero.badge} />
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => go('home', 'about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.1 }}
      >
        <span className="hero__scroll-line" aria-hidden="true" />
        <span>{t.hero.scroll}</span>
      </motion.button>
    </section>
  )
}
