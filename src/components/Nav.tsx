import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { biz, nav } from '../data'

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const last = useRef(0)
  const loc = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setStuck(y > 24)
      setHidden(y > 460 && y > last.current && !open)
      last.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => { setOpen(false) }, [loc.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className={`nav${stuck ? ' stuck' : ''}${hidden ? ' up' : ''}${open ? ' open' : ''}`}>
        <div className="nav-in shell-wide">
          <Link to="/" className="brand" aria-label={`${biz.name} — home`}>
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="30" height="30">
                <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="2.4" opacity="0.35" />
                <circle cx="20" cy="20" r="4.6" fill="currentColor" />
                <path d="M20 6v6M20 28v6M6 20h6M28 20h6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand-txt">
              <span className="brand-l1">Birmingham</span>
              <span className="brand-l2">Auto Parts</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `nlink${isActive ? ' on' : ''}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-act">
            <a href={biz.phoneHref} className="nav-tel">
              <span className="dot pulse" aria-hidden="true" />
              <span>{biz.phoneDisplay}</span>
            </a>
            <Link to="/visit" className="btn nav-btn">
              Find the counter
              <svg className="arw" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M9 1l4 4-4 4M13 5H0" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
            <button
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
        <div className="nav-rule" />
      </header>

      <div className={`sheet${open ? ' show' : ''}`} aria-hidden={!open}>
        <div className="sheet-in">
          <div className="sheet-links">
            {nav.map((n, i) => (
              <NavLink key={n.to} to={n.to} style={{ transitionDelay: `${90 + i * 55}ms` }} className="sheet-l">
                <span className="num sheet-n">0{i + 1}</span>
                {n.label}
              </NavLink>
            ))}
          </div>
          <div className="sheet-foot">
            <a href={biz.phoneHref} className="sheet-tel">{biz.phoneDisplay}</a>
            <p className="mono sheet-addr">
              {biz.street}<br />{biz.city} {biz.postcode}
            </p>
            <Link to="/visit" className="btn">Find the counter</Link>
          </div>
        </div>
      </div>
    </>
  )
}
