import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = { eyebrow: string; title: ReactNode; lede: string; note?: string }

export default function PageHead({ eyebrow, title, lede, note }: Props) {
  return (
    <header className="phead">
      <div className="shell">
        <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
        <Reveal delay={80}><h1 className="display d2 phead-h">{title}</h1></Reveal>
        <Reveal delay={150}><p className="lede phead-l">{lede}</p></Reveal>
        {note && <Reveal delay={210}><p className="mono phead-n">{note}</p></Reveal>}
      </div>
      <div className="shell"><div className="hair phead-rule" /></div>
    </header>
  )
}
