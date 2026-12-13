import { useState } from 'react'
import { useLocation } from 'react-router-dom'
const logo = '/images/ciso-logo.png'

const LINKS = [
  { to: '/', label: 'About' },
  { to: '/get-help', label: 'Get Help' },
  { to: '/guides', label: 'Guides' },
  { to: '/case-stories', label: 'Case Stories' },
]

export default function Header() {
  const [lang, setLang] = useState('en')
  const location = useLocation()
  const active = LINKS.find(l => location.pathname.startsWith(l.to))?.to || '/'

  return (
    <header className="top">
      <div className="container nav">
        <Link className="brandlock" to="/">
          <img src={logo} alt="CISO logo" />
          <span>
            <b>CISO</b>
            <small>Care for International Students Off-Campus</small>
          </span>
        </Link>
        <nav className="navlinks" aria-label="Main navigation">
          {LINKS.map(l => (
            <a
              key={l.to}
              to={l.to}
              className={active === l.to ? 'active' : ''}
              onClick={() => {
                // close mobile menu if open
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="lang-selector">
          <button
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            English
          </button>
          <button
            className={lang === 'zh' ? 'active' : ''}
            onClick={() => setLang('zh')}
            aria-pressed={lang === 'zh'}
          >
            中文
          </button>
        </div>
        <button className="btn-help" asChild={false} onClick={() => {}}>
          Get Help
        </button>
      </div>
    </header>
  )
}
