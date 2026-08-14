import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import { biz, counter, mentions, pillars, reviews, workshop } from '../data'
import Seo from '../components/Seo'

const Arw = () => (
  <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

/* ---------------- HERO ---------------- */
function Hero() {
  const [ready, setReady] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = imgRef.current
        if (!el) return
        const y = Math.min(window.scrollY, 900)
        el.style.transform = `translate3d(0, ${y * 0.13}px, 0) scale(1.06)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className={`hero${ready ? ' ready' : ''}`}>
      <div className="hero-bg">
        <div className="hero-img frame grain" ref={imgRef}>
          <img
            src="/img/hero-counter.jpg"
            alt="The trade counter at Birmingham Auto Parts, shelves stacked with boxed car parts"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero-scrim" />
      </div>

      <div className="hero-in shell-wide">
        <div className="hero-copy">
          <div className="hero-eye">
            <span className="ticket">
              <span className="dot pulse" aria-hidden="true" />
              {biz.category} · Lea Village B33
            </span>
          </div>

          <h1 className="display d1 hero-h">
            <span className={`rv-mask${ready ? ' in' : ''}`} style={{ ['--d' as string]: '120ms' }}>
              <span>The part&apos;s</span>
            </span>
            <span className={`rv-mask${ready ? ' in' : ''}`} style={{ ['--d' as string]: '220ms' }}>
              <span>on the shelf.</span>
            </span>
            <span className={`rv-mask${ready ? ' in' : ''} hero-h-amber`} style={{ ['--d' as string]: '320ms' }}>
              <span>The fitter&apos;s out the back.</span>
            </span>
          </h1>

          <p className="lede hero-lede">
            A motor factor and a workshop at the same address. Buy the brake discs, the battery or the
            blades over the counter — then have them fitted here, the same day where we can.
          </p>

          <div className="hero-cta">
            <a href={biz.phoneHref} className="btn">
              Call {biz.phoneDisplay}
              <Arw />
            </a>
            <Link to="/parts" className="btn btn-ghost">
              See what we stock
              <Arw />
            </Link>
          </div>

          <div className="hero-proof">
            <div className="hp">
              <strong className="display hp-n">
                <Counter to={biz.rating} decimals={1} />
              </strong>
              <span className="mono hp-l">Google rating</span>
            </div>
            <span className="hp-div" aria-hidden="true" />
            <div className="hp">
              <strong className="display hp-n">
                <Counter to={biz.reviewCount} />
              </strong>
              <span className="mono hp-l">Reviews</span>
            </div>
            <span className="hp-div" aria-hidden="true" />
            <div className="hp">
              <strong className="display hp-n">
                <Counter to={65} />
              </strong>
              <span className="mono hp-l">Mention the staff</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-foot shell-wide">
        <span className="mono hero-scroll">
          <span className="hero-scroll-line" aria-hidden="true" />
          Scroll
        </span>
        <span className="mono hero-open">Opens {biz.opensFri} Friday</span>
      </div>
    </section>
  )
}

/* ---------------- TICKER ---------------- */
function Ticker() {
  const items = [
    'Brake pads & discs', 'Batteries', 'Bulbs', 'Wiper blades', 'MOT',
    'Same-day repair', 'In-store pick-up', 'Delivery', 'Counter advice',
  ]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <div className="ticker-run" key={k}>
            {items.map((it) => (
              <span className="ticker-i" key={it + k}>
                {it}
                <span className="ticker-dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- INTRO ---------------- */
function Intro() {
  return (
    <section className="section intro light">
      <div className="shell">
        <div className="intro-grid">
          <div className="intro-l">
            <Reveal><p className="eyebrow">Who we are</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display d2 intro-h">
                A small shop that keeps
                <span className="ital"> the shelves working hard.</span>
              </h2>
            </Reveal>
          </div>

          <div className="intro-r">
            <Reveal delay={120}>
              <p className="lede intro-p">
                Most people buy a part in one place and pay someone else to fit it. That means two
                journeys, two margins and two people to chase when something is not right.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="intro-p2">
                We put the counter and the ramp under one roof on Lea Village. You can walk in for a
                bulb, or leave the car with us for brakes and an MOT. Either way you speak to the
                people who did the work — which is why sixty-five reviewers have bothered to mention
                the staff by name.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <Link to="/about" className="tlink amber intro-link">
                Our story <Arw />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="intro-strip shell">
        {[
          { k: 'In stock', v: 'Walk out with it' },
          { k: 'Fitted here', v: 'Workshop on site' },
          { k: 'Pick-up', v: 'At the counter' },
          { k: 'Delivery', v: 'To you' },
        ].map((s, i) => (
          <Reveal key={s.k} delay={i * 70} className="istrip">
            <span className="mono istrip-k">{s.k}</span>
            <span className="istrip-v">{s.v}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------------- COUNTER LINES (horizontal scroll) ---------------- */
function CounterLines() {
  const railRef = useRef<HTMLDivElement>(null)
  const [prog, setProg] = useState(0)

  const onScroll = () => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProg(max > 0 ? el.scrollLeft / max : 0)
  }

  const nudge = (dir: number) => {
    const el = railRef.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.7), behavior: 'smooth' })
  }

  return (
    <section className="section lines" id="counter">
      <div className="shell-wide">
        <div className="lines-head">
          <div>
            <Reveal><p className="eyebrow">Over the counter</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display d2 lines-h">
                The jobs people<br />
                <span className="ital">actually come in for.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="lines-aside">
            <p className="lines-p">
              These are the four lines our reviewers name most often on Google. Every one of them can
              be bought at the counter and fitted out the back.
            </p>
            <div className="lines-nav">
              <button className="rbtn" onClick={() => nudge(-1)} aria-label="Previous">
                <svg width="15" height="11" viewBox="0 0 14 10" fill="none"><path d="M5 1L1 5l4 4M1 5h13" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
              <button className="rbtn" onClick={() => nudge(1)} aria-label="Next">
                <svg width="15" height="11" viewBox="0 0 14 10" fill="none"><path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="rail" ref={railRef} onScroll={onScroll}>
        <div className="rail-pad" aria-hidden="true" />
        {counter.map((c, i) => (
          <Reveal key={c.n} delay={i * 60} className="card">
            <article>
              <div className="card-img frame hoverable grain">
                <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
                <span className="card-n mono">{c.n}</span>
                <span className="card-tag mono">{c.tag}</span>
              </div>
              <div className="card-body">
                <h3 className="display d4 card-t">{c.title}</h3>
                <p className="mono card-line">{c.line}</p>
                <p className="card-d">{c.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
        <div className="rail-pad" aria-hidden="true" />
      </div>

      <div className="shell-wide">
        <div className="rail-bar" aria-hidden="true">
          <span className="rail-fill" style={{ transform: `scaleX(${0.24 + prog * 0.76})` }} />
        </div>
        <div className="lines-foot">
          <Link to="/parts" className="tlink amber">Everything we stock <Arw /></Link>
          <span className="mono lines-note">Not listed? Ring the counter with your registration.</span>
        </div>
      </div>
    </section>
  )
}

/* ---------------- WHY ---------------- */
function Why() {
  const [active, setActive] = useState(0)
  return (
    <section className="section why light">
      <div className="shell">
        <div className="why-head">
          <Reveal><p className="eyebrow">Why here</p></Reveal>
          <Reveal delay={80}>
            <h2 className="display d2 why-h">
              Four reasons people<br />drive past the chains.
            </h2>
          </Reveal>
        </div>

        <div className="why-grid">
          <div className="why-list">
            {pillars.map((p, i) => (
              <Reveal
                key={p.n}
                delay={i * 70}
                className={`wrow${active === i ? ' on' : ''}`}
              >
                {/* Emphasis only — all copy stays readable, so this is not a control */}
                <div className="wrow-btn" onMouseEnter={() => setActive(i)}>
                  <span className="mono wrow-n">{p.n}</span>
                  <div className="wrow-main">
                    <h3 className="display d4 wrow-t">{p.t}</h3>
                    <p className="wrow-d">{p.d}</p>
                  </div>
                  <span className="wrow-mark" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path d="M1 13L13 1M13 1H4M13 1v9" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="why-vis">
            <div className="why-img frame grain">
              <img
                src="/img/workshop-bay.jpg"
                alt="A car raised on the two-post lift in the workshop bay with a wheel removed"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="why-plate">
              <span className="mono why-plate-k">On site</span>
              <p className="display d4 why-plate-v">Counter and ramp, metres apart.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- WORKSHOP ---------------- */
function Workshop() {
  return (
    <section className="section shop">
      <div className="shell-wide">
        <div className="shop-grid">
          <Reveal className="shop-vis">
            <div className="shop-img frame grain">
              <img
                src="/img/counter-hands.jpg"
                alt="A boxed part handed over the counter from a mechanic to a customer"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <div className="shop-copy">
            <Reveal><p className="eyebrow">Out the back</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display d2 shop-h">
                Buy the part.<br />
                <span className="ital">Leave with it fitted.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="lede shop-p">
                The workshop is what turns a parts shop into a fix. One team, one bill, and someone to
                talk to if it is not right.
              </p>
            </Reveal>

            <div className="shop-list">
              {workshop.map((w, i) => (
                <Reveal key={w.k} delay={180 + i * 70} className="srow">
                  <span className="mono srow-k">{w.k}</span>
                  <div>
                    <h3 className="srow-t">{w.t}</h3>
                    <p className="srow-d">{w.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={430}>
              <Link to="/workshop" className="tlink amber shop-link">Workshop services <Arw /></Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- PROOF ---------------- */
function Proof() {
  return (
    <section className="section proof light">
      <div className="shell">
        <div className="proof-head">
          <div>
            <Reveal><p className="eyebrow">What people write</p></Reveal>
            <Reveal delay={80}>
              <h2 className="display d2 proof-h">
                <Counter to={biz.reviewCount} /> reviews.<br />
                <span className="ital">{biz.rating} out of five.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="proof-tags">
            <p className="mono proof-tags-k">Google counts these mentions</p>
            <div className="tagset">
              {mentions.map((m) => (
                <span className="tag" key={m.label}>
                  {m.label}
                  <span className="tag-n num">{m.count}</span>
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="quotes">
          {reviews.slice(0, 3).map((r, i) => (
            <Reveal key={r.name + i} delay={i * 90} className={`quote q${i}`}>
              <figure>
                <span className="mono quote-topic">{r.topic}</span>
                <blockquote className="quote-q">“{r.quote}”</blockquote>
                <figcaption className="quote-by">
                  <span className="quote-name">{r.name}</span>
                  <span className="mono quote-meta">{r.meta}{r.when ? ` · ${r.when}` : ''}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="proof-foot">
          <p className="proof-note">
            Reviews shown as published on Google. Like any shop with 244 of them, not every one is
            five stars — we would rather you read the lot.
          </p>
          <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="tlink">
            Read all {biz.reviewCount} on Google <Arw />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- STORY ---------------- */
function Story() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const p = (window.innerHeight - r.top) / (window.innerHeight + r.height)
        const img = el.querySelector('img') as HTMLImageElement | null
        if (img) img.style.transform = `translate3d(0, ${(p - 0.5) * -50}px, 0) scale(1.14)`
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="story" ref={ref}>
      <div className="story-bg frame grain">
        <img src="/img/street.jpg" alt="The local shopping parade at Lea Village at dusk" loading="lazy" decoding="async" />
      </div>
      <div className="story-scrim" />
      <div className="shell story-in">
        <Reveal><p className="eyebrow">Lea Village</p></Reveal>
        <Reveal delay={90}>
          <p className="display d3 story-q">
            “Small shop but loads of stock nice and handy and keeping small business in work”
          </p>
        </Reveal>
        <Reveal delay={170}>
          <p className="mono story-by">From the review summary on our Google listing</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- CTA ---------------- */
function Cta() {
  return (
    <section className="section cta">
      <div className="shell">
        <Reveal className="cta-in">
          <p className="eyebrow bare mono cta-eye">Two ways to start</p>
          <h2 className="display d2 cta-h">
            Tell us the car.<br />
            <span className="amber-txt">We will tell you the price.</span>
          </h2>
          <p className="lede cta-p">
            Have your registration to hand and we can check the shelf while you are on the phone. If it
            needs fitting, we will tell you when a bay is free.
          </p>
          <div className="cta-row">
            <a href={biz.phoneHref} className="btn cta-btn">
              Call {biz.phoneDisplay}
              <Arw />
            </a>
            <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {biz.street}, {biz.postcode}
              <Arw />
            </a>
          </div>
          <p className="mono cta-note">In-store pick-up · Delivery · Opens {biz.opensFri} Friday</p>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        title="Birmingham Auto Parts — Car Parts & Same-Day Fitting, Lea Village B33"
        desc="Parts counter and workshop on Lea Village, Birmingham B33. Brakes, batteries, bulbs and wipers in stock and fitted on site. Call 0121 784 2938."
      />
      <Hero />
      <Ticker />
      <Intro />
      <CounterLines />
      <Why />
      <Workshop />
      <Proof />
      <Story />
      <Cta />
    </>
  )
}
