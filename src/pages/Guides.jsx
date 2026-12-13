import { RESPONSE_STEPS } from '../config.js'

export default function Guides() {
  return (
    <>
      <section className="section reveal">
        <div className="container">
          <div className="section-head" style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div className="gold-line" />
              <h2>How we respond</h2>
              <p className="muted" style={{ fontSize: '17px', lineHeight: 1.7, maxWidth: '56ch' }}>
                Every request follows the same five steps, so nothing is missed and the next student
                gets help faster.
              </p>
            </div>
            <div className="guide-photo" style={{ flexShrink: 0, width: 420 }}>
              <img src="/images/campus.jpg" alt="Emergency assistance" />
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container timeline-wrap">
          <div className="timeline">
            {RESPONSE_STEPS.map((step, i) => (
              <div key={step.num} className="timeline-item">
                <div className="timeline-num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
