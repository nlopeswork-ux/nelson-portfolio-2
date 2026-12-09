import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage, type Lang } from '../i18n/LanguageContext'

const linksByLang: Record<Lang, { to: string; label: string }[]> = {
  en: [
    { to: '/work', label: 'Work' },
    { to: '/journey', label: 'Journey' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ],
  pt: [
    { to: '/work', label: 'Trabalho' },
    { to: '/journey', label: 'Percurso' },
    { to: '/about', label: 'Sobre' },
    { to: '/contact', label: 'Contacto' },
  ],
}

const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
]

// Two languages only, so both are always visible: a segmented toggle (pill = selection state).
function LanguageSwitch() {
  const { lang, setLang } = useLanguage()
  return (
    <div className="lang-toggle" role="group" aria-label={lang === 'pt' ? 'Idioma' : 'Language'}>
      {LANGS.map(l => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          className={`lang-toggle-btn${lang === l.code ? ' active' : ''}`}
          aria-pressed={lang === l.code}
          aria-label={l.name}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

export default function Nav() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()
  const [open, setOpen] = useState(false)
  // Flat bar at the top of the page; floating card once the page scrolls.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    // A page change scrolls to the top after this runs: read the position again two frames later,
    // so a page opened from a scrolled one never keeps the shrunken menu.
    let f2 = 0
    const f1 = requestAnimationFrame(() => { f2 = requestAnimationFrame(onScroll) })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(f1); cancelAnimationFrame(f2); window.removeEventListener('scroll', onScroll) }
  }, [pathname])
  const links = linksByLang[lang]

  const isActive = (to: string) => {
    if (to === '/work') return pathname === '/work' || pathname.startsWith('/work/')
    return pathname === to
  }

  // Current page gets a light-blue filled pill (same tokens as the
  // category badge on the Work page cards); hover/focus/press states for
  // both the active and inactive cases live in `.nav-link`'s CSS
  // pseudo-classes (index.css) — only the base/active split is inline.
  const linkStyle = (to: string): React.CSSProperties => ({
    color: isActive(to) ? '#12141F' : '#4A4F63',
    background: isActive(to) ? '#F2F6FF' : 'transparent',
    textDecoration: 'none',
    fontWeight: isActive(to) ? 600 : 500,
  })

  const mobileLink: React.CSSProperties = {
    fontSize: 16,
    padding: '10px 14px',
    borderRadius: 999,
    textDecoration: 'none',
    transition: 'color 200ms ease-out, background-color 200ms ease-out',
  }

  return (
    <div className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      {/* Top row: logo | desktop links (true center, absolutely positioned so the
          side groups' widths never push it off-center) | language + burger */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" className="logo-link" aria-label="Nelson Lopes" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
          {/* Inline (same drawing as public/logo-nl.svg) so the logo arrives with the menu, not after a request */}
          <svg viewBox="0 8 76 52.0781" width={35} height={24} fill="none" aria-hidden="true" style={{ display: 'block' }}>
            <path d="M0 50.0781C0 44.5553 4.47715 40.0781 10 40.0781H66C71.5228 40.0781 76 44.5553 76 50.0781C76 55.601 71.5228 60.0781 66 60.0781H10C4.47715 60.0781 0 55.601 0 50.0781Z" fill="#E8ECFA" />
            <path d="M27.7682 21.3752C30.7272 21.3752 33.031 22.2837 34.6795 24.1009C36.3281 25.8758 37.1524 28.348 37.1524 31.5175V55.9858H28.1487V33.0388C28.1487 31.2216 27.8316 29.9539 27.1976 29.2354C26.6058 28.4748 25.697 28.0944 24.4711 28.0944C23.203 28.0944 22.0405 28.4959 20.9838 29.2988C19.9693 30.0595 18.9759 31.2216 18.0037 32.7853V55.9858H9V22.3894H16.799L17.4964 26.6365C18.8914 24.9038 20.4131 23.5938 22.0617 22.7063C23.7525 21.8189 25.6547 21.3752 27.7682 21.3752Z" fill="#002FA7" />
            <path d="M50.9179 57C48.1703 57 46.0357 56.2182 44.5139 54.6546C42.9922 53.0487 42.2313 50.7878 42.2313 47.8719V9.01423L51.235 8V47.6184C51.235 49.0975 51.8479 49.837 53.0738 49.837C53.7501 49.837 54.3419 49.7102 54.8491 49.4567L56.6879 55.859C54.9548 56.6197 53.0315 57 50.9179 57Z" fill="#002FA7" />
            <path d="M71.1463 50.2752C71.1463 53.1926 68.7807 55.5576 65.8625 55.5576C62.9443 55.5576 60.5786 53.1926 60.5786 50.2752C60.5786 47.3577 62.9443 44.9927 65.8625 44.9927C68.7807 44.9927 71.1463 47.3577 71.1463 50.2752Z" fill="#FF6F00" />
          </svg>
        </Link>

        <nav className="nav-links" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', alignItems: 'center' }}>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link${isActive(to) ? ' is-active' : ''}`}
              style={linkStyle(to)}
              aria-current={isActive(to) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <LanguageSwitch />

          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-label={lang === 'pt' ? 'Alternar menu' : 'Toggle menu'}
            aria-expanded={open}
            className="nav-burger"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: '#1A1D29', alignItems: 'center', justifyContent: 'center' }}
          >
            {open
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></svg>
            }
          </button>
        </div>
      </div>

      {/* In-pill dropdown — mobile only */}
      <div className={`nav-dropdown${open ? ' open' : ''}`}>
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            aria-current={isActive(to) ? 'page' : undefined}
            style={{
              ...mobileLink,
              color: isActive(to) ? '#12141F' : '#4A4F63',
              background: isActive(to) ? '#F2F6FF' : 'transparent',
              fontWeight: isActive(to) ? 700 : 500,
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  )
}
