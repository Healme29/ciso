import { useState } from 'react'
import { EMERGENCY, INCIDENTS, GUIDANCE, PHRASES, NEEDS, CONTACT } from '../config.js'
import HelpModal from '../components/HelpModal.jsx'

export default function GetHelp() {
  const [help, setHelp] = useState(false)
  const [selected, setSelected] = useState(null)

  return (
    <>
      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <div className="gold-line" />
            <h2>Get help</h2>
            <p className="muted">Emergency assistance is available immediately. Call the right number first, then let CISO know.</p>
          </div>

          {/* Emergency contacts — large blocks (Brief A) */}
          <div style={{ marginTop: 48 }}>
            <h3 style={{ marginBottom: 10 }}>Emergency numbers in China</h3>
            <p className="muted">These numbers work everywhere, even without SIM credit.</p>
            <div className="emergency-row">
              {EMERGENCY.map(x => {
                let kind = 'slate'
                if (x.num === '120' || x.num === '110') kind = 'red'
                if (x.num === '122') kind = 'orange'
                return (
                  <a key={x.num} href={`tel:${x.num}`} className={`emergency-card ${kind}`} aria-label={x.label}>
                    <div className="num">{x.num}</div>
                    <div className="label">{x.label}</div>
                    <div className="desc">{x.desc}</div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Triage — What happened? (Brief B) */}
          <div className="triage" style={{ marginTop: 56 }}>
            <h3>What happened?</h3>
            <div className="incident-options">
              {INCIDENTS.map(inc => (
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

          {/* Step-by-step guidance (Brief C) */}
          {selected && (
            <div className="guidance-panel">
              <div className="guidance-header" style={{ borderLeft: `4px solid ${GUIDANCE[selected].color}` }}>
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

          {/* Chinese phrases (Brief D) */}
          <div className="phrases" style={{ marginTop: 56 }}>
            <h3>Chinese phrases to show authorities</h3>
            <p className="muted">Show these to police, medical staff, or responders. Tap to copy.</p>
            <div className="phrase-grid">
              {PHRASES.map(cat => (
                <div key={cat.category} className="phrase-card">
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

      {/* CTA box */}
      <section className="section tint reveal" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="cta-box">
            <h3>Need CISO assistance?</h3>
            <p>Send us your location and situation. A volunteer will contact you back as soon as possible.</p>
            <button className="btn-help big" onClick={() => setHelp(true)}>
              Ask for help now
            </button>
          </div>
          <div style={{ marginTop: 40, display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="btn-help" style={{ padding: '12px 24px' }}>
              Call {CONTACT.name}
            </a>
            {CONTACT.wechatId && (
              <span style={{ fontSize: 14, color: '#747D89' }}>WeChat: {CONTACT.wechatId}</span>
            )}
          </div>
        </div>
      </section>

      {help && <HelpModal onClose={() => setHelp(false)} />}
    </>
  )
}
