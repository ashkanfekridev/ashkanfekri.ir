import { createRoot } from 'react-dom/client'
import posts from './posts.json'
import './style.css'

function Post({ post, index }) {
  return (
    <article className="post-card" style={{ '--delay': `${index * 75}ms` }}>
      <div className="post-top">
        <div className="avatar" aria-hidden="true">
          ا<span>ف</span>
        </div>
        <div className="identity">
          <strong>اشکان فکری</strong>
          <span className="handle">@ashkanfekridev</span>
        </div>
        <time className="post-date" dateTime={post.datetime || undefined}>
          {post.date}
        </time>
      </div>

      {post.title && <h2 className="post-title">{post.title}</h2>}
      <p className="post-text">{post.text}</p>

      {post.tags?.length > 0 && (
        <div className="tags">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div className="post-footer">
        <span>
          <i aria-hidden="true">✳</i> یادداشت کوتاه
        </span>
        <span>{post.readingTime || '۲ دقیقه مطالعه'}</span>
      </div>
    </article>
  )
}

function App() {
  const sortedPosts = [...posts].sort(
    (first, second) => new Date(second.datetime) - new Date(first.datetime),
  )

  return (
    <main className="shell">
      <header className="topbar">
        <a className="back-link" href="/">
          <span aria-hidden="true">←</span> صفحه‌ی اصلی
        </a>
        <span className="site-label">
          <span className="status-dot" /> ashkanfekri.ir
        </span>
      </header>

      <section className="hero">
        <div className="hero-orb" aria-hidden="true" />
        <p className="eyebrow">
          <span /> دفترچه‌ی یادداشت
        </p>
        <h1>
          فکرها، <span>در چند خط.</span>
        </h1>
        <p className="intro">
          یادداشت‌های کوتاه من درباره‌ی برنامه‌نویسی، محصول و چیزهایی که در مسیر یاد می‌گیرم.
        </p>
        <div className="hero-bottom">
          <span>نوشته‌های پراکنده، فکرهای ماندگار</span>
          <span className="count">{sortedPosts.length.toLocaleString('fa-IR')} نوشته</span>
        </div>
      </section>

      <section aria-label="نوشته‌ها" className="feed">
        {sortedPosts.map((post, index) => (
          <Post key={`${post.datetime || post.date}-${index}`} post={post} index={index} />
        ))}
      </section>

      <footer className="footer">
        <a href="/" className="footer-link">
          بازگشت به وب‌سایت
          <span aria-hidden="true">↗</span>
        </a>
        <span>© اشکان فکری</span>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
