import { useEffect, useRef, useState } from 'react'
import { CONTACT, EMERGENCY, INCIDENTS, NEEDS } from '../config.js'

let amapPromise
function loadAMap() {
  if (window.AMap) return Promise.resolve(window.AMap)
  if (!amapPromise) amapPromise = new Promise((ok, fail) => {
    window._AMapSecurityConfig = { securityJsCode: import.meta.env.VITE_AMAP_SECURITY_CODE }
    const s = document.createElement('script')
    s.src = `https://webapi.amap.com/maps?v=2.0&key=${import.meta.env.VITE_AMAP_KEY}&plugin=AMap.Geolocation`
    s.onload = () => ok(window.AMap); s.onerror = () => { amapPromise = null; fail() }
    document.head.appendChild(s)
  })
  return amapPromise
}

function LocationPicker({ value, onChange }) {
  const box = useRef(null)
  const [msg, setMsg] = useState('Finding your location…')
  useEffect(() => {
    let map
    loadAMap().then(AMap => {
      map = new AMap.Map(box.current, { zoom: 16, center: [118.93, 32.11] })
      const marker = new AMap.Marker({ position: map.getCenter(), draggable: true, map })
      const set = p => { marker.setPosition(p); map.setCenter(p); onChange({ lat: p.lat, lng: p.lng }) }
      marker.on('dragend', e => { onChange({ lat: e.lnglat.lat, lng: e.lnglat.lng }); setMsg('Pin moved. Drag again if needed.') })
      new AMap.Geolocation({ enableHighAccuracy: true, timeout: 10000 }).getCurrentPosition((st, r) => {
        if (st === 'complete') { set(r.position); setMsg('Location found. Drag the pin if it’s not exact.') }
        else setMsg("Couldn't get your location. Drag the pin to where you are, or describe the place below.")
      })
    }).catch(() => setMsg("Map didn't load. Describe the place below instead."))
    return () => map && map.destroy()
  }, [])
  return (
    <div>
      <div ref={box} className="map" />
      <p className="hint">{msg}{value.lat && ` (${value.lat.toFixed(5)}, ${value.lng.toFixed(5)})`}</p>
    </div>
  )
}

function ContactFallback() {
  return (
    <div className="fallback">
      <img src={CONTACT.qr} alt="WeChat QR code of the CISO contact person" />
      <div>
        <p>Call or message {CONTACT.name} directly:</p>
        <p>{CONTACT.name}</p>
        <a className="phone" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
      </div>
    </div>
  )
}

export default function HelpModal({ onClose }) {
  const [step, setStep] = useState('first')
  const [f, setF] = useState({
    name: '', contact: '', incident: INCIDENTS[0], needs: [], injured: true, people: 1,
    address: '', notes: '', website: '', lat: null, lng: null,
  })
  const up = (k, v) => setF(o => ({ ...o, [k]: v }))
  const toggle = n => up('needs', f.needs.includes(n) ? f.needs.filter(x => x !== n) : [...f.needs, n])
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])

  async function send(e) {
    e.preventDefault(); setStep('sending')
    try {
      const r = await fetch('/api/help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
      setStep(r.ok ? 'sent' : 'failed')
    } catch { setStep('failed') }
  }

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Ask CISO for help">
      <div className="modal">
        <button className="close" onClick={onClose} aria-label="Close">×</button>

        {step === 'first' && (
          <>
            <h2>Is anyone's life in danger?</h2>
            <p>If you can, call emergency services first. Then let CISO know.</p>
            <div className="sos">
              {EMERGENCY.map(x => (
                <a key={x.num} href={`tel:${x.num}`}>
                  <b>{x.num}</b>{x.label}
                </a>
              ))}
            </div>
            <button className="btn-help big" onClick={() => setStep('form')}>
              Continue to CISO help form
            </button>
          </>
        )}

        {(step === 'form' || step === 'sending') && (
          <form onSubmit={send}>
            <h2>Tell us what happened</h2>
            <LocationPicker value={f} onChange={p => setF(o => ({ ...o, ...p }))} />
            <label>
              Where are you? (street, building, landmark)
              <input
                value={f.address}
                onChange={e => up('address', e.target.value)}
                placeholder="e.g. near the south gate, 九乡河西路"
              />
            </label>
            <div className="row">
              <label>Your name<input required value={f.name} onChange={e => up('name', e.target.value)} /></label>
              <label>Phone or WeChat ID<input required value={f.contact} onChange={e => up('contact', e.target.value)} /></label>
            </div>
            <div className="row">
              <label>
                What happened?
                <select value={f.incident} onChange={e => up('incident', e.target.value)}>
                  {INCIDENTS.map(i => <option key={i}>{i}</option>)}
                </select>
              </label>
              <label>People involved<input type="number" min="1" max="50" value={f.people} onChange={e => up('people', e.target.value)} /></label>
            </div>
            <label className="check">
              <input type="checkbox" checked={f.injured} onChange={e => up('injured', e.target.checked)} /> Someone is injured
            </label>
            <fieldset>
              <legend>What do you need?</legend>
              {NEEDS.map(n => (
                <label className="check" key={n}>
                  <input
                    type="checkbox"
                    checked={f.needs.includes(n)}
                    onChange={() => toggle(n)}
                  />
                  {n}
                </label>
              ))}
            </fieldset>
            <label>
              Anything else we should know?
              <textarea rows="3" value={f.notes} onChange={e => up('notes', e.target.value)} placeholder="e.g. I only speak English, my friend is unconscious" />
            </label>
            <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={e => up('website', e.target.value)} aria-hidden="true" />
            <button className="btn-help big" disabled={step === 'sending'}>
              {step === 'sending' ? 'Sending…' : 'Send help request'}
            </button>
          </form>
        )}

        {step === 'sent' && (
          <>
            <h2>Help request sent</h2>
            <p>CISO volunteers have your request and will contact you at <b>{f.contact}</b>. Keep your phone on. If nobody calls within a few minutes, contact us directly:</p>
            <ContactFallback />
          </>
        )}

        {step === 'failed' && (
          <>
            <h2>Your request didn't go through</h2>
            <p>Check your connection (VPN) and try again, or contact CISO directly now.</p>
            <ContactFallback />
            <button className="btn-help big" onClick={() => setStep('form')}>Try sending again</button>
          </>
        )}
      </div>
    </div>
  )
}
