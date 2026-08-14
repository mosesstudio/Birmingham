import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { biz, reviews, workshop } from '../data'

const Arw = () => (
  <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

const steps = [
  { n: '01', t: 'Ring with the registration', d: 'We check the shelf while you are on the phone and tell you what the part costs.' },
  { n: '02', t: 'Bring the car in', d: 'Lea Village, B33. Pick-up at the counter if you are fitting it yourself.' },
  { n: '03', t: 'Fitted out the back', d: 'Where the part is in and a bay is free, reviewers describe same-day turnarounds.' },
  { n: '04', t: 'One bill, one team', d: 'Part and labour on the same invoice, from the people who did the work.' },
]

export default function WorkshopPage() {
  return (
    <>
      <Seo
        title="Garage & MOT in Birmingham B33 — Fitting, Repairs, MOT Testing"
        desc="Workshop behind the parts counter at 107 Lea Village, Birmingham B33. MOT testing, repairs and fitting. Call 0121 784 2938."
      />
      <PageHead
        eyebrow="Workshop"
        title={<>The bay behind <span className="ital">the counter.</span></>}
        lede="Parts shops sell you the part. Garages charge you to fit one they bought in. We do both at the same address, which removes a journey, a markup and an argument."
        note="Call to check bay availability"
      />

      <section className="section wsvc">
        <div className="shell">
          <div className="wsvc-grid">
            {workshop.map((w, i) => (
              <Reveal key={w.k} delay={i * 70} className="wcard">
                <span className="mono wcard-k">{w.k}</span>
                <h2 className="display d4 wcard-t">{w.t}</h2>
                <p className="wcard-d">{w.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="needed">NEEDED[labour rate, MOT price, re-test policy, courtesy car availability, warranty on work]</p>
          </Reveal>
        </div>
      </section>

      <section className="section wflow light">
        <div className="shell">
          <div className="wflow-head">
            <Reveal><p className="eyebrow">How it runs</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display d2 wflow-h">From phone call<br /><span className="ital">to keys back.</span></h2>
            </Reveal>
          </div>
          <ol className="wflow-list">
            {steps.map((s, i) => (
              <Reveal key={s.n} as="li" delay={i * 80} className="wstep">
                <span className="mono wstep-n">{s.n}</span>
                <h3 className="display d4 wstep-t">{s.t}</h3>
                <p className="wstep-d">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wquote">
        <div className="shell">
          <Reveal className="wquote-in">
            <p className="eyebrow">In their words</p>
            <blockquote className="display d3 wquote-q">“{reviews[0].quote}”</blockquote>
            <p className="mono wquote-by">{reviews[0].name} · {reviews[0].meta} · {reviews[0].when}</p>
            <div className="wquote-cta">
              <a href={biz.phoneHref} className="btn">Call {biz.phoneDisplay}<Arw /></a>
              <Link to="/visit" className="btn btn-ghost">Where to find us<Arw /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
