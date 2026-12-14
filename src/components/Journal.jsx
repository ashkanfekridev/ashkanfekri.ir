import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { notes, profile } from '../data/profile'

export default function Journal() {
  const [latestNote, ...otherNotes] = notes

  if (!latestNote) return null

  return (
    <section className="section section-alt journal-section" id="journal">
      <div className="container">
        <SectionHeading
          index="۰۵"
          kicker="یادداشت‌ها"
          title={
            <>
              فکرها،
              <br />
              <span className="title-accent">در چند خط.</span>
            </>
          }
          description="گاه‌به‌گاه درباره‌ی برنامه‌نویسی، محصول و چیزهایی که در مسیر یاد می‌گیرم می‌نویسم."
          aside={
            <a className="section-link" href={profile.blog}>
              همه‌ی یادداشت‌ها
              <Icon name="arrow-up-left" size={15} />
            </a>
          }
        />

        <div className="journal-grid">
          <a className="journal-feature" href={profile.blog} data-reveal>
            <div className="journal-feature-top">
              <span className="journal-badge">
                <span className="journal-badge-dot" aria-hidden="true" />
                آخرین یادداشت
              </span>
              <span className="journal-feature-date">{latestNote.date}</span>
            </div>

            <div className="journal-feature-content">
              <h3>{latestNote.title}</h3>
              <p>{latestNote.text}</p>
            </div>

            <div className="journal-feature-footer">
              <div className="journal-tags">
                {latestNote.tags?.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
              <span className="journal-read-link">
                خواندن یادداشت
                <Icon name="arrow-left" size={16} />
              </span>
            </div>
            <span className="journal-feature-orb" aria-hidden="true" />
          </a>

          <div className="journal-side">
            <div className="journal-note" data-reveal>
              <span className="journal-note-icon" aria-hidden="true">
                <Icon name="message-circle" size={20} />
              </span>
              <h3>دفترچه‌ی یادداشت</h3>
              <p>
                نوشتن برای من راهی است برای مرتب کردن فکرها. این‌جا چیزهایی را می‌نویسم که فکر
                می‌کنم ارزش یک بار خواندن را دارند.
              </p>
              <a className="text-link" href={profile.blog}>
                رفتن به دفترچه
                <Icon name="arrow-left" size={16} />
              </a>
            </div>

            <div className="journal-list" data-reveal>
              {otherNotes.map((note) => (
                <a className="journal-list-item" href={profile.blog} key={note.title}>
                  <time dateTime={note.datetime}>{note.date}</time>
                  <strong>{note.title}</strong>
                  <span className="journal-list-arrow" aria-hidden="true">
                    <Icon name="arrow-left" size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
