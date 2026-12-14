export default function SectionHeading({ index, kicker, title, description, aside }) {
  return (
    <header className="section-heading" data-reveal>
      <div className="section-heading-main">
        <p className="section-kicker">
          <span>{index}</span>
          <span className="section-kicker-line" aria-hidden="true" />
          {kicker}
        </p>
        <h2 className="section-title">{title}</h2>
      </div>
      {(description || aside) && (
        <div className="section-heading-side">
          {description && <p>{description}</p>}
          {aside}
        </div>
      )}
    </header>
  )
}
