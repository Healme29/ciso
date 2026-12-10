import { useEffect, useState } from 'react'
import HelpModal from './HelpModal.jsx'
import { CONTACT } from './config.js'

const NAV = [
  ['about', 'About'], ['teams', 'Teams'], ['work', 'Our work'],
  ['plan', 'This semester'], ['contact', 'Contact'],
]

const DIVISIONS = [
  { title: 'Emergency First Responders', text: 'Immediate on-the-ground support during accidents, sudden illness and urgent difficulties. We help students reach professional assistance and keep university staff informed.' },
  { title: 'Volunteer Training Lead', text: 'Prepares volunteers to support students with confidence and care, through training drills, practical workshops and clear procedures.' },
  { title: 'Communication Officer', text: 'Manages official announcements, safety alerts and community channels, keeping students informed through clear and timely communication.', tag: '11 members' },
  { title: 'Administrative Support', text: 'Maintains accurate records, organises documentation and coordinates logistics to keep CISO activities running smoothly.', tag: '4 members' },
]

const CASES = [
  { date: '19 March 2026', title: 'Traffic accident support', status: 'Record status: solved', steps: [
    'A collision injured students riding an e-bike.',
    'Volunteers called the police and assisted with medical needs.',
    'Accompanied the students to the police station and helped resolve the case.',
  ] },
  { date: '11–12 October 2026', title: 'Overnight hospital support', status: 'Support continued into the morning', steps: [
    'Hospital transfer and treatment for a deep head wound.',
    'Accompanied the student through examination and stitches.',
    'Helped at home with food, medication and follow-up.',
  ] },
]

const BEYOND = [
  ['Insurance guidance', 'Step-by-step claim instructions in a presentation and infographic.'],
  ['Community communication', 'Safety notices and holiday reminders shared across student groups.'],
  ['Everyday support', 'Freshman reception, orientation and organised volunteer duty.'],
]

const PLAN = [
  { title: 'Red Cross training', status: 'Planned invitation', text: 'We will invite the Red Cross to train our volunteers in first aid and emergency response. Dates will be confirmed with the trainers.' },
  { title: 'CISO website', status: 'In development', text: 'A single place to ask for help and reach CISO, shared for feedback as it grows.' },
  { title: 'Volunteer readiness', status: 'Proposed priority', text: 'Practise team communication and response coordination, review case experiences and keep records accurate.' },
  { title: 'Community & feedback', status: 'Proposed priority', text: 'Share safety notices and off-campus guidance, support orientation and collect member ideas for our activities.' },
]

function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visible')); return }
    document.body.classList.add('motion')
    const ob = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); ob.unobserve(e.target) }
    }), { threshold: 0.09 })
    els.forEach(e => ob.observe(e))
    return () => ob.disconnect()
  }, [])
}

function useScrollState() {
  const [active, setActive] = useState('about')
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const y = scrollY + Math.min(innerHeight * 0.34, 260)
      let id = 'about'
      for (const [k] of NAV) { const el = document.getElementById(k); if (el && el.offsetTop <= y) id = k }
      setActive(id)
      setProgress(100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return { active, progress }
}

function Head({ eyebrow, title, children }) {
  return (
    <header className="section-head reveal">
      {eyebrow && <div className="eyebrow"><span>{eyebrow[0]}</span>{eyebrow[1]}</div>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}

export default function App() {
  const [help, setHelp] = useState(false)
  const { active, progress } = useScrollState()
  useReveal()

  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <div className="container nav">
        <a className="brandlock" href="#top">
          <img src="/images/ciso-logo.png" alt="CISO logo" />
          <span><b>CISO</b><small>NJUPT</small></span>
        </a>
        <nav className="navlinks" aria-label="Page sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <button className="btn small help-nav" onClick={() => setHelp(true)}>Ask for help</button>
      </div>
      <div className="reading-progress" style={{ width: progress + '%' }} aria-hidden="true" />
    </header>

    <main id="main">
      <section id="top" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-logos">
              <img src="/images/njupt-logo.png" alt="Nanjing University of Posts and Telecommunications" />
              <img src="/images/ciso-logo.png" alt="" aria-hidden="true" />
            </div>
            <div className="eyebrow">Care for International Students Off-Campus</div>
            <h1>CISO</h1>
            <p className="intro">CISO helps international students navigate emergencies, hospital visits and communication with university staff and local services.</p>
            <div className="hero-actions">
              <button className="btn-help big" onClick={() => setHelp(true)}>Ask for help now</button>
              <a className="btn" href="#about">Explore CISO ↓</a>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>Nanjing University of Posts and Telecommunications</span>
          <a href="#about">Scroll to discover ↓</a>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container split">
          <Head eyebrow={['01', 'Why CISO matters']} title="Support when it matters most" />
          <div className="reveal">
            <p className="statement">Living off-campus can mean facing unfamiliar situations far from home.</p>
            <p className="body-copy">Through practical support and follow-up, we help build a community where students feel connected and supported.</p>
          </div>
        </div>
      </section>

      <section id="teams" className="section tint">
        <div className="container">
          <Head eyebrow={['02', 'Our four divisions']} title="Four teams, one response">
            Each division supports students off-campus in a different way.
          </Head>
          <div className="grid4">
            {DIVISIONS.map(d => (
              <article key={d.title} className="system-card reveal">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                {d.tag && <span className="pill">{d.tag}</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section dark">
        <div className="container">
          <Head eyebrow={['03', 'Our work in action']} title="Real cases, real follow-up">
            Every reported case is documented in a central record, so CISO can coordinate support and follow up with students.
          </Head>
          <div className="metrics three reveal">
            <div className="stat"><strong>15</strong><b>Cases recorded</b></div>
            <div className="stat"><strong>14</strong><b>Marked solved</b></div>
            <div className="stat lemon"><strong>1</strong><b>Awaiting status update</b></div>
          </div>
          <div className="grid2 cases">
            {CASES.map(c => (
              <article key={c.title} className="panel reveal">
                <div className="number-tag">{c.date}</div>
                <h3>{c.title}</h3>
                <div className="timeline">
                  {c.steps.map(s => <div key={s} className="timeline-item"><p>{s}</p></div>)}
                </div>
                <p className="case-status">{c.status}</p>
              </article>
            ))}
          </div>
          <div className="grid3 beyond reveal">
            {BEYOND.map(([t, d]) => (
              <div key={t} className="beyond-item"><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="plan" className="section">
        <div className="container">
          <Head eyebrow={['04', 'Our semester plan']} title="What we are building next" />
          <div className="grid4">
            {PLAN.map(p => (
              <article key={p.title} className="plan-card reveal">
                <span className="pill">{p.status}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section tint">
        <div className="container contact">
          <div>
            <Head eyebrow={['05', 'Contact']} title="Need help or have a question?" />
            <p className="body-copy">Contact the CISO contact person by phone or scan the WeChat code. In an emergency, use the Ask for help button.</p>
            <a className="phone" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            {CONTACT.wechatId && <p className="muted">WeChat ID: {CONTACT.wechatId}</p>}
          </div>
          <img className="qr" src={CONTACT.qr} alt={`WeChat QR code of ${CONTACT.name}`} />
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-line">
        <span>CISO · Care for International Students Off-Campus · NJUPT</span>
        <span>Together, we care for our community.</span>
      </div>
    </footer>

    <button className="btn-help float" onClick={() => setHelp(true)}>Ask for help</button>
    {help && <HelpModal onClose={() => setHelp(false)} />}
  </>)
}
