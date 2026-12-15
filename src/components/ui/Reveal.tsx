import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react'
import { useRef, type CSSProperties, type ReactNode } from 'react'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Построчное появление текста из-под маски */
export function TextReveal({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  immediate = false,
}: {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  /** true — анимация сразу при монтировании (для hero) */
  immediate?: boolean
}) {
  const MotionTag = motion[Tag]
  const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: delay } } }
  const child: Variants = {
    hidden: { y: '110%', rotate: 2 },
    show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
  }
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }
  return (
    <MotionTag className={className} initial="hidden" variants={parent} {...trigger} aria-label={lines.join(' ')}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i + l} aria-hidden="true">
          <motion.span className="line-mask__inner" variants={child}>
            {l}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/** Мягкое появление блока снизу */
export function FadeUp({
  children,
  delay = 0,
  className,
  as = 'div',
  style,
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'p' | 'li' | 'span'
  style?: CSSProperties
}) {
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

/**
 * Image Mask Reveal + параллакс:
 * фото раскрывается через clip-path, внутри медленно смещается при скролле.
 */
export function MaskImage({
  src,
  srcSet,
  sizes,
  alt,
  className,
  imgClassName,
  from = 'bottom',
  parallax = 10,
  delay = 0,
  immediate = false,
  width,
  height,
  priority,
}: {
  src: string
  srcSet?: string
  sizes?: string
  alt: string
  className?: string
  imgClassName?: string
  from?: 'bottom' | 'top' | 'left' | 'right' | 'center'
  parallax?: number
  delay?: number
  immediate?: boolean
  width?: number
  height?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])

  const hidden = {
    bottom: 'inset(100% 0% 0% 0%)',
    top: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    center: 'inset(50% 50% 50% 50%)',
  }[from]

  const anim = { clipPath: 'inset(0% 0% 0% 0%)' }
  const trigger = immediate ? { animate: anim } : { whileInView: anim, viewport: { once: true, margin: '0px 0px -15% 0px' } }

  return (
    <motion.div
      ref={ref}
      className={`mask-img ${className ?? ''}`}
      initial={{ clipPath: hidden }}
      {...trigger}
      transition={{ duration: 1.35, delay, ease: EASE }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
        style={reduce || !parallax ? undefined : { y }}
        initial={{ scale: 1.25 }}
        {...(immediate ? { animate: { scale: 1 + parallax / 50 } } : { whileInView: { scale: 1 + parallax / 50 }, viewport: { once: true } })}
        transition={{ duration: 1.8, delay, ease: EASE }}
      />
    </motion.div>
  )
}

export function SectionHead({
  kicker,
  title,
  lead,
  align = 'left',
  tone = 'dark',
}: {
  kicker: string
  title: string[]
  lead?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}) {
  return (
    <header className={`section-head section-head--${align} section-head--${tone}`}>
      <FadeUp>
        <span className="kicker">{kicker}</span>
      </FadeUp>
      <TextReveal lines={title} className="section-head__title" />
      {lead && (
        <FadeUp delay={0.15}>
          <p className="section-head__lead">{lead}</p>
        </FadeUp>
      )}
    </header>
  )
}
