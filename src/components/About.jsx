import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { facts, profile, services } from '../data/profile'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading
          index="۰۱"
          kicker="درباره من"
          title={
            <>
              از کنجکاوی تا
              <br />
              <span className="title-accent">زیرساخت.</span>
            </>
          }
          description="مسیر من از الکترونیک و رباتیک شروع شد و به توسعه‌ی محصولات وب رسید. این روزها بیشتر وقتم صرف طراحی سرویس‌ها، API و زیرساخت محصول می‌شود."
        />

        <div className="about-grid">
          <div className="about-side">
            <div className="manifesto" data-reveal>
              <div className="manifesto-top">
                <span className="manifesto-icon" aria-hidden="true">
                  <Icon name="sparkles" size={19} />
                </span>
                <span className="manifesto-label">اصل کاری من</span>
              </div>
              <p className="manifesto-quote">
                خوب بودن یک محصول، از خوب بودن کدش شروع می‌شود؛ اما به آن ختم نمی‌شود.
              </p>
              <div className="manifesto-footer">
                <span className="signature">اشکان فکری</span>
                <span className="manifesto-role">{profile.role}</span>
              </div>
              <span className="manifesto-glow" aria-hidden="true" />
            </div>

            <dl className="fact-list" data-reveal>
              {facts.map((fact) => (
                <div className="fact-row" key={fact.label}>
                  <dt>
                    <span className="fact-icon" aria-hidden="true">
                      <Icon name={fact.icon} size={15} />
                    </span>
                    {fact.label}
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="about-content">
            <div className="about-copy" data-reveal>
              <p>
                مسیر من از الکترونیک و رباتیک شروع شد. قبل از این‌که کد بنویسم، با آردوینو و
                سنسورها سروکله می‌زدم و همین کنجکاوی من را به برنامه‌نویسی رساند. اولین صفحه‌های
                وب را با HTML و CSS ساختم، بعد سراغ وردپرس رفتم و با PHP و هسته‌ی آن آشنا شدم.
              </p>
              <p>
                بعدتر با Laravel، معماری میکروسرویس، Go و ابزارهای زیرساختی مثل Docker، Redis،
                NATS و RabbitMQ بیشتر کار کردم. امروز به‌عنوان توسعه‌دهنده‌ی بک‌اند در شاپفا
                فعالیت می‌کنم و تمرکزم روی ساخت سرویس‌هایی است که ساده، قابل نگهداری و قابل رشد
                باشند.
              </p>
              <p>
                برای من مهم‌ترین بخش کار، فهمیدن مسئله قبل از نوشتن اولین خط کد است. اگر
                ایده‌ای داری که باید به محصول یا سرویسی واقعی تبدیل شود، خوشحال می‌شوم
                درباره‌اش حرف بزنیم.
              </p>

              <div className="about-signoff">
                <span className="about-signoff-line" aria-hidden="true" />
                <span>ساخته شده با کنجکاوی، نه فقط کد</span>
                <Icon name="heart" size={14} />
              </div>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  className="service-card"
                  data-reveal
                  key={service.title}
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                >
                  <div className="service-card-top">
                    <span className="service-icon" aria-hidden="true">
                      <Icon name={service.icon} size={20} />
                    </span>
                    <span className="service-number">۰{index + 1}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>

            <div className="about-cta" data-reveal>
              <div>
                <strong>یک ایده در ذهن داری؟</strong>
                <span>بیا درباره‌اش حرف بزنیم.</span>
              </div>
              <a className="text-link" href="#contact">
                شروع گفت‌وگو
                <Icon name="arrow-left" size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
