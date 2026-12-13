import { useEffect, useState } from 'react'
import HelpModal from './HelpModal.jsx'
import {
  CONTACT,
  QR_GROUP,
  EMERGENCY,
  INCIDENTS,
  GUIDANCE,
  PHRASES,
  NETWORK,
  CASES,
  STATS,
} from './config.js'

const NAV = [
  ['guide', 'Emergency Guide'],
  ['network', 'Support Network'],
  ['response', 'Our Response'],
  ['contact', 'Contact'],
]

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.querySelectorAll('.reveal').forEach((n) => n.classList.add('visible'))
  el.classList.add('visible')
  const header = document.querySelector('.top')
  const offset = (header ? header.offsetHeight : 72) - 1
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' })
  history.replaceState(null, '', `#${id}`)
}

function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('visible'))
      return
    }
    document.body.classList.add('motion')
    const ob = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            ob.unobserve(e.target)
          }
        }),
      { threshold: 0.09 }
    )
    els.forEach((e) => ob.observe(e))
    return () => ob.disconnect()
  }, [])
}

function useScrollState() {
  const [active, setActive] = useState('guide')
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => {
      const y = scrollY + Math.min(innerHeight * 0.34, 260)
      let id = 'guide'
      for (const [k] of NAV) {
        const el = document.getElementById(k)
        if (el && el.offsetTop <= y) id = k
      }
      setActive(id)
      setScrolled(scrollY > 220)
      setProgress((100 * scrollY) / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return { active, progress, scrolled }
}

function Head({ eyebrow, title, children }) {
  return (
    <header className="section-head reveal">
      {eyebrow && (
        <div className="eyebrow">
          <span>{eyebrow[0]}</span>{eyebrow[1]}
        </div>
      )}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}

function EmergencyCard({ num, label, desc, kind }) {
  return (
    <a className={`emergency-card ${kind}`} href={`tel:${num}`} aria-label={label}>
      <div className="num">{num}</div>
      <div className="label">{label}</div>
      <div className="desc">{desc}</div>
    </a>
  )
}

export default function App() {
  const [help, setHelp] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const { active, progress, scrolled } = useScrollState()
  useReveal()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (innerWidth > 760) setMenuOpen(false)
    }
    addEventListener('keydown', onKey)
    addEventListener('resize', onResize)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (!id) return
    const t = setTimeout(() => scrollToId(id), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="container nav">
          <a
            className="brandlock"
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              history.replaceState(null, '', '#top')
            }}
          >
            <img src="/images/ciso-logo.png" alt="CISO logo" />
            <span>
              <b>CISO</b>
              <small>Care for International Students Off-Campus</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Open menu"
          >
            ☰
          </button>
          <nav
            className={`navlinks ${menuOpen ? 'open' : ''}`}
            aria-label="Page sections"
          >
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                aria-current={active === id ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setMenuOpen(false)
                  scrollToId(id)
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <button className="btn small help-nav" onClick={() => setHelp(true)}>
            Ask for help
          </button>
        </div>
        <div className="reading-progress" style={{ width: progress + '%' }} aria-hidden="true" />
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="hero reveal">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span>01</span>Care for International Students&nbsp;Off-Campus
              </div>
              <h1>CISO</h1>
              <p className="intro">
                CISO helps international students in China get emergency assistance when university
                offices are closed. Call the right number, follow the steps, and show the Chinese
                phrase card to local authorities.
              </p>
              <div className="hero-actions">
                <button className="btn-help big" onClick={() => setHelp(true)}>
                  Ask for help now
                </button>
                <a
                  className="btn"
                  href="#guide"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('guide')
                  }}
                >
                  Emergency Guide ↓
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <img
                src="/images/campus.jpg"
                alt="International students on campus"
                loading="eager"
              />
              <figcaption>Off-campus support, on call.</figcaption>
            </figure>
          </div>
          <div className="hero-bottom container">
            <span>No student faces an emergency alone.</span>
            <a
              href="#guide"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('guide')
              }}
            >
              Scroll to guide ↓
            </a>
          </div>
        </section>

        {/* Statistics (Brief F) — exact figures only */}
        <section id="stats" className="section tint reveal">
          <div className="container">
            <Head
              eyebrow={['02', 'Our response in numbers']}
              title="Emergency support at a glance"
            />
            <div className="metrics four">
              {STATS.map((s) => (
                <div key={s.value} className="stat reveal">
                  <strong>{s.value}</strong>
                  <b>{s.label}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Guide (Brief A, B, C, D) */}
        <section id="guide" className="section">
          <div className="container">
            <Head
              eyebrow={['03', 'What happened?']}
              title="Emergency Guide"
              children="Pick your situation. Call the right number. Follow the steps. Show the phrase card."
            />

            {/* Emergency contacts — large blocks */}
            <div className="contact-grid reveal">
              <h3>Emergency numbers in China</h3>
              <p className="muted">These numbers work everywhere, even without SIM credit.</p>
              <div className="emergency-row">
                {EMERGENCY.map((x) => {
                  let kind = 'slate'
                  if (x.num === '120' || x.num === '110') kind = 'red'
                  if (x.num === '122') kind = 'orange'
                  return <EmergencyCard key={x.num} {...x} kind={kind} />
                })}
              </div>
            </div>

            {/* Triage */}
            <div className="triage reveal">
              <h3>Identify your situation</h3>
              <div className="incident-options">
                {INCIDENTS.map((inc) => (
                  <button
                    key={inc}
                    className={`inc-btn ${selected === inc ? 'active' : ''}`}
                    onClick={() => (selected === inc ? setSelected(null) : setSelected(inc))}
                  >
                    {inc}
                  </button>
                ))}
              </div>
            </div>

            {/* Step-by-step guidance */}
            {selected && (
              <div className="guidance-panel reveal">
                <div className="guidance-header">
                  <h3>{GUIDANCE[selected].title}</h3>
                  <p>Follow these steps in order.</p>
                </div>
                <ol className="guidance-steps">
                  {GUIDANCE[selected].steps.map((s, i) => (
                    <li key={i} className="step-item">
                      <span className="step-num">{i + 1}</span>
                      <div>
                        <strong>{s.action}</strong>
                        <p>{s.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Chinese phrases */}
            <div className="phrases reveal">
              <h3>Chinese phrases to show authorities</h3>
              <p className="muted">
                Show these to police, medical staff, or responders. Tap to copy.
              </p>
              <div className="phrase-grid">
                {PHRASES.map((cat) => (
                  <div key={cat.category} className="phrase-card reveal">
                    <h4>{cat.category}</h4>
                    {cat.items.map((item, i) => (
                      <div
                        key={i}
                        className="phrase-item"
                        onClick={() => navigator.clipboard.writeText(item.cn)}
                      >
                        <div className="cn">{item.cn}</div>
                        <div className="en">{item.en}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Support Network (Brief E) */}
        <section id="network" className="section tint reveal">
          <div className="container">
            <Head
              eyebrow={['04', 'Who helps you']}
              title="Emergency Response Network"
              children="These organizations and people work together to support international students off-campus."
            />
            <div className="network-grid">
              {NETWORK.map((n, i) => (
                <div key={n.role} className="network-card reveal" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="network-icon">{i + 1}</div>
                  <h4>{n.role}</h4>
                  <p>{n.desc}</p>
                </div>
              ))}
              <div className="network-flow reveal">
                <div className="flow-label">Working together</div>
                <div className="flow-line"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Response / Case Documentation (Brief G) */}
        <section id="response" className="section dark reveal">
          <div className="container">
            <Head
              eyebrow={['05', 'Documented responses']}
              title="Our Response"
              children="Real cases we have supported. Photos and stories show how CISO helps students off-campus."
            />
            <div className="case-grid">
              {CASES.map((c, i) => (
                <article key={c.title} className="case-card reveal" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="case-image">
                    <img src={c.image} alt={c.title} />
                    <span className="case-date">{c.date}</span>
                  </div>
                  <div className="case-content">
                    <h3>{c.title}</h3>
                    <ul className="case-steps">
                      {c.steps.map((s, j) => (
                        <li key={j}>{s}</li>
                      ))}
                    </ul>
                    <span className="case-status">{c.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section dark contact-band reveal">
          <div className="container contact">
            <div>
              <Head eyebrow={['06', 'Contact CISO']} title="Need help or have a question?" />
              <p className="body-copy">
                Contact the CISO contact person by phone or scan the WeChat code. In an emergency,
                use the Ask for help button above.
              </p>
              <a className="phone" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
                {CONTACT.phone}
              </a>
              {CONTACT.wechatId && <p className="muted">WeChat ID: {CONTACT.wechatId}</p>}
            </div>
            <img className="qr" src={CONTACT.qr} alt={`WeChat QR code of ${CONTACT.name}`} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-line">
          <div className="footer-main">
            <span>CISO · Care for International Students Off-Campus</span>
            <span>Together, we care for our community.</span>
          </div>
          {/* QR bar for WeChat group — replace the image file weekly */}
          <div className="qr-bar reveal">
            <img src={QR_GROUP.src} alt={QR_GROUP.alt} />
            <div className="qr-text">
              <strong>Join our WeChat support group</strong>
              <span>Scan to connect with volunteers and students</span>
            </div>
          </div>
        </div>
      </footer>

      {scrolled && (
        <button className="btn-help float" onClick={() => setHelp(true)}>
          Ask for help
        </button>
      )}
      {help && <HelpModal onClose={() => setHelp(false)} />}
    </>
  )
}
