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
  // BR-8: trạng thái availability do chủ site quyết định; đặt open=false để ẩn badge.
  availability: { open: true, label: 'Available for work' },
  // D2 (v2): tín hiệu remote đã xác nhận. Không ghi giờ chồng lấp hay khu vực múi giờ (L3-BR-2).
  remote: { location: 'Ho Chi Minh City, Vietnam', timezone: 'GMT+7', openTo: 'Remote · full-time' },
} as const;

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: 'Backend', items: ['Redis', 'Node.js', 'Express', 'Sequelize', 'MySQL', 'SQL Server'] },
  { label: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3/SCSS'] },
  {
    label: 'Frameworks & Libraries',
    items: ['React 18/19 (Context API, Hooks)', 'Next.js', 'TanStack Query (React Query)'],
  },
  { label: 'UI & Styling', items: ['Tailwind CSS', 'Material UI', 'Shadcn/ui', 'Bootstrap'] },
  {
    label: 'Tools & Platforms',
    items: ['AWS (S3, Cloud Practitioner)', 'Docker', 'Socket.IO', 'GitHub', 'Postman'],
  },
];

export interface Bullet {
  text: string;
  /** Kết quả nổi bật: dùng cho khung xem nhanh (timeline preview). */
  key?: boolean;
}

export interface ExperienceProject {
  name: string;
  /** Khoảng thời gian riêng của dự án nếu CV có ghi. */
  period?: string;
  summary?: string;
  platforms?: string[];
  stack: string[];
  bullets: Bullet[];
  /** Slug case study trên site, nếu có. */
  caseStudy?: string;
}

export interface ExperienceEntry {
  id: 'hunghau' | 'dxc';
  company: string;
  role: string;
  period: string;
  projects: ExperienceProject[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'hunghau',
    company: 'HungHau Holdings',
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    projects: [
      {
        name: 'myU — E-commerce Platform (Web & Mobile)',
        platforms: ['Web', 'Android', 'iOS'],
        stack: ['Flutter (Dart)', 'Node.js (Koa)', 'Edge.js (SSR)', 'Tailwind CSS', 'Redis', 'MySQL', 'REST APIs'],
        caseStudy: 'myu',
        bullets: [
          {
            text: 'Designed an end-to-end Order Management System covering order creation, payment integration, shipping, inventory synchronization and the full transaction lifecycle.',
            key: true,
          },
          {
            text: 'Implemented coupon selection and validation supporting multiple promotion rules while keeping pricing consistent throughout checkout.',
          },
          {
            text: 'Redesigned the fulfillment workflow to support both traditional delivery and self-pickup, from order creation to completion.',
          },
          {
            text: 'Integrated multiple e-wallets (MoMo, ZaloPay, VNPay) and third-party logistics (GHN) via APIs and Webhooks.',
            key: true,
          },
          {
            text: 'Implemented secure authentication and identity verification using JWT, OTP, phone binding and Zalo ZNS integration.',
          },
          {
            text: 'Built a centralized logging system with correlation IDs for API tracing, transaction auditing and production troubleshooting.',
          },
          {
            text: 'Optimized high-concurrency order processing with Redis caching, API rate limiting and database indexing to reduce lock contention and improve query performance at peak traffic.',
            key: true,
          },
          {
            text: 'Developed and maintained cross-platform mobile apps with Flutter, integrating REST APIs and shipping production releases on iOS and Android.',
          },
        ],
      },
      {
        name: 'Ngôi Nhà Hùng Hậu — Internal HRM & Content Management Platform',
        summary:
          'Internal platform for employee management, internal communications and configurable mobile content delivery.',
        stack: ['Next.js 16', 'React 19', 'TypeScript', 'Node.js', 'SQL Server', 'Redis', 'Socket.IO', 'AWS S3'],
        caseStudy: 'hung-hau-house',
        bullets: [
          {
            text: 'Designed Identity & Access Management: Azure AD Single Sign-On (OAuth 2.0), JWT authentication, Role-Based Access Control (RBAC) and user profile management.',
            key: true,
          },
          {
            text: 'Built an internal content management system with real-time synchronization of post publishing, comments, reactions and status updates using Socket.IO.',
          },
          {
            text: 'Designed a Server-Driven UI (SDUI) architecture so mobile screens are configured through database-managed screens, reusable content blocks and block items, without app updates.',
            key: true,
          },
          {
            text: 'Introduced background workers for large Excel import/export tasks, improving responsiveness and preventing request timeouts.',
          },
          {
            text: 'Migrated data-heavy pages from CSR to SSR, reducing first-load time and eliminating blank-screen loading states.',
            key: true,
          },
          {
            text: 'Applied TanStack Query for client-side caching with mutation-based invalidation and optimistic updates, so data is refetched only when it changes.',
          },
          {
            text: 'Combined Redis caching, API rate limiting and composite indexes to cut unnecessary database queries and network requests.',
          },
          {
            text: 'Designed observability features: audit logging, request tracing with correlation IDs, centralized error handling and middleware-based exception management.',
          },
        ],
      },
    ],
  },
  {
    id: 'dxc',
    company: 'DXC Technology Vietnam',
    role: 'Front-end Developer',
    period: 'Feb 2022 – Oct 2024',
    projects: [
      {
        name: 'Modernize UI/UX',
        period: 'Feb 2022 – Feb 2023',
        stack: ['Angular', 'HTML', 'SCSS', 'TypeScript', 'Jira', 'Marvelapp', 'TortoiseGit', 'Postman'],
        bullets: [
          {
            text: 'Refactored slow product onboarding into a configuration-driven design where a product is defined by its code, type and assigned workflow, cutting onboarding from ~1 week to a few hours with no code changes.',
            key: true,
          },
          { text: 'Developed and maintained highly reusable Angular components for efficient UI development.' },
          { text: 'Implemented robust CRUD operations for multiple transaction types.' },
          {
            text: 'Optimized performance with lazy loading, code splitting and aggressive image compression, achieving a 50% reduction in initial load time.',
            key: true,
          },
          { text: 'Implemented responsive UI for tablet devices.' },
          { text: 'Resolved API-related issues and defects, improving application stability.' },
          {
            text: 'Created custom Angular directives and pipes for date pickers, input fields and data formatting.',
          },
        ],
      },
    ],
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  major: string;
  period: string;
}

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Software Engineering',
    school: 'University of Information Technology (UIT)',
    major: 'Software Engineering',
    period: '2018 – 2023',
  },
];
