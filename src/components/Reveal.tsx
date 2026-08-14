import { useEffect, useRef, useState, type ReactNode, type ElementType } from 'react'

let io: IntersectionObserver | null = null
const cbs = new WeakMap<Element, () => void>()

function observer() {
  if (io) return io
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          cbs.get(e.target)?.()
          io!.unobserve(e.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )
  return io
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    cbs.set(el, () => setSeen(true))
    observer().observe(el)
    return () => { observer().unobserve(el); cbs.delete(el) }
  }, [])
  return { ref, seen }
}

type Props = {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  mask?: boolean
  style?: React.CSSProperties
  id?: string
}

export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '', mask, style, id }: Props) {
  const { ref, seen } = useReveal<HTMLDivElement>()
  const base = mask ? 'rv-mask' : 'rv'
  return (
    <Tag
      id={id}
      ref={ref}
      className={`${base}${seen ? ' in' : ''} ${className}`.trim()}
      style={{ ...style, ['--d' as string]: `${delay}ms` }}
    >
      {mask ? <span>{children}</span> : children}
    </Tag>
  )
}
