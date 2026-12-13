import { QR_GROUP } from '../config.js'

const logo = '/images/ciso-logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="CISO logo" style={{ width: 32, height: 32, marginBottom: 8 }} />
          <b>CISO</b>
          <small>Care for International Students Off-Campus</small>
          <p>
            A student-led response network at NJUPT, under the College of Overseas Education.
            We protect and support international students who live off campus.
          </p>
        </div>
        <div className="footer-col">
          <h4>Organization</h4>
          <ul>
            <li><a href="/">About</a></li>
            <li><a href="/get-help">Get Help</a></li>
            <li><a href="/guides">Guides</a></li>
            <li><a href="/case-stories">Case Stories</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+860000000000">+86 000 0000 0000</a></li>
            <li><a href="mailto:hello@ciso.example">hello@ciso.example</a></li>
            <li><a href="/get-help">Emergency assistance</a></li>
          </ul>
        </div>
      </div>

      {/* QR bar — weekly swappable group QR */}
      <div className="container qr-bar-wrapper">
        <div className="qr-bar">
          <img src={QR_GROUP.src} alt={QR_GROUP.alt} />
          <div className="qr-text">
            <strong>Join our WeChat support group</strong>
            <span>Scan to connect with volunteers and students</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>CISO · College of Overseas Education, NJUPT.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  )
}
