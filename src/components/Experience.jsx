import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { experience, profile } from '../data/profile'

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading
          index="۰۳"
          kicker="تجربه‌ی کاری"
          title={
            <>
              مسیری که
              <br />
              <span className="title-accent">تا اینجا آمدم.</span>
            </>
          }
          description="از پروژه‌های کوچک و آزمایشی تا محصولاتی که باید در دنیای واقعی کار کنند. این‌ها مهم‌ترین ایستگاه‌های مسیر حرفه‌ای من هستند."
          aside={
            <a className="section-link" href="#contact">
              همکاری کنیم
              <Icon name="arrow-up-left" size={15} />
            </a>
          }
        />

        <div className="timeline">
          {experience.map((item, index) => (
            <article
              className="timeline-item"
              data-reveal
              key={`${item.role}-${item.period}`}
              style={{ '--reveal-delay': `${index * 80}ms` }}
            >
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-dot" aria-hidden="true">
                  <span />
                </span>
              </div>

              <div className="timeline-card">
                <div className="timeline-card-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.org}</p>
                  </div>
                  <span className={`timeline-badge ${index === 0 ? 'is-current' : ''}`}>
                    {index === 0 ? 'اکنون' : 'قبلاً'}
                  </span>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul className="timeline-points">
                  {item.points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={14} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="timeline-stack" aria-label="تکنولوژی‌های استفاده‌شده">
                  {item.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-footer" data-reveal>
          <div className="experience-footer-copy">
            <span className="experience-footer-icon" aria-hidden="true">
              <Icon name="briefcase" size={18} />
            </span>
            <p>
              برای گفت‌وگو درباره‌ی همکاری یا جزئیات بیشتر، از طریق
              <a href={`mailto:${profile.email}`}> ایمیل </a>
              پیام بگذار.
            </p>
          </div>
          <a className="button button-ghost button-sm" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={16} />
            <span>شروع گفت‌وگو</span>
          </a>
        </div>
      </div>
    </section>
  )
}
