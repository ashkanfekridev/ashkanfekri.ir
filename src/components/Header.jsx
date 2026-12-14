import { useEffect, useState } from 'react'
import Icon from './Icon'
import { navItems, profile } from '../data/profile'

export default function Header({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="اشکان فکری، بازگشت به ابتدای صفحه">
          <span className="brand-mark" aria-hidden="true">
            <span>اف</span>
          </span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>{profile.role}</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
            title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>

          <a className="button button-accent button-sm header-cta" href="#contact">
            <span>گفت‌وگو کنیم</span>
            <Icon name="arrow-up-left" size={15} />
          </a>

          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={21} />
          </button>
        </div>
      </div>

      <div className="mobile-nav-wrap" id="mobile-navigation" hidden={!menuOpen}>
        <nav className="container mobile-nav" aria-label="ناوبری موبایل">
          <div className="mobile-nav-links">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                href={`#${item.id}`}
                onClick={closeMenu}
              >
                <span className="mobile-nav-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
                <Icon name="arrow-left" size={16} />
              </a>
            ))}
          </div>
          <div className="mobile-nav-footer">
            <a className="button button-accent" href={`mailto:${profile.email}`} onClick={closeMenu}>
              <Icon name="mail" size={16} />
              <span>ارسال ایمیل</span>
            </a>
            <div className="mobile-socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="گیت‌هاب">
                <Icon name="github" size={19} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="لینکدین">
                <Icon name="linkedin" size={19} />
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="اینستاگرام">
                <Icon name="instagram" size={19} />
              </a>
              <a href={`tel:${profile.phoneHref}`} aria-label="تماس تلفنی">
                <Icon name="phone" size={18} />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
