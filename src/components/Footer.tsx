import { Link } from 'react-router-dom'
import { biz, nav } from '../data'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="shell-wide">
        <Reveal className="foot-top">
          <p className="eyebrow">Lea Village, B33</p>
          <h2 className="display d2 foot-h">
            Ring the counter.<br />
            <span className="ital">We will tell you if it is on the shelf.</span>
          </h2>
          <div className="foot-cta">
            <a href={biz.phoneHref} className="btn">
              {biz.phoneDisplay}
              <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Directions
            </a>
          </div>
        </Reveal>

        <div className="foot-grid">
          <div className="fcol fcol-wide">
            <span className="mono fk">Where</span>
            <address className="faddr">
              {biz.street}<br />
              {biz.city} {biz.postcode}<br />
              {biz.country}
            </address>
            <p className="mono fplus">Plus code {biz.plusCode}</p>
          </div>

          <div className="fcol">
            <span className="mono fk">Contact</span>
            <a href={biz.phoneHref} className="flink">{biz.phoneDisplay}</a>
            <p className="fmeta">Opens {biz.opensFri} Friday</p>
            <p className="fneeded">NEEDED[full opening hours, email address]</p>
          </div>

          <div className="fcol">
            <span className="mono fk">Pages</span>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="flink">{n.label}</Link>
            ))}
            <Link to="/visit#faq" className="flink">FAQs</Link>
          </div>

          <div className="fcol">
            <span className="mono fk">How to buy</span>
            {biz.fulfilment.map((f) => (
              <p key={f} className="fmeta">{f}</p>
            ))}
            <a href={biz.mapsHref} target="_blank" rel="noopener noreferrer" className="flink">
              Google listing
            </a>
            <p className="fneeded">NEEDED[social profiles]</p>
          </div>
        </div>

        <div className="foot-base">
          <p className="mono">© {new Date().getFullYear()} {biz.name}</p>
          <p className="mono foot-rating">
            <span className="dot" aria-hidden="true" />
            {biz.rating} from {biz.reviewCount} Google reviews
          </p>
          <p className="mono foot-legal">
            <span>Privacy</span>
            <span aria-hidden="true">·</span>
            <span>Terms</span>
            <span className="fneeded inline">NEEDED[legal copy]</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
