import { useState } from 'react'
import HelpModal from './HelpModal.jsx'
import { CONTACT } from './config.js'

const DIVISIONS = [
  ['Emergency First Responders', 'On-the-ground support during accidents, sudden illness and urgent difficulties: we respond quickly, coordinate hospital visits and keep university staff informed.'],
  ['Volunteer Training', 'Prepares volunteers through drills, practical workshops and clear procedures, with first-aid training planned this semester.'],
  ['Communication', 'Shares official announcements, safety alerts and holiday reminders so students stay informed and connected.'],
  ['Administrative Support', 'Keeps accurate case records, documentation and logistics so every request gets followed up.'],
]
const STORIES = [
  ['19 March 2026', 'Traffic accident support', 'Two students on an e-bike were hit by a turning car. Volunteers called the police, helped with medical needs and accompanied them to the police station until the case was resolved.'],
  ['11–12 October 2026', 'Overnight hospital support', 'A student with a deep head wound was taken to hospital and accompanied through examination and stitches, then helped at home with food and medication. Support lasted until 4:30 am.'],
]
const PLAN = [
  ['Red Cross training', 'Inviting the Red Cross to train volunteers in first aid and emergency response.'],
  ['CISO website', 'One place to ask for help and reach CISO.'],
  ['Volunteer readiness', 'Practising communication, reviewing past cases and keeping records accurate.'],
  ['Community and feedback', 'Safety notices, orientation support and member ideas shaping the semester.'],
]

export default function App() {
  const [help, setHelp] = useState(false)
  return (<>
    <header className="nav">
      <a href="#top" className="brand"><img src="/images/ciso-logo.png" alt="" />CISO</a>
      <nav><a href="#about">About</a><a href="#teams">Teams</a><a href="#work">Our work</a><a href="#contact">Contact</a></nav>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-logos"><img src="/images/njupt-logo.png" alt="NJUPT" /><img src="/images/ciso-logo.png" alt="CISO" /></div>
        <h1>CISO</h1>
        <p className="tagline">Care for International Students Off Campus</p>
        <p className="lead">Hurt, sick or in trouble off campus? CISO volunteers at NJUPT can come to you.</p>
        <button className="btn-help big" onClick={() => setHelp(true)}>Ask for help now</button>
      </section>

      <section id="about" className="sec">
        <div className="wrap split">
          <h2>Support when it matters most</h2>
          <div>
            <p>Living off campus can mean facing unfamiliar situations far from home. CISO helps international students through emergencies, hospital visits and communication with university staff and local services.</p>
            <p>Through practical support and follow-up, we build a community where students feel connected and supported.</p>
          </div>
        </div>
      </section>

      <section id="teams" className="sec tint">
        <div className="wrap">
          <h2>Four teams, one response</h2>
          <div className="grid4">{DIVISIONS.map(([t, d]) => <div className="div" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>

      <section id="work" className="sec dark">
        <div className="wrap">
          <h2>Our work in action</h2>
          <div className="stats"><div><b>15</b>cases recorded</div><div><b>14</b>solved</div><div><b>4:30 am</b>longest night on duty</div></div>
          <div className="stories">{STORIES.map(([d, t, x]) => <article key={t}><time>{d}</time><h3>{t}</h3><p>{x}</p></article>)}</div>
          <p className="beyond">Beyond emergencies, we guide students through insurance claims, share safety notices and help with freshman reception and orientation.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>This semester</h2>
          <ol className="plan">{PLAN.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section id="contact" className="sec tint">
        <div className="wrap contact">
          <div>
            <h2>Need help or have a question?</h2>
            <p>Contact the CISO contact person by phone or scan the WeChat code. In an emergency, press <strong>Ask for help</strong>.</p>
            <a className="phone" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            {CONTACT.wechatId && <p>WeChat ID: {CONTACT.wechatId}</p>}
          </div>
          <img className="qr" src={CONTACT.qr} alt="WeChat QR code of the CISO contact person" />
        </div>
      </section>
    </main>

    <footer><span>CISO · Nanjing University of Posts and Telecommunications</span><span>Together, we care for our community.</span></footer>
    <button className="btn-help float" onClick={() => setHelp(true)}>Ask for help</button>
    {help && <HelpModal onClose={() => setHelp(false)} />}
  </>)
}
