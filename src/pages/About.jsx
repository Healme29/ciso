import { Link } from 'react-router-dom'
import { STATS, NETWORK } from '../config.js'

export default function About() {
  return (
    <>
      <section className="hero reveal">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="gold-line" />
            <h1>The team you can trust.</h1>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.7, maxWidth: '56ch', marginBottom: 28 }}>
              CISO (Care for International Students Off-Campus) is a student-led response network at
              NJUPT, under the College of Overseas Education. We protect and support international
              students who live off campus.
            </p>
            <Link to="/get-help" className="btn-help">
              Get Help
            </Link>
          </div>
          <div className="hero-photo">
            <img src="/images/campus.jpg" alt="CISO team" />
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <div className="gold-line" />
            <h2>Our mission</h2>
            <p className="muted">No international student faces an emergency alone.</p>
          </div>
          <div style={{ maxWidth: '62ch', color: 'var(--secondary-text)', fontSize: '17px', lineHeight: '1.7' }}>
            <p>
              CISO exists because university offices close, but emergencies do not. When an
              international student living off campus needs help at night, on a weekend, or during a
              holiday, we are the first point of contact.
            </p>
            <p>
              Our volunteers are trained to respond quickly, coordinate with the right organizations,
              and stay with students until they are safe. Every case is documented so the next
              student gets help faster.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics — dark section (Brief F) */}
      <section className="section dark reveal">
        <div className="container">
          <div className="section-head" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 64px' }}>
            <div className="gold-line" style={{ margin: '0 auto 20px' }} />
            <h2>Our response in numbers</h2>
            <p className="muted">Demonstration figures — to be confirmed by the organization.</p>
          </div>
          <div className="stats-grid">
            {STATS.map((s, i) => {
              const goldCount = i === 0 ? 19 : i === 1 ? 13 : i === 2 ? 18 : 39
              return (
                <div key={s.value} className="stat-scene">
                  <div className="stat-bg" />
                  <div className="stat-content">
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                  <div className="spheres">
                    {Array.from({ length: goldCount }, (_, k) => (
                      <div key={k} className={`sphere ${k < goldCount ? 'gold' : ''} float`} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Support network (Brief E) */}
      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <div className="gold-line" />
            <h2>Support network</h2>
            <p className="muted">These organizations and people work together to support international students off-campus.</p>
          </div>
          <div className="network-grid">
            {NETWORK.map((n, i) => (
              <div key={n.role} className="network-card">
                <div className="network-icon">{i + 1}</div>
                <h4>{n.role}</h4>
                <p>{n.desc}</p>
              </div>
            ))}
            <div className="network-flow">
              <div className="flow-label">Working together</div>
              <div className="flow-line" />
            </div>
          </div>
        </div>
      </section>

      <section className="section tint reveal" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-head" style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="gold-line" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ textAlign: 'center' }}>Team and trust</h2>
            <p className="muted" style={{ textAlign: 'center' }}>
              Real people, real photographs. No fabricated credentials.
            </p>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo">
                <img src="/images/campus.jpg" alt="Team member" />
              </div>
              <h4>Volunteer responder</h4>
              <p>On-call emergency assistance for off-campus students.</p>
            </div>
            <div className="team-card">
              <div className="team-photo">
                <img src="/images/campus.jpg" alt="Team member" />
              </div>
              <h4>Communications lead</h4>
              <p>Safety announcements and community coordination.</p>
            </div>
            <div className="team-card">
              <div className="team-photo">
                <img src="/images/campus.jpg" alt="Team member" />
              </div>
              <h4>Documentation officer</h4>
              <p>Case records and response follow-up.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-banner reveal">
        <p>No international student faces an emergency alone.</p>
      </section>
    </>
  )
}
