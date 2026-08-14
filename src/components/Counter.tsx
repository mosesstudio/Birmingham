import { useEffect, useState } from 'react'
import { useReveal } from './Reveal'

type Props = { to: number; decimals?: number; suffix?: string; dur?: number }

/* Animated counter — only ever fed real figures from the listing. */
export default function Counter({ to, decimals = 0, suffix = '', dur = 1500 }: Props) {
  const { ref, seen } = useReveal<HTMLSpanElement>()
  const [v, setV] = useState(0)

  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setV(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, dur])

  return (
    <span ref={ref} className="num">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  )
}
