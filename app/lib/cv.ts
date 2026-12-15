// Dữ kiện nghề nghiệp lấy từ CV "Fullstack developer" (nguồn sự thật — spec BR-1).
// Spec Phụ lục A. CỐ Ý không có số điện thoại (BR-3).
// D3 (v2, 2026-12-13): Ngôi Nhà Hùng Hậu dùng SQL Server theo CV mới (thay quyết định MySQL 2026-10-16).

export const profile = {
  name: 'Le Hoang Thien',
  // v2 L3 CHG-label (2026-12-14): theo CV mới ("Full-stack", "4+ years"), thống nhất với Hero.
  title: 'Full-stack Developer',
  yearsLabel: '4+ yrs',
  summary:
    'Software Developer with 4 years of experience building and optimizing scalable web applications and cross-platform solutions. Strong expertise in JavaScript/TypeScript ecosystems, including React, Next.js, and Angular. Experienced in designing clean UI architectures, integrating RESTful APIs, and improving performance. A proactive team player with strong problem-solving skills and a continuous learning mindset.',
  email: 'lehollo09112000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/thien-le-hoang-074313208/',
  github: 'https://github.com/ThienLe0911',
  resume: '/resume/Le-Hoang-Thien-Fullstack-Developer.pdf',
  // BR-8: trạng thái availability do chủ site quyết định; đặt open=false để ẩn dòng trạng thái.
  // v2 L5 FR-3: nhãn theo D2.
  availability: { open: true, label: 'Open to remote full-time roles' },
  // D2 (v2): tín hiệu remote đã xác nhận. Không ghi giờ chồng lấp hay khu vực múi giờ (L3-BR-2).
  remote: { location: 'Ho Chi Minh City, Vietnam', timezone: 'GMT+7', openTo: 'Remote · full-time' },
} as const;

/**
 * Thông tin file CV (v2 L5 FR-3). `pages` khớp file trong `public/resume/` (CV 2026-12: 2 trang, kiểm bằng pdfinfo);
 * T4 (2026-12-15): đã thay CV PDF mới, số trang không đổi.
 */
export const resumeMeta = { pages: 2, updated: 'Dec 2026' } as const;

export interface SkillGroup {
  label: string;
  items: string[];
}

// v2 L4: 7 nhóm theo CV mới (Phụ lục A › Technical skills) [C15].
export const skillGroups: SkillGroup[] = [
  { label: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Dart', 'SQL', 'HTML5', 'CSS3/SCSS'] },
  {
    label: 'Backend',
    items: ['Node.js (Koa, Express, Next.js API routes)', 'Sequelize', 'REST APIs', 'Socket.IO', 'Cron & background jobs'],
  },
  {
    label: 'Frontend',
    items: ['React 18/19', 'Next.js (SSR)', 'TanStack Query', 'Angular', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Material UI'],
  },
  { label: 'Mobile', items: ['Flutter', 'Store releases on iOS and Android'] },
  { label: 'Data', items: ['MySQL', 'SQL Server', 'Redis', 'Elasticsearch'] },
  {
    label: 'Integrations',
    items: ['MoMo', 'ZaloPay', 'VNPay', 'Sacombank Pay', 'GHN', 'Zalo ZNS', 'Azure AD / Microsoft 365 (OAuth 2.0)'],
  },
  { label: 'DevOps & QA', items: ['Docker', 'GitLab CI', 'PM2', 'Grafana', 'Jest', 'Playwright'] },
];

/** Một mảng việc trong một vị trí (v2 L4 FR-2). */
export interface ExperienceArea {
  id: string;
  title: string;
  body: string;
  /** Slug case study chứa bằng chứng, nếu có. */
  caseStudy?: string;
}

export interface ExperienceEntry {
  id: 'hunghau' | 'dxc';
  company: string;
  role: string;
  period: string;
  scope: string;
  stack: string[];
  areas: ExperienceArea[];
}

// Copy đã duyệt: Docs/features/portfolio-v2/experience-and-how-i-work/content-draft.md (mã nguồn [C#]).
// L4-D6: stack HungHau theo đúng CV (không Edge.js); case study myU vẫn giữ Edge.js (L2-D1).
export const experience: ExperienceEntry[] = [
  {
    id: 'hunghau',
    company: 'HungHau Holdings',
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    scope:
      'Three product lines: the myU e-commerce platform (customer web, admin, Flutter app and identity service), an event and minigame platform (one shared backend for many campaigns), and Ngôi Nhà Hùng Hậu, an internal HRM and content platform for web and mobile.',
    stack: ['Node.js (Koa, Express)', 'Next.js 16', 'React 19', 'TypeScript', 'Flutter', 'MySQL', 'SQL Server', 'Redis', 'Elasticsearch', 'Socket.IO', 'AWS S3'],
    areas: [
      {
        id: 'payment-correctness',
        title: 'Payment correctness',
        body: 'Led the redesign of order payments across MoMo, ZaloPay, VNPay, Sacombank Pay and the in-app coin wallet. Consolidated three duplicated settlement paths into one idempotent handler with row locks and conditional status updates, and added gateway reconciliation jobs and safe payment-method switching. Rolled out behind a feature flag after 260+ automated sandbox and concurrency tests.', // C3
        caseStudy: 'myu',
      },
      {
        id: 'checkout',
        title: 'Checkout & order rules',
        body: 'Built coupon rules (whitelists, per-user limits, shop-level coupons, blocking reuse across orders) and self-pickup flows across web, mobile and admin, and eliminated duplicate orders and vendor transactions under concurrent requests.', // C4
        caseStudy: 'myu',
      },
      {
        id: 'identity',
        title: 'Identity & authentication',
        body: 'Extended the identity service with device verification and OTP over Zalo ZNS, with automatic SMS fallback when delivery fails, and monitored login flows in Grafana.', // C5
        caseStudy: 'myu-id',
      },
      {
        id: 'event-platform',
        title: 'Event platform',
        body: 'Built the backend and React frontends for campus event games (QR check-in, voting, quizzes, photo contests) with Microsoft 365 sign-in. A load test with 3,000 users had 0 errors across 20,100 writes, no duplicate check-ins or votes, and a reconciliation ledger that matched after every run. The leaderboard is served from a 30-second single-flight cache: ~6,500 polls in 65 seconds produced 8 database queries (p95 3 ms). Also maintain a lucky-draw service with exact weighted-probability selection.', // C6
        caseStudy: 'event-platform',
      },
      {
        id: 'internal-hrm',
        title: 'Internal HRM platform',
        body: 'Built on Next.js and SQL Server, with Azure AD single sign-on, role-based access and a middleware chain for request tracing and API audit logs. Real-time posts and comments (Socket.IO), multi-level performance reviews, dynamic registration forms and a server-driven mobile CMS. A load test of 100 concurrent registrations produced no duplicates and no lost records.', // C7
        caseStudy: 'hung-hau-house',
      },
      {
        id: 'performance',
        title: 'Performance',
        body: 'Profiled the event backend stage by stage (p50/p95/p99) and found the database connection pool, not compute, was the limit: raising it from 5 to 20 cut check-in p95 from 1.3 s to 0.23 s at 3,000 requests per minute and tripled write throughput. Traced 13–15 s timeouts after idle periods to stale pooled connections, reproduced them through a TCP proxy and fixed them with idle eviction. Streamed large Excel exports for a support ticket system in batches with backpressure, keeping memory flat at any size. Moved data-heavy HRM pages to server rendering with TanStack Query caching.', // C8
        caseStudy: 'event-platform',
      },
      {
        id: 'mobile-delivery',
        title: 'Mobile delivery',
        body: 'Ship regular releases of the myU Flutter app on iOS and Android, including the Android 16 / 16 KB page-size migration, deep links and in-app payments.', // C9
      },
      {
        id: 'engineering-practice',
        title: 'Engineering practice',
        body: 'Set up GitLab CI/CD with PM2 deployments. Work spec-first with AI coding agents: written specs, ADRs and impact analysis before code, then independent review and QA.', // C10
      },
    ],
  },
  {
    id: 'dxc',
    company: 'DXC Technology Vietnam',
    role: 'Front-end Developer',
    period: 'Feb 2022 – Oct 2024',
    scope: 'Project Modernize UI/UX: an enterprise product rebuilt in Angular.', // C11
    stack: ['Angular', 'TypeScript', 'HTML', 'SCSS', 'Jira', 'Marvel', 'TortoiseGit', 'Postman'],
    areas: [
      {
        id: 'configuration-driven-onboarding',
        title: 'Configuration-driven onboarding',
        body: 'Moved product onboarding to a configuration-driven design, where a product is defined by its code, type and workflow. Onboarding went from about a week to a few hours, with no code changes.', // C12
      },
      {
        id: 'dxc-performance',
        title: 'Performance',
        body: 'Cut initial load time by 50% with lazy loading, code splitting and image compression.', // C13
      },
      {
        id: 'reusable-ui',
        title: 'Reusable UI',
        body: 'Reusable Angular components, custom directives and pipes, CRUD for multiple transaction types, responsive layouts for tablet devices, and API error handling.', // C14
      },
    ],
  },
];

export interface EducationEntry {
  degree: string;
  detail: string;
}

// [C16]. L4-D3: Master's chưa có tên trường; L4-D4: chứng chỉ chỉ ghi tên.
export const education: EducationEntry[] = [
  { degree: 'Master of Computer Science', detail: 'In progress' },
  { degree: 'Bachelor of Software Engineering', detail: 'University of Information Technology, VNU-HCM · 2018 – 2023' },
];

export const certifications: string[] = ['AWS Certified Cloud Practitioner'];
