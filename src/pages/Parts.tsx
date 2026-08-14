import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { biz, counter, mentions } from '../data'

const Arw = () => (
  <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export default function Parts() {
  return (
    <>
      <Seo
        title="Car Parts in Birmingham B33 — Brakes, Batteries, Bulbs, Wipers"
        desc="Brake pads and discs, batteries, bulbs and wiper blades at 107 Lea Village, Birmingham B33. Pick up at the counter or have them fitted on site."
      />
      <PageHead
        eyebrow="Parts"
        title={<>What&apos;s on <span className="ital">the shelf.</span></>}
        lede="These are the lines our customers name in their reviews. The shop carries a good deal more than this — if you cannot see it, the counter is the fastest way to find out."
        note="In-store pick-up · Delivery"
      />

      <section className="section pparts">
        <div className="shell">
          <div className="plist">
            {counter.map((c, i) => (
              <Reveal key={c.n} delay={i * 60} className="prow">
                <article>
                  <div className="prow-img frame hoverable grain">
                    <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="prow-body">
                    <span className="mono prow-n">{c.n}</span>
                    <h2 className="display d3 prow-t">{c.title}</h2>
                    <p className="mono prow-line">{c.line}</p>
                    <p className="prow-d">{c.body}</p>
                    <span className="ticket prow-tag"><span className="dot" aria-hidden="true" />{c.tag}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pask light">
        <div className="shell">
          <div className="pask-grid">
            <div>
              <Reveal><p className="eyebrow">Not on the list</p></Reveal>
              <Reveal delay={80}>
                <h2 className="display d2 pask-h">
                  Ask before you<br /><span className="ital">order elsewhere.</span>
                </h2>
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <p className="lede">
                  A small shop cannot list everything it holds, and what is on the shelf changes weekly.
                  Ring with your registration and we will check while you wait on the line — then tell
                  you honestly whether it is here, orderable, or better bought elsewhere.
                </p>
              </Reveal>
              <Reveal delay={190} className="pask-tags">
                <p className="mono pask-tags-k">Most mentioned in reviews</p>
                <div className="tagset">
                  {mentions.map((m) => (
                    <span className="tag" key={m.label}>{m.label}<span className="tag-n num">{m.count}</span></span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={250} className="pask-cta">
                <a href={biz.phoneHref} className="btn btn-solid-dark">Call {biz.phoneDisplay}<Arw /></a>
                <Link to="/workshop" className="tlink">Have it fitted <Arw /></Link>
              </Reveal>
              <Reveal delay={300}>
                <p className="needed">NEEDED[full parts catalogue, brands stocked, trade account terms, price list]</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
