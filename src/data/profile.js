import notesData from '../../blog/posts.json'

/*
 * محتوای رزومه، لینک‌ها، پروژه‌ها و تجربه‌های سایت از همین فایل خوانده می‌شود.
 * برای تغییر اطلاعات کافی است مقدارهای همین فایل را ویرایش کنی.
 */

export const profile = {
  name: 'اشکان فکری',
  nameFa: 'اشکان (یوسف) فکری',
  nameEn: 'Ashkan Fekri',
  initials: 'اف',
  role: 'توسعه‌دهنده بک‌اند',
  email: 'ashkanfekridev@gmail.com',
  phone: '+98 911 616 9846',
  phoneHref: '+989116169846',
  location: 'گیلان، رشت',
  education: 'کارشناسی علوم کامپیوتر',
  github: 'https://github.com/ashkanfekridev',
  linkedin: 'https://linkedin.com/in/youseffekri',
  website: 'https://ashkanfekri.ir',
  instagram: 'https://instagram.com/ashkanfekridev',
  blog: '/blog/',
  availability: 'توسعه‌دهنده بک‌اند در شاپفا',
  intro:
    'از الکترونیک و ساخت صفحات وب شروع کردم؛ امروز بیشتر روی توسعه‌ی بک‌اند، طراحی API و ساخت سرویس‌های قابل نگهداری با Laravel و Go تمرکز دارم. از مرداد ۱۴۰۵ در تیم شاپفا به عنوان توسعه‌دهنده بک‌اند فعالیت می‌کنم.',
  shortBio: 'توسعه‌دهنده‌ی بک‌اند. مشتاق Laravel، Go و ساخت سرویس‌های ساده و قابل نگهداری.',
}

export const navItems = [
  { id: 'home', label: 'خانه' },
  { id: 'about', label: 'درباره من' },
  { id: 'skills', label: 'مهارت‌ها' },
  { id: 'experience', label: 'تجربه' },
  { id: 'projects', label: 'پروژه‌ها' },
  { id: 'journal', label: 'یادداشت‌ها' },
]

export const stats = [
  { value: '۸+', label: 'سال تجربه' },
  { value: '۱۳+', label: 'تجربه و همکاری' },
  { value: '۴', label: 'حوزه‌ی تخصص' },
]

export const facts = [
  { icon: 'map-pin', label: 'موقعیت', value: 'گیلان، رشت' },
  { icon: 'briefcase', label: 'نقش فعلی', value: 'بک‌اند در شاپفا' },
  { icon: 'award', label: 'تحصیلات', value: 'کارشناسی علوم کامپیوتر' },
  { icon: 'layers', label: 'تمرکز', value: 'Laravel، Go و API' },
  { icon: 'globe', label: 'زبان', value: 'فارسی و انگلیسی فنی' },
]

export const services = [
  {
    icon: 'database',
    title: 'توسعه‌ی بک‌اند',
    description: 'طراحی و پیاده‌سازی سرویس‌های بک‌اند با Laravel و PHP؛ از مدل داده تا API قابل نگهداری.',
  },
  {
    icon: 'terminal',
    title: 'سرویس‌های Go',
    description: 'توسعه‌ی میکروسرویس‌های سبک و سریع با Go و Gin و اتصال آن‌ها به سرویس‌های داخلی.',
  },
  {
    icon: 'zap',
    title: 'API و ارتباطات',
    description: 'طراحی REST API، GraphQL و WebSocket؛ همراه با Redis، NATS و RabbitMQ.',
  },
  {
    icon: 'layers',
    title: 'زیرساخت و مستندسازی',
    description: 'Docker، CI/CD و مستندسازی فنی؛ برای اینکه سرویس‌ها قابل اجرا، قابل فهم و قابل تحویل باشند.',
  },
]

export const skillGroups = [
  {
    index: '۰۱',
    icon: 'code',
    title: 'بک‌اند',
    description: 'ساخت API و سرویس‌های ماژولار برای محصولاتی که باید رشد کنند و مدت‌ها زنده بمانند.',
    items: ['PHP', 'Laravel', 'Go', 'Gin', 'REST API', 'GraphQL', 'WebSocket'],
  },
  {
    index: '۰۲',
    icon: 'database',
    title: 'داده و پیام‌رسانی',
    description: 'انتخاب و استفاده‌ی درست از پایگاه‌داده‌ها، کش و صف‌ها در معماری سرویس‌ها.',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'NATS', 'RabbitMQ'],
  },
  {
    index: '۰۳',
    icon: 'cpu',
    title: 'زیرساخت و ابزارها',
    description: 'اجرای سرویس‌ها، اتوماسیون تحویل و کار روزمره با ابزارهای تیم‌های محصول.',
    items: ['Docker', 'CI/CD', 'Git / GitHub', 'Linux', 'AWS', 'Firebase'],
  },
  {
    index: '۰۴',
    icon: 'pen-tool',
    title: 'فرانت‌اند و کیفیت',
    description: 'اضافه‌کردن رابط‌های متناسب به سرویس‌ها و بالا نگه‌داشتن کیفیت و خوانایی کد.',
    items: ['JavaScript', 'Vue.js', 'Next.js', 'TailwindCSS', 'Clean Code / SOLID', 'Code Review', 'مستندسازی فنی'],
  },
]

export const experience = [
  {
    period: 'مرداد ۱۴۰۵ — اکنون',
    role: 'توسعه‌دهنده‌ی بک‌اند',
    org: 'شاپفا',
    summary: 'فعالیت در تیم بک‌اند شاپفا روی توسعه و نگهداری سرویس‌های محصول.',
    points: [
      'توسعه و نگهداری سرویس‌های بک‌اند محصول',
      'همکاری با تیم محصول و سایر توسعه‌دهنده‌ها',
    ],
    stack: ['Laravel', 'PHP', 'REST API', 'MySQL'],
    current: true,
  },
  {
    period: 'آبان ۱۴۰۴ — خرداد ۱۴۰۵',
    role: 'کارشناس ارشد توسعه‌دهنده‌ی نرم‌افزار',
    org: 'پل استار',
    summary: 'ایجاد یک ساختار یکپارچه برای توسعه‌ی سرویس‌ها بر پایه‌ی معماری میکروسرویس و توسعه‌ی سرویس‌های داخلی.',
    points: [],
    stack: ['PHP', 'Laravel', 'Go', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'Firebase', 'CI/CD', 'DevOps'],
  },
  {
    period: 'مرداد ۱۴۰۴ — آبان ۱۴۰۴',
    role: 'توسعه‌دهنده‌ی نرم‌افزار',
    org: 'فریلنسر',
    summary: 'توسعه‌ی نرم‌افزار و یادگیری تکنولوژی‌های جدید.',
    points: [],
    stack: ['PHP', 'Laravel', 'Go', 'Gin', 'PostgreSQL', 'NATS'],
  },
  {
    period: 'خرداد ۱۴۰۴ — مرداد ۱۴۰۴',
    role: 'کارشناس مستندات فنی',
    org: 'بانک آینده',
    summary: 'بروزرسانی و ایجاد تغییرات روی سرویس مطابق نیاز تیم محصول جدید.',
    points: [],
    stack: ['Laravel', 'Atlassian API', 'Product Flow', 'CI/CD', 'DevOps'],
  },
  {
    period: 'فروردین ۱۴۰۴ — اردیبهشت ۱۴۰۴',
    role: 'مشاور توسعه‌ی راهکارها',
    org: 'ستون (رایانش ابری هزاردستان)',
    summary: 'مستندسازی فنی و همراهی در راهکارهای توسعه‌ی سرویس.',
    points: [],
    stack: ['Laravel', 'SQL', 'Redis'],
  },
  {
    period: 'خرداد ۱۴۰۳ — دی ۱۴۰۳',
    role: 'توسعه‌دهنده‌ی بک‌اند',
    org: 'پلتفرم هوش مصنوعی هوشک',
    summary: 'توسعه‌ی سرویس‌های بک‌اند پلتفرم هوش مصنوعی و کار با APIهای مدل‌های زبانی و سرویس‌های ابری.',
    points: [],
    stack: ['Laravel', 'Modular', 'MySQL', 'Redis', 'Docker', 'REST API', 'WebSocket', 'AWS', 'OpenAI API', 'Gemini API'],
  },
  {
    period: 'اسفند ۱۴۰۱ — آبان ۱۴۰۳',
    role: 'کارشناس مستندات فنی',
    org: 'بانک آینده',
    summary: 'توسعه‌ی سرویس یکپارچه‌ی مدیریت فرایندهای نگهداری و ایجاد مستندات فنی سرویس‌های قدیمی زیرساخت مالی.',
    points: [
      'توسعه‌ی سرویس راهکار یکپارچه‌ی مدیریت فرایندهای نگهداری مستندات فنی',
      'ایجاد مستندات سرویس‌های قدیمی که قرار بود به‌صورت کامل از نو نوشته شوند',
      'توسعه‌ی سرویس مستندسازی با قابلیت‌های شخصی‌سازی‌شده',
    ],
    stack: ['Laravel', 'Alpine.js', 'Atlassian API', 'Code Review', 'Product Flow', 'CI/CD', 'DevOps'],
  },
  {
    period: 'دوران سربازی',
    role: 'توسعه‌دهنده‌ی فول‌استک',
    org: 'سازمان فاوا ارتش',
    summary: 'سرویس مدیریت انبارهای خورد در سطح پادگان‌ها برای سرعت‌بخشی به فرایند ذی‌حسابان.',
    points: [],
    stack: ['Laravel', 'PostgreSQL', 'Excel', 'Linux', 'Windows Server', 'Docker', 'REST API', 'Logger', 'Bootstrap', 'Alpine.js'],
  },
  {
    period: 'دوران سربازی',
    role: 'توسعه‌دهنده‌ی فول‌استک',
    org: 'سازمان منابع انسانی ارتش',
    summary: 'سرویس مدیریت خدمات سربازان برای سرباز منشی‌ها؛ شامل مرخصی و پیگیری بیرون‌یگانی و درون‌یگانی.',
    points: [],
    stack: ['Laravel', 'PostgreSQL', 'Excel', 'Microsoft Office', 'Automation', 'Bootstrap', 'Alpine.js'],
  },
  {
    period: 'تیر ۱۴۰۱ — آبان ۱۴۰۱',
    role: 'توسعه‌دهنده‌ی بک‌اند',
    org: 'فروشگاه اینترنتی هدهد مارکت',
    summary: 'توسعه‌ی بک‌اند فروشگاه اینترنتی و ساخت سرویس‌های ماژولار، تست‌شده و مستند.',
    points: [],
    stack: ['Laravel', 'MySQL', 'REST API', 'Modular', 'Testing', 'Documentation'],
  },
  {
    period: 'خرداد ۱۴۰۱ — آبان ۱۴۰۱',
    role: 'توسعه‌دهنده‌ی بک‌اند',
    org: 'شبکه جهانی هدهد',
    summary: 'توسعه‌ی بک‌اند سرویس‌های شبکه و ساخت APIهای ماژولار و مستند.',
    points: [],
    stack: ['Laravel', 'MySQL', 'REST API', 'Modular', 'Testing', 'Documentation'],
  },
  {
    period: 'مهر ۱۳۹۹ — مهر ۱۴۰۰',
    role: 'توسعه‌دهنده‌ی فول‌استک',
    org: 'همکارجو',
    summary: 'توسعه‌ی سرویس‌های فول‌استک با Laravel، Vue.js، Redis و Docker.',
    points: [],
    stack: ['Laravel', 'MySQL', 'Redis', 'Docker', 'REST API', 'Vue.js', 'Bootstrap', 'Micro Service'],
  },
  {
    period: 'تیر ۱۳۹۸ — مهر ۱۳۹۹',
    role: 'بنیان‌گذار و توسعه‌دهنده‌ی فول‌استک',
    org: 'پلتفرم سفر اشتراکی اما (EMA)',
    summary: 'بنیان‌گذاری و توسعه‌ی یک پلتفرم سفر اشتراکی با Laravel، SQL و Redis.',
    points: [],
    stack: ['Laravel', 'SQL', 'Redis'],
  },
  {
    period: 'خرداد ۱۳۹۶ — دی ۱۳۹۷',
    role: 'توسعه‌دهنده',
    org: 'هفت‌ساز',
    summary: 'توسعه‌ی پلتفرمی برای فروش بلیت و برگزاری رویدادهای فرهنگی و هنری در استان گیلان.',
    points: [],
    stack: ['Laravel', 'SQL', 'Redis', 'Bootstrap', 'jQuery'],
  },
]

export const projects = [
  {
    id: 'radio-javan',
    title: 'دانلودر رادیو جوان',
    category: 'php',
    categoryLabel: 'PHP / Next.js',
    year: 'پروژه‌ی شخصی',
    summary: 'بازنویسی و راه‌اندازی دوباره‌ی یک پروژه‌ی قدیمی که بعد از تغییر تکنولوژی از کار افتاده بود.',
    details:
      'این پروژه ادامه‌ی یک پروژه‌ی قدیمی بود. بعد از تغییر تکنولوژی، سرویس از کار افتاده بود و دوباره با web crawling، استخراج داده با Next.js SSR و TailwindCSS بازنویسی و راه‌اندازی شد.',
    highlights: [
      'web crawling و استخراج داده',
      'رابط Next.js با SSR',
      'بازنویسی کامل سرویس قدیمی',
    ],
    stack: ['PHP', 'Web Crawling', 'Next.js SSR', 'TailwindCSS'],
    visual: 'code',
    link: 'https://github.com/ashkanfekridev',
  },
  {
    id: 'telegram-bot-framework',
    title: 'فریمورک بات تلگرام',
    category: 'php',
    categoryLabel: 'PHP / Telegram API',
    year: 'پروژه‌ی شخصی',
    summary: 'یک فریمورک سبک و ساده برای ساخت ربات‌های تلگرام با PHP CLI.',
    details:
      'فریمورکی برای ساده‌کردن ساخت ربات‌های تلگرام؛ مبتنی بر Telegram Bot API، اجرای PHP CLI و ساختاری سبک برای شروع سریع پروژه‌های بات.',
    highlights: [
      'اتصال به Telegram Bot API',
      'اجرای CLI و ساختار سبک',
      'مناسب برای شروع سریع پروژه‌های بات',
    ],
    stack: ['PHP', 'Telegram Bot API', 'PHP CLI'],
    visual: 'bot',
    link: 'https://github.com/ashkanfekridev',
  },
  {
    id: 'admin-template',
    title: 'قالب پنل ادمین',
    category: 'ui',
    categoryLabel: 'HTML / Bootstrap',
    year: 'قالب رابط کاربری',
    summary: 'قالب پنل ادمین با بوت‌استرپ برای شروع سریع رابط‌های مدیریتی.',
    details:
      'یک قالب آماده‌ی پنل مدیریت با HTML، CSS و Bootstrap که برای ساخت سریع صفحه‌های داخلی و رابط‌های مدیریتی استفاده می‌شود.',
    highlights: [
      'ساختار آماده‌ی پنل مدیریت',
      'طراحی ریسپانسیو با Bootstrap',
      'مناسب برای نمونه‌سازی سریع محصول',
    ],
    stack: ['HTML', 'CSS', 'Bootstrap'],
    visual: 'admin',
    link: 'https://github.com/ashkanfekridev',
  },
  {
    id: 'buymeacoffee-clone',
    title: 'کلون قالب Buy Me a Coffee',
    category: 'ui',
    categoryLabel: 'HTML / CSS',
    year: 'قالب رابط کاربری',
    summary: 'شبیه‌سازی قالب Buy Me a Coffee با HTML و CSS.',
    details:
      'بازسازی ساختار و ظاهر قالب Buy Me a Coffee در قالب یک تمرین رابط کاربری؛ با HTML و CSS و تمرکز روی چیدمان، فاصله‌ها و جزئیات بصری.',
    highlights: [
      'بازسازی دقیق چیدمان',
      'تمرین پیاده‌سازی رابط کاربری',
      'ساختار سبک با HTML و CSS',
    ],
    stack: ['HTML', 'CSS'],
    visual: 'coffee',
    link: 'https://github.com/ashkanfekridev',
  },
]

export const projectFilters = [
  { id: 'all', label: 'همه' },
  { id: 'php', label: 'PHP' },
  { id: 'ui', label: 'رابط کاربری' },
]

export const techMarquee = [
  'PHP',
  'Laravel',
  'Go',
  'Gin',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Redis',
  'NATS',
  'RabbitMQ',
  'Docker',
  'Vue.js',
  'Next.js',
  'TailwindCSS',
  'REST API',
  'GraphQL',
  'WebSocket',
  'AWS',
]

export const notes = notesData
