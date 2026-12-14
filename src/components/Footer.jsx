import Icon from './Icon'
import { navItems, profile } from '../data/profile'

export default function Footer() {
  const year = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home" aria-label="بازگشت به ابتدای صفحه">
            <span className="brand-mark" aria-hidden="true">
              <span>اف</span>
            </span>
            <span className="brand-text">
              <strong>{profile.name}</strong>
              <small>{profile.shortBio}</small>
            </span>
          </a>

          <nav className="footer-nav" aria-label="ناوبری پاورقی">
            {navItems.slice(1).map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href="#contact">تماس</a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {year} اشکان فکری. همه‌ی حقوق محفوظ است.</span>
          <span className="footer-made">
            ساخته‌شده با <span className="footer-heart">♥</span> و React
         <span>در رشت</span>
          </span>
          <a className="footer-top-link" href="#home">
            بازگشت به بالا
            <Icon name="arrow-up" size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
