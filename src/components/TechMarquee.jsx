import { techMarquee } from '../data/profile'

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {techMarquee.map((tech) => (
        <span className="marquee-item" key={`${hidden ? 'b' : 'a'}-${tech}`}>
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
          {tech}
        </span>
      ))}
    </div>
  )
}

export default function TechMarquee() {
  return (
    <div className="tech-strip" aria-label="تکنولوژی‌هایی که با آن‌ها کار می‌کنم">
      <div className="marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  )
}
