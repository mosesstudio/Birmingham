import { useState } from 'react'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { biz, faqs } from '../data'

const Arw = () => (
  <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="faq">
      {faqs.map((f, i) => {
        const on = open === i
        return (
          <Reveal key={f.q} delay={i * 50} className={`fq${on ? ' on' : ''}`}>
            <h3>
              <button className="fq-btn" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                <span className="fq-q">{f.q}</span>
                <span className="fq-ic" aria-hidden="true"><span /><span /></span>
              </button>
            </h3>
            <div className="fq-panel" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
              <div className="fq-inner">
                <p className={f.a.startsWith('NEEDED') ? 'needed' : 'fq-a'}>{f.a}</p>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export default function Visit() {
  return (
    <>
      <Seo
        title="Visit Birmingham Auto Parts — 107 Lea Village, Birmingham B33 9SQ"
        desc="Find Birmingham Auto Parts at 107 Lea Village, Birmingham B33 9SQ. Call 0121 784 2938 for stock checks, fitting and MOT bookings. In-store pick-up and delivery."
      />
      <PageHead
        eyebrow="Visit"
        title={<>107 Lea Village,<br /><span className="ital">B33 9SQ.</span></>}
        lede="Come to the counter with the car, or ring first with the registration so we can have the part waiting."
      />

      <section className="section vmain">
        <div className="shell">
          <div className="vgrid">
            <Reveal className="vcard vcard-lead">
              <span className="mono vk">Call the counter</span>
              <a href={biz.phoneHref} className="display d3 vtel">{biz.phoneDisplay}</a>
              <p className="vd">The quickest way to check stock, get a price, or book the car in.</p>
              <a href={biz.phoneHref} className="btn vbtn">Call now<Arw /></a>
            </Reveal>

            <Reveal delay={80} className="vcard">
              <span className="mono vk">Address</span>
              <address className="vaddr">
                {biz.street}<br />{biz.city} {biz.postcode}<br />{biz.country}
              </address>
              <p className="mono vplus">Plus code {biz.plusCode}</p>
              <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="tlink amber">
                Open in Maps <Arw />
              </a>
            </Reveal>

            <Reveal delay={140} className="vcard">
              <span className="mono vk">Hours</span>
              <p className="vhours">Opens <strong>{biz.opensFri}</strong> Friday</p>
              <p className="needed">NEEDED[full weekly opening hours]</p>
            </Reveal>

            <Reveal delay={200} className="vcard">
              <span className="mono vk">How to buy</span>
              <ul className="vlist">
                {biz.fulfilment.map((f) => (
                  <li key={f}><span className="dot" aria-hidden="true" />{f}</li>
                ))}
              </ul>
              <p className="needed">NEEDED[delivery area, payment methods, trade accounts]</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section vmap-sec">
        <div className="shell">
          <Reveal className="vmap frame">
            <iframe
              title="Map showing Birmingham Auto Parts at 107 Lea Village, Birmingham B33 9SQ"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-1.7940%2C52.4870%2C-1.7760%2C52.4960&layer=mapnik&marker=52.4915%2C-1.7850"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="vmap-plate">
              <span className="mono">{biz.street} · {biz.postcode}</span>
              <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="tlink amber">
                Directions <Arw />
              </a>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="mono vmap-note">Map pin approximate. Use Directions for turn-by-turn routing.</p>
          </Reveal>
        </div>
      </section>

      <section className="section vfaq light" id="faq">
        <div className="shell">
          <div className="vfaq-grid">
            <div className="vfaq-l">
              <Reveal><p className="eyebrow">Questions</p></Reveal>
              <Reveal delay={80}>
                <h2 className="display d2 vfaq-h">Before you<br /><span className="ital">set off.</span></h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="vfaq-p">
                  Anything not covered here, the counter will answer faster than a form.
                </p>
              </Reveal>
              <Reveal delay={190}>
                <a href={biz.phoneHref} className="btn btn-solid-dark">Call {biz.phoneDisplay}<Arw /></a>
              </Reveal>
            </div>
            <div className="vfaq-r"><Faq /></div>
          </div>
        </div>
      </section>
    </>
  )
}
