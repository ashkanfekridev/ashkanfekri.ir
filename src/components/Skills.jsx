import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/profile'

export default function Skills() {
  return (
    <section className="section section-alt skills-section" id="skills">
      <div className="container">
        <SectionHeading
          index="۰۲"
          kicker="مهارت‌ها"
          title={
            <>
              جعبه‌ابزار
              <br />
              <span className="title-accent">من.</span>
            </>
          }
          description="ترکیبی از تکنولوژی‌هایی که هر روز با آن‌ها کار می‌کنم؛ از API و پایگاه‌داده تا اجرای سرویس و اتوماسیون تحویل."
          aside={
            <span className="section-note">
              <Icon name="circle-check" size={15} />
              همیشه در حال یادگیری
            </span>
          }
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article
              className="skill-card"
              data-reveal
              key={group.title}
              style={{ '--reveal-delay': `${index * 70}ms` }}
            >
              <div className="skill-card-head">
                <span className="skill-icon" aria-hidden="true">
                  <Icon name={group.icon} size={21} />
                </span>
                <span className="skill-index">{group.index}</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <span className="skill-card-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="skills-bottom" data-reveal>
          <div className="skills-bottom-icon" aria-hidden="true">
            <Icon name="terminal" size={18} />
          </div>
          <p>
            <strong>روش کار من:</strong> اول مسئله را می‌فهمم، بعد ساده‌ترین راه‌حلی را می‌سازم
            که واقعاً کار کند. بقیه‌ی ماجرا، بهتر کردن آن است.
          </p>
        </div>
      </div>
    </section>
  )
}
