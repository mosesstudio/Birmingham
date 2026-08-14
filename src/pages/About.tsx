import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import Seo from '../components/Seo'
import { biz, pillars } from '../data'

const Arw = () => (
  <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export default function About() {
  return (
    <>
      <Seo
        title="About Birmingham Auto Parts — Independent Motor Factor, Lea Village"
        desc="An independent parts shop and workshop on Lea Village, Birmingham B33, rated 4.3 from 244 Google reviews. Advice, stock and fitting on site."
      />
      <PageHead
        eyebrow="About"
        title={<>An independent shop<br /><span className="ital">on Lea Village.</span></>}
        lede="No group behind us, no call centre, no script. A counter, a stockroom and a workshop, run by the people you speak to when you walk in."
      />

      <section className="section astat">
        <div className="shell">
          <div className="astat-grid">
            {[
              { v: <Counter to={biz.rating} decimals={1} />, k: 'Google rating' },
              { v: <Counter to={biz.reviewCount} />, k: 'Reviews published' },
              { v: <Counter to={65} />, k: 'Mention the staff' },
              { v: <>B33</>, k: 'Lea Village' },
            ].map((s, i) => (
              <Reveal key={s.k} delay={i * 70} className="astat-i">
                <strong className="display astat-v">{s.v}</strong>
                <span className="mono astat-k">{s.k}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section astory light">
        <div className="shell">
          <div className="astory-grid">
            <Reveal className="astory-vis">
              <div className="frame grain astory-img">
                <img src="/img/shelves.jpg" alt="Aisle of shelving stocked with boxed car parts in the stockroom" loading="lazy" decoding="async" />
              </div>
            </Reveal>
            <div className="astory-copy">
              <Reveal><p className="eyebrow">Our approach</p></Reveal>
              <Reveal delay={80}>
                <h2 className="display d2 astory-h">Know the car.<br /><span className="ital">Know the price.</span></h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="lede">
                  A good motor factor is a memory: which part fits which model, what usually fails next,
                  and what a fair price looks like. That knowledge sits behind the counter, not in a
                  database you have to argue with.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="astory-p">
                  It is also why customers tell us they rang round, compared quotes, and came back. We
                  would rather quote you a real price on the phone than get you through the door on a
                  number that changes at the till.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <p className="needed">NEEDED[year established, founder or owner names, team size, trade history]</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section aprin">
        <div className="shell">
          <Reveal><p className="eyebrow">What we hold to</p></Reveal>
          <Reveal delay={80}>
            <h2 className="display d2 aprin-h">Four things we<br /><span className="ital">will not trade away.</span></h2>
          </Reveal>
          <div className="aprin-grid">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 70} className="aprin-c">
                <span className="mono aprin-n">{p.n}</span>
                <h3 className="display d4 aprin-t">{p.t}</h3>
                <p className="aprin-d">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="aprin-cta">
            <a href={biz.phoneHref} className="btn">Call {biz.phoneDisplay}<Arw /></a>
            <Link to="/visit" className="tlink">Opening times and directions <Arw /></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
