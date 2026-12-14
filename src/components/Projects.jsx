import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { projectFilters, projects } from '../data/profile'

function DashboardVisual() {
  return (
    <div className="mock mock-dashboard">
      <div className="mock-window">
        <div className="mock-titlebar">
          <span className="mock-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="mock-address">analytics.app / overview</span>
        </div>
        <div className="mock-dash-body">
          <aside className="mock-sidebar">
            <span className="side-logo">A</span>
            <span className="side-item is-active" />
            <span className="side-item" />
            <span className="side-item" />
            <span className="side-item" />
            <span className="side-item side-item-end" />
          </aside>
          <div className="mock-main">
            <div className="mock-main-head">
              <span>نمای کلی</span>
              <span className="mock-avatar" />
            </div>
            <div className="mock-kpis">
              <div>
                <small>بازدید</small>
                <strong>۲۴.۸K</strong>
                <em>+۱۲٪</em>
              </div>
              <div>
                <small>سفارش</small>
                <strong>۱,۲۴۰</strong>
                <em>+۸٪</em>
              </div>
              <div>
                <small>درآمد</small>
                <strong>۸۴M</strong>
                <em>+۲۱٪</em>
              </div>
            </div>
            <div className="mock-chart">
              <div className="mock-chart-head">
                <span>روند هفتگی</span>
                <span className="mock-chart-legend">۷ روز</span>
              </div>
              <div className="mock-bars">
                {[42, 63, 48, 80, 58, 92, 70].map((height, index) => (
                  <span
                    className={`mock-bar ${index === 5 ? 'is-highlight' : ''}`}
                    key={height + index}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mock-chart-days">
                <span>ش</span>
                <span>ی</span>
                <span>د</span>
                <span>س</span>
                <span>چ</span>
                <span>پ</span>
                <span>ج</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ShopVisual() {
  return (
    <div className="mock mock-shop">
      <div className="mock-window">
        <div className="mock-titlebar">
          <span className="mock-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="mock-address">shop.example / collection</span>
        </div>
        <div className="shop-body">
          <div className="shop-nav">
            <strong>نوین</strong>
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="shop-hero">
            <div>
              <small>مجموعه‌ی پاییز ۱۴۰۲</small>
              <strong>ساده، روزمره، ماندگار.</strong>
              <span className="shop-cta">دیدن مجموعه</span>
            </div>
            <span className="shop-art" aria-hidden="true">
              <span />
            </span>
          </div>
          <div className="shop-products">
            <div className="shop-product">
              <span className="product-image product-image-a" />
              <span className="product-line" />
              <span className="product-price">۲۴۰٬۰۰۰</span>
            </div>
            <div className="shop-product">
              <span className="product-image product-image-b" />
              <span className="product-line" />
              <span className="product-price">۱۸۰٬۰۰۰</span>
            </div>
            <div className="shop-product">
              <span className="product-image product-image-c" />
              <span className="product-line" />
              <span className="product-price">۳۲۰٬۰۰۰</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileVisual() {
  return (
    <div className="mock mock-mobile">
      <div className="mobile-glow" aria-hidden="true" />
      <div className="phone">
        <span className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-status">
            <span>۹:۴۱</span>
            <span className="phone-status-icons">
              <span />
              <span />
              <span />
            </span>
          </div>
          <div className="phone-head">
            <span>
              <small>سلام، صبح بخیر</small>
              <strong>امروز چی داری؟</strong>
            </span>
            <span className="phone-avatar">ا</span>
          </div>
          <div className="phone-focus">
            <span className="phone-focus-label">تمرکز امروز</span>
            <strong>۳ کار مهم</strong>
            <span className="phone-progress">
              <span />
            </span>
          </div>
          <div className="phone-list">
            <div className="phone-task">
              <span className="task-check is-done">
                <Icon name="check" size={10} />
              </span>
              <span>
                <strong>بررسی بازخورد کاربران</strong>
                <small>پروژه‌ی داشبورد</small>
              </span>
            </div>
            <div className="phone-task">
              <span className="task-check" />
              <span>
                <strong>طراحی صفحه‌ی گزارش</strong>
                <small>امروز، ۱۴:۰۰</small>
              </span>
            </div>
            <div className="phone-task">
              <span className="task-check" />
              <span>
                <strong>تماس با تیم محصول</strong>
                <small>امروز، ۱۶:۳۰</small>
              </span>
            </div>
          </div>
          <div className="phone-tabbar">
            <span className="is-active" />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="phone-float">
        <span className="phone-float-icon">
          <Icon name="zap" size={14} />
        </span>
        <span>
          <strong>۸ روز</strong>
          <small>زنجیره‌ی تمرکز</small>
        </span>
      </div>
    </div>
  )
}

function IotVisual() {
  return (
    <div className="mock mock-iot">
      <div className="iot-grid" aria-hidden="true" />
      <span className="iot-ring iot-ring-one" aria-hidden="true" />
      <span className="iot-ring iot-ring-two" aria-hidden="true" />
      <div className="iot-center">
        <span className="iot-pulse" aria-hidden="true" />
        <span className="iot-device">
          <Icon name="cpu" size={25} />
        </span>
        <strong>ONLINE</strong>
        <small>دستگاه مرکزی</small>
      </div>
      <div className="iot-node iot-node-a">
        <span className="node-dot" />
        دما <strong>۲۴.۵°</strong>
      </div>
      <div className="iot-node iot-node-b">
        <span className="node-dot" />
        رطوبت <strong>۴۸٪</strong>
      </div>
      <div className="iot-node iot-node-c">
        <span className="node-dot" />
        وضعیت <strong>پایدار</strong>
      </div>
      <div className="iot-readout">
        <span className="iot-live">
          <i />
          LIVE
        </span>
        <span>آخرین به‌روزرسانی: همین حالا</span>
      </div>
    </div>
  )
}

function CodeVisual() {
  return (
    <div className="mock mock-code">
      <div className="mock-window">
        <div className="mock-titlebar">
          <span className="mock-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="mock-address">radio-javan / extract</span>
        </div>
        <div className="code-body">
          <div className="code-gutter" aria-hidden="true">
            <span>۰۱</span>
            <span>۰۲</span>
            <span>۰۳</span>
            <span>۰۴</span>
            <span>۰۵</span>
          </div>
          <div className="code-content" dir="ltr">
            <p>
              <span className="code-keyword">const</span> track ={' '}
              <span className="code-keyword">await</span> crawl(url)
            </p>
            <p>
              <span className="code-property">download</span>(track.audio)
            </p>
            <p>
              <span className="code-keyword">return</span>{' '}
              <span className="code-string">'ready'</span>
            </p>
          </div>
          <div className="code-progress">
            <span className="code-progress-label">
              <i />
              crawling
            </span>
            <span className="code-wave" aria-hidden="true">
              {[34, 58, 42, 72, 48, 64, 38, 56, 44].map((height) => (
                <i key={height} style={{ height: `${height}%` }} />
              ))}
            </span>
            <strong>۸۴٪</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

function BotVisual() {
  return (
    <div className="mock mock-bot">
      <div className="bot-glow" aria-hidden="true" />
      <div className="bot-shell">
        <div className="bot-header">
          <span className="bot-avatar">
            <Icon name="send" size={15} />
          </span>
          <span>
            <strong>telegram bot</strong>
            <small>
              <i />
              online
            </small>
          </span>
        </div>
        <div className="bot-messages">
          <div className="bot-message bot-message-user">سلام، آماده‌ای؟</div>
          <div className="bot-message bot-message-bot">
            بله. دستور را بفرست تا اجرا کنم.
            <span className="bot-message-meta">PHP CLI</span>
          </div>
          <div className="bot-command">
            <span dir="ltr">/start</span>
            <Icon name="arrow-left" size={14} />
          </div>
        </div>
      </div>
    </div>
  )
}

function AdminVisual() {
  return (
    <div className="mock mock-admin">
      <div className="mock-window">
        <div className="mock-titlebar">
          <span className="mock-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="mock-address">admin-panel / dashboard</span>
        </div>
        <div className="admin-body">
          <aside className="admin-sidebar">
            <span className="admin-logo" />
            <span className="admin-side-item is-active" />
            <span className="admin-side-item" />
            <span className="admin-side-item" />
            <span className="admin-side-item" />
          </aside>
          <div className="admin-main">
            <div className="admin-head">
              <span>
                <small>قالب ادمین</small>
                <strong>نمای کلی</strong>
              </span>
              <span className="admin-action">+ آیتم جدید</span>
            </div>
            <div className="admin-cards">
              {['کاربران', 'سفارش‌ها', 'گزارش‌ها'].map((label, index) => (
                <div className="admin-card" key={label}>
                  <small>{label}</small>
                  <strong>{['۲۴۸', '۱٬۲۴۰', '۸۴٪'][index]}</strong>
                  <span />
                </div>
              ))}
            </div>
            <div className="admin-rows">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CoffeeVisual() {
  return (
    <div className="mock mock-coffee">
      <div className="coffee-glow" aria-hidden="true" />
      <div className="coffee-card">
        <span className="coffee-avatar">☕</span>
        <small>buy me a coffee</small>
        <strong>یک قالب ساده، برای حمایت ساده.</strong>
        <p>بازسازی رابط کاربری با HTML و CSS</p>
        <span className="coffee-button">حمایت می‌کنم</span>
        <span className="coffee-hearts" aria-hidden="true">
          ♥ ♥ ♥
        </span>
      </div>
    </div>
  )
}

function ProjectVisual({ variant }) {
  if (variant === 'dashboard') return <DashboardVisual />
  if (variant === 'shop') return <ShopVisual />
  if (variant === 'mobile') return <MobileVisual />
  if (variant === 'code') return <CodeVisual />
  if (variant === 'bot') return <BotVisual />
  if (variant === 'admin') return <AdminVisual />
  if (variant === 'coffee') return <CoffeeVisual />
  return <IotVisual />
}

function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousActiveElement = document.activeElement
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.classList.add('modal-open')
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.classList.remove('modal-open')
      document.removeEventListener('keydown', onKeyDown)
      previousActiveElement?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-modal-title-${project.id}`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="بستن جزئیات پروژه"
        >
          <Icon name="x" size={20} />
        </button>

        <div className="modal-visual">
          <ProjectVisual variant={project.visual} />
        </div>

        <div className="modal-body">
          <div className="project-meta">
            <span className="project-category">{project.categoryLabel}</span>
            <span className="project-year">{project.year}</span>
          </div>

          <h3 id={`project-modal-title-${project.id}`}>{project.title}</h3>
          <p className="modal-description">{project.details}</p>

          <div className="modal-highlights">
            <h4>نکته‌های مهم پروژه</h4>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <Icon name="check" size={15} />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-tags modal-tags">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="modal-actions">
            <a className="button button-accent" href={project.link} target="_blank" rel="noreferrer">
              <Icon name="github" size={17} />
              <span>دیدن در گیت‌هاب</span>
              <Icon name="external-link" size={14} />
            </a>
            <button className="button button-ghost" type="button" onClick={onClose}>
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          index="۰۴"
          kicker="نمونه‌کارها"
          title={
            <>
              چیزهایی که
              <br />
              <span className="title-accent">ساخته‌ام.</span>
            </>
          }
          description="چند نمونه از پروژه‌هایی که در آن‌ها نقش طراحی و توسعه داشتم. برای دیدن جزئیات هر پروژه روی آن کلیک کن."
          aside={
            <a className="section-link" href={projects[0].link} target="_blank" rel="noreferrer">
              گیت‌هاب من
              <Icon name="arrow-up-left" size={15} />
            </a>
          }
        />

        <div className="project-toolbar" data-reveal>
          <div className="filter-list" role="group" aria-label="فیلتر پروژه‌ها">
            {projectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-button ${activeFilter === filter.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <span className="project-count" aria-live="polite">
            {filteredProjects.length.toLocaleString('fa-IR')} پروژه
          </span>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card"
              key={`${activeFilter}-${project.id}`}
              style={{ '--project-delay': `${index * 65}ms` }}
            >
              <div className="project-visual-wrap">
                <ProjectVisual variant={project.visual} />
                <button
                  type="button"
                  className="project-visual-hit"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`مشاهده‌ی جزئیات ${project.title}`}
                >
                  <span className="project-open-icon" aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </button>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-category">{project.categoryLabel}</span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.summary}</p>

                <div className="project-footer">
                  <div className="project-tags">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="project-detail-button"
                    onClick={() => setSelectedProject(project)}
                  >
                    جزئیات
                    <Icon name="arrow-left" size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
