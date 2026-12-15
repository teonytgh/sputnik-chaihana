/**
 * Мотив «кочкор мүйүз» (бараний рог) — классический элемент кыргызского орнамента,
 * перерисованный тонкой линией. Используется дозированно: разделители, акценты.
 */
type Props = { className?: string; width?: number }

export function HornMotif({ className, width = 72 }: Props) {
  return (
    <svg className={className} width={width} height={width * 0.42} viewBox="0 0 120 50" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M60 44V30" />
        <path d="M60 30c0-12-9-20-20-20-9 0-15 6-15 13 0 6 4.5 10 10 10 4.5 0 7.5-3 7.5-6.5 0-3-2.3-5-5-5" />
        <path d="M60 30c0-12 9-20 20-20 9 0 15 6 15 13 0 6-4.5 10-10 10-4.5 0-7.5-3-7.5-6.5 0-3 2.3-5 5-5" />
        <path d="M54 44h12" />
        <path d="M60 4l3 3-3 3-3-3z" />
      </g>
    </svg>
  )
}

export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={`ornament-divider ${className ?? ''}`} aria-hidden="true">
      <span />
      <HornMotif width={58} />
      <span />
    </div>
  )
}

/** Угловой элемент для рамок фотографий */
export function CornerMotif({ className }: { className?: string }) {
  return (
    <svg className={className} width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M2 42V12C2 6.5 6.5 2 12 2h30" />
        <path d="M8 42V16c0-4.4 3.6-8 8-8h26" opacity=".5" />
        <path d="M16 20c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 3-3 3" />
      </g>
    </svg>
  )
}
