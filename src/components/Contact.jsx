import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { profile } from '../data/profile'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    let didCopy = false

    try {
      await navigator.clipboard.writeText(profile.email)
      didCopy = true
    } catch {
      didCopy = false
    }

    if (!didCopy) {
      const textArea = document.createElement('textarea')
      textArea.value = profile.email
      textArea.setAttribute('readonly', '')
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      textArea.setSelectionRange(0, profile.email.length)

      try {
        didCopy = document.execCommand('copy')
      } catch {
        didCopy = false
      }

      document.body.removeChild(textArea)
    }

    if (didCopy) {
      setCopied(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2600)
    } else {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-card" data-reveal>
          <span className="contact-glow" aria-hidden="true" />
          <span className="contact-grid" aria-hidden="true" />

          <div className="contact-main">
            <p className="contact-kicker">
              <span>۰۶</span>
              <span className="section-kicker-line" aria-hidden="true" />
              تماس
            </p>
            <h2>
              بیایید چیزی
              <br />
              <span>بسازیم.</span>
            </h2>
            <p className="contact-intro">
              یک ایده‌ی اولیه، یک پروژه‌ی نیمه‌کاره یا فقط یک سؤال داری؟ برایم بنویس. دوست دارم
              بدانم چه چیزی در ذهنت است.
            </p>

            <div className="contact-actions">
              <a className="button button-accent button-lg" href={`mailto:${profile.email}`}>
                <Icon name="send" size={17} />
                <span>ارسال ایمیل</span>
              </a>
              <button className="button button-on-dark button-lg" type="button" onClick={copyEmail}>
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                <span>{copied ? 'کپی شد' : 'کپی ایمیل'}</span>
              </button>
            </div>

            <p className="contact-response">
              <span className="availability-dot" aria-hidden="true" />
              معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهم.
            </p>
          </div>

          <div className="contact-side">
            <div className="contact-methods">
              <a className="contact-method" href={`mailto:${profile.email}`}>
                <span className="contact-method-icon" aria-hidden="true">
                  <Icon name="mail" size={18} />
                </span>
                <span>
                  <small>ایمیل</small>
                  <strong dir="ltr">{profile.email}</strong>
                </span>
                <Icon name="arrow-up-left" size={15} />
              </a>

              <a className="contact-method" href={`tel:${profile.phoneHref}`}>
                <span className="contact-method-icon" aria-hidden="true">
                  <Icon name="phone" size={17} />
                </span>
                <span>
                  <small>تلفن</small>
                  <strong dir="ltr">{profile.phone}</strong>
                </span>
                <Icon name="arrow-up-left" size={15} />
              </a>

              <div className="contact-method">
                <span className="contact-method-icon" aria-hidden="true">
                  <Icon name="map-pin" size={18} />
                </span>
                <span>
                  <small>موقعیت</small>
                  <strong>{profile.location}</strong>
                </span>
              </div>
            </div>

            <div className="contact-socials">
              <span>شبکه‌های اجتماعی</span>
              <div className="social-links social-links-dark">
                <a
                  className="social-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="گیت‌هاب"
                >
                  <Icon name="github" size={18} />
                </a>
                <a
                  className="social-link"
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="اینستاگرام"
                >
                  <Icon name="instagram" size={18} />
                </a>
                <a
                  className="social-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="لینکدین"
                >
                  <Icon name="linkedin" size={18} />
                </a>
                <a
                  className="social-link"
                  href={`mailto:${profile.email}`}
                  aria-label="ارسال ایمیل"
                >
                  <Icon name="mail" size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`toast ${copied ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="toast-icon">
          <Icon name="check" size={15} />
        </span>
        ایمیل کپی شد
      </div>
    </section>
  )
}
