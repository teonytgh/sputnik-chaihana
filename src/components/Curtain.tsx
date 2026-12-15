import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { img } from '../data/site'
import { useRoute } from '../hooks/useRoute'
import { EASE } from './ui/Reveal'

/** Шторка для переходов между страницами */
export function PageCurtain() {
  const { curtain, onCurtainCovered } = useRoute()
  return (
    <AnimatePresence>
      {curtain !== 'idle' && (
        <motion.div
          className="curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={curtain === 'cover' ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.7, ease: EASE }}
          onAnimationComplete={() => {
            if (curtain === 'cover') onCurtainCovered()
          }}
        >
          <motion.img
            src={img('logo.png')}
            alt=""
            className="curtain__logo"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: curtain === 'cover' ? 1 : 0, y: 0 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Вступительный экран: логотип и раскрытие сайта (один раз за сессию) */
export function IntroLoader() {
  const [show, setShow] = useState(() => {
    try {
      return sessionStorage.getItem('sputnik-intro') !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!show) return
    document.documentElement.classList.add('is-locked')
    const t = setTimeout(() => {
      setShow(false)
      try {
        sessionStorage.setItem('sputnik-intro', '1')
      } catch {
        /* ignore */
      }
    }, 1500)
    return () => {
      clearTimeout(t)
      document.documentElement.classList.remove('is-locked')
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        >
          <motion.img
            src={img('logo.png')}
            alt=""
            className="intro__logo"
            initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.span
            className="intro__line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
