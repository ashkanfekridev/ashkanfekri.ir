import Icon from './Icon'
import portrait from '../assets/images/me.jpeg'
import { profile, stats } from '../data/profile'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-aurora" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <p className="hero-hello">
            سلام، من <strong>اشکانم</strong>.
          </p>

          <h1 className="hero-title">
            ایده‌ها را به
            <br />
            تجربه‌ی <span className="marker">دیجیتال</span>
            <br />
            تبدیل می‌کنم.
          </h1>

          <p className="hero-role">
            <span>{profile.role}</span>
            <span className="role-separator" aria-hidden="true" />
            <span>Laravel · Go · API</span>
          </p>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a className="button button-accent button-lg" href="#projects">
              <span>دیدن پروژه‌ها</span>
              <Icon name="arrow-up-left" size={18} />
            </a>
            <a className="button button-ghost button-lg" href="#experience">
              <span>مسیر حرفه‌ای من</span>
              <Icon name="arrow-down" size={17} />
            </a>
          </div>

          <div className="hero-social-row">
            <span className="hero-social-label">پیدایم کن:</span>
            <div className="social-links">
              <a
                className="social-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="پروفایل گیت‌هاب"
                title="گیت‌هاب"
              >
                <Icon name="github" size={18} />
              </a>
              <a
                className="social-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="پروفایل لینکدین"
                title="لینکدین"
              >
                <Icon name="linkedin" size={18} />
              </a>
              <a
                className="social-link"
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="اینستاگرام"
                title="اینستاگرام"
              >
                <Icon name="instagram" size={18} />
              </a>
              <a
                className="social-link"
                href={`mailto:${profile.email}`}
                aria-label="ارسال ایمیل"
                title="ایمیل"
              >
                <Icon name="mail" size={18} />
              </a>
              <a
                className="social-link"
                href={`tel:${profile.phoneHref}`}
                aria-label="تماس تلفنی"
                title="تماس"
              >
                <Icon name="phone" size={17} />
              </a>
            </div>
          </div>

          <div className="hero-stats" aria-label="آمار حرفه‌ای">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-dots" aria-hidden="true" />

          <div className="portrait-frame">
            <div className="portrait-image-wrap">
              <img
                src={portrait}
                alt="پرتره‌ی اشکان فکری، توسعه‌دهنده‌ی بک‌اند"
                width="460"
                height="460"
                fetchPriority="high"
              />
            </div>
            <div className="portrait-shade" aria-hidden="true" />
          </div>

          <div className="floating-chip">
            <span className="floating-chip-icon" aria-hidden="true">
              <Icon name="zap" size={15} />
            </span>
            <span>توسعه‌دهنده‌ی بک‌اند در شاپفا</span>
          </div>

          <div className="floating-code" aria-hidden="true">
            <div className="floating-code-head">
              <span className="window-dot" />
              <span className="window-dot" />
              <span className="window-dot" />
              <span className="floating-code-file">stack.js</span>
            </div>
            <code>
              <span className="code-pink">const</span> stack = [
              <span className="code-green">'Laravel'</span>, <span className="code-green">'Go'</span>,
              <br />
              <span className="code-green">'PostgreSQL'</span>, <span className="code-green">'Redis'</span>]
            </code>
          </div>
        </div>
      </div>
    </section>
  )
}
