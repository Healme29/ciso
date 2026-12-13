import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CASES } from '../config.js'

export default function CaseStories() {
  const [openId, setOpenId] = useState(null)

  const open = (id) => setOpenId(id)
  const close = () => setOpenId(null)

  return (
    <>
      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <div className="gold-line" />
            <h2>Case stories</h2>
            <p className="muted">Documented emergency situations and how CISO helped. Personal details are protected.</p>
          </div>
          <div className="case-grid">
            {CASES.map(c => (
              <article
                key={c.id}
                className="case-card"
                onClick={() => open(c.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && open(c.id)}
              >
                <div className="case-image">
                  <img src={c.image} alt={c.title} />
                  <span className="case-tag">{c.category}</span>
                  <span className="case-date">{c.date}</span>
                </div>
                <div className="case-content">
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                  <span className="case-status">{c.status}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {openId && (
        <div
          className="overlay-backdrop"
          onClick={close}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          role="dialog"
          aria-modal="true"
          aria-label="Case detail"
        >
          <div className="modal-case" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={close} aria-label="Close">×</button>
            <CaseDetail id={openId} onClose={close} />
          </div>
        </div>
      )}
    </>
  )
}

function CaseDetail({ id, onClose }) {
  const c = CASES.find(x => x.id === id)
  if (!c) return null

  return (
    <>
      <div className="case-detail-hero">
        <img src={c.image} alt={c.title} />
      </div>
      <div className="container case-detail-body">
        <div className="case-meta">
          <span>{c.category}</span>
          <span>{c.date}</span>
          <span>{c.status}</span>
        </div>
        <h1>{c.title}</h1>
        <p>{c.summary}</p>
        <h3>What CISO did</h3>
        <ul>
          {c.steps.map(s => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <button className="btn-help" style={{ marginTop: 20 }} onClick={onClose}>
          Close
        </button>
      </div>
    </>
  )
}
