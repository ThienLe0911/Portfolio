// Nội dung kể chuyện của case study (v2 L2). Copy đã duyệt: Docs/features/portfolio-v2/case-studies/content-draft.md.
// Mỗi con số trong keyResults/text có nguồn [S#] ở bảng "Đối chiếu nguồn" của file đó (L2-BR-1).

// Phân loại cho filter chip ở /projects (v2 L2 FR-4). Một case study có thể thuộc nhiều nhóm.
export type ProjectCategory = 'Payments' | 'Identity' | 'Real-time & performance' | 'Internal tools';

/** Một con số kết quả ở đầu case study (v2 L2 FR-2). */
export interface KeyResult {
  value: string;
  label: string;
}

/** Một quyết định kỹ thuật: chọn gì, vì sao, đánh đổi (v2 L2 FR-2). */
export interface Decision {
  title: string;
  choice: string;
  why: string;
  tradeOff: string;
}

export type FigureId = 'settlement' | 'leaderboard-cache' | 'otp-fallback' | 'hrm-pipeline';

export interface ProjectStory {
  tagline: string;
  summary: string;
  /** Một câu impact cho card ở /projects. */
  impact?: string;
  categories: ProjectCategory[];
  links?: { live?: string; deeplink?: string; deeplinkAndroid?: string };
  tech?: string[];
  // --- Cấu trúc case study (FR-2). Dự án "more work" chỉ cần các trường ở trên. ---
  role?: string;
  period?: string;
  keyResults?: KeyResult[];
  /** 2–3 kết quả cho card ở /projects: giá trị lấy từ keyResults, nhãn rút ngắn. */
  cardResults?: KeyResult[];
  context?: string;
  problem?: string;
  decisions?: Decision[];
  results?: string;
  /** "My role": chỉ những việc CV ghi là của chủ site (L2-BR-3). */
  myRole?: string;
  /** Sơ đồ FIG. n (FR-3), render bởi `app/components/project/figures`. */
  figure?: FigureId;
}

export const projectStories: Record<string, ProjectStory> = {
  myu: {
    tagline: 'Payment correctness for a multi-product commerce platform',
    summary:
      'I led the redesign of how myU settles order payments across MoMo, ZaloPay, VNPay, Sacombank Pay and an in-app coin wallet, so a paid order is settled exactly once, even when callbacks race each other.',
    impact: 'Rebuilt order payments around one idempotent settlement path, verified by 260+ automated tests.',
    categories: ['Payments'],
    links: {
      live: 'https://myu.vn/',
      deeplink: 'https://myu.onelink.me/Rp8t/itf3vbo1',
    },
    // L2-D1: giữ Edge.js theo xác nhận của chủ site (ngoại lệ so với BR-1).
    tech: ['Flutter', 'Node.js', 'Koa', 'Edge.js', 'Sequelize', 'MySQL', 'Redis', 'S3'],
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    keyResults: [
      { value: '3 → 1', label: 'Settlement paths merged into one idempotent handler' }, // S2 CV 2026-12
      { value: '260+', label: 'Automated sandbox and concurrency tests before rollout' }, // S3 CV 2026-12
      { value: '5', label: 'Payment methods on the same settlement path' }, // S4 CV 2026-12
      { value: '317K+', label: 'Transactions processed on the platform' }, // S1 Phase 3
    ],
    cardResults: [
      { value: '317K+', label: 'Transactions' },
      { value: '3 → 1', label: 'Settlement paths' },
      { value: '260+', label: 'Rollout tests' },
    ],
    context:
      'myU is a multi-product commerce platform with a customer website, an admin console, a Flutter app on iOS and Android, and a shared identity service. Customers pay through four payment gateways or an in-app coin wallet. Checkout also enforces business rules: coupon whitelists, per-user limits, shop-specific coupons and self-pickup orders.',
    problem:
      'Three separate code paths could settle the same order. Under concurrent callbacks and retries, they could disagree about an order’s state. A gateway could also confirm a payment that the platform never recorded. Concurrent requests could create duplicate orders or vendor transactions. In payments, every one of these is a support ticket or a financial discrepancy.',
    decisions: [
      {
        title: 'One idempotent settlement handler',
        choice:
          'Consolidate the three paths into a single handler that takes a row lock on the order and settles it with a conditional status update (only “pending” can become “paid”).',
        why: 'Correctness has to live in one place. A conditional update makes a repeated callback a harmless no-op instead of a second settlement.',
        tradeOff:
          'Settlement for the same order is serialized. That is acceptable, because contention is per order rather than global.',
      },
      {
        title: 'Reconcile with the gateways instead of trusting callbacks',
        choice:
          'A reconciliation job that checks gateway transactions against orders, plus a safe flow for switching payment method on an unpaid order.',
        why: 'Callbacks can arrive late, twice or not at all; the gateway’s record is the one that matters.',
        tradeOff: 'One more scheduled job to operate and monitor.',
      },
      {
        title: 'Roll out behind a feature flag, after automated proof',
        choice: '260+ automated sandbox and concurrency tests, then a flagged rollout.',
        why: 'Payment bugs are expensive to discover in production.',
        tradeOff: 'Old and new paths lived side by side for a while, so both had to be maintained.',
      },
    ],
    results:
      'The new handler went live behind a feature flag after passing 260+ sandbox and concurrency tests. Duplicate orders and vendor transactions under concurrent requests were eliminated. Checkout gained the coupon rules and self-pickup flow across web, mobile and admin.',
    myRole:
      'I led the payment-flow redesign: settlement handler, reconciliation job and payment-method switching. I built the coupon rules and the self-pickup flow, and removed the duplicate-order race. I also ship the Flutter app to the stores regularly.',
    figure: 'settlement',
  },
  'event-platform': {
    tagline: 'Real-time event games that stay correct under load',
    summary:
      'One shared backend and several React frontends run campus event games (QR check-in, voting, quizzes and photo contests) for thousands of people at once. I made it correct and fast under that load.',
    impact: '3,000 concurrent users, 0 errors across 20,100 writes, with no duplicate check-ins or votes.',
    categories: ['Real-time & performance'],
    // X3 (2026-12-14): stack theo xác nhận của chủ site.
    tech: ['Node.js', 'Express', 'React', 'MySQL', 'Redis', 'Microsoft 365 (OAuth 2.0)'],
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    keyResults: [
      { value: '0 errors', label: 'Across 20,100 writes with 3,000 concurrent users' }, // S5 CV 2026-12
      { value: '1.3 s → 0.23 s', label: 'Check-in p95 at 3,000 requests/min' }, // S6 CV 2026-12
      { value: '~6,500 → 8', label: 'Leaderboard polls in 65 s served by 8 DB queries (p95 3 ms)' }, // S7 CV 2026-12
      { value: '3×', label: 'Write throughput after fixing the real bottleneck' }, // S8 CV 2026-12
    ],
    cardResults: [
      { value: '0 errors', label: 'At 3,000 users' },
      { value: '1.3 s → 0.23 s', label: 'Check-in p95' },
      { value: '~6,500 → 8', label: 'Polls → DB queries' },
    ],
    context:
      'Campus events at HungHau run games for students and staff: QR check-in, voting, quizzes, photo contests and a lucky draw. People sign in with Microsoft 365. One backend serves every campaign; each event gets its own React frontend.',
    problem:
      'Event traffic arrives all at once: everyone checks in when the doors open and votes when the poll opens. The system must not drop a write and must not count a check-in or vote twice. Every leaderboard screen polls for updates, and each poll used to hit the database. At peak, check-in latency grew past a second.',
    decisions: [
      {
        title: 'Measure before optimizing',
        // "stage by stage" thay cho "phase by phase" của bản nháp: test AC-13 chặn từ "Phase".
        choice: 'Profile the backend stage by stage (p50, p95, p99) under realistic load.',
        why: 'The bottleneck turned out to be the database connection pool, not compute. Raising the pool from 5 to 20 cut check-in p95 from 1.3 s to 0.23 s and tripled write throughput.',
        tradeOff: 'More connections per instance, which has to stay within the database’s connection budget.',
      },
      {
        title: 'Serve the leaderboard from a single-flight cache',
        choice: 'A 30-second cache where concurrent requests share one in-flight refresh.',
        why: 'About 6,500 polls in 65 seconds produced only 8 database queries, with p95 at 3 ms.',
        tradeOff:
          'The leaderboard can be up to 30 seconds behind. That is fine for a screen on a wall, but not for scoring.',
      },
      {
        title: 'Evict idle connections',
        choice: 'Idle eviction in the connection pool.',
        why: 'Requests timed out after 13–15 s following quiet periods. I traced the cause to stale pooled connections and reproduced it through a TCP proxy before fixing it.',
        tradeOff: 'A fresh connection costs a little after idle time.',
      },
      {
        title: 'Make duplicates impossible, then prove it',
        // X4 (2026-12-14): unique constraint kết hợp row lock khi update.
        choice:
          'Unique constraints in the database combined with row locks on updates, plus a ledger reconciled after every load-test run.',
        why: '“No duplicate votes” has to hold under concurrency, not only in normal use.',
        tradeOff: 'Duplicate attempts become errors that the frontend must handle gracefully.',
      },
    ],
    results:
      'In a 3,000-user load test the platform completed 20,100 writes with 0 errors and no duplicate check-ins or votes, and the reconciliation ledger matched after every run. The lucky-draw service picks winners with exact weighted probability.',
    myRole:
      'I built the backend and the React frontends, ran the load tests and profiling, and made the pool, cache and idle-eviction fixes. I also maintain the lucky-draw service.',
    figure: 'leaderboard-cache',
  },
  'myu-id': {
    tagline: 'One sign-in for the myU ecosystem, with verified devices',
    summary:
      'MyU ID is the shared sign-in service for every myU product, and the source of truth for identity across them. I extended it with device verification and OTP delivery that falls back automatically when a channel fails.',
    impact: '223K+ users and 10K+ devices on one identity layer, with OTP that falls back from Zalo to SMS.',
    categories: ['Identity'],
    tech: ['Node.js', 'Koa', 'Sequelize', 'MySQL', 'Redis', 'Elasticsearch', 'Zalo ZNS', 'Grafana'],
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    keyResults: [
      { value: '223K+', label: 'Users on one identity layer' }, // S10 Phase 3
      { value: '10K+', label: 'Registered devices under verification' }, // S11 Phase 3
      { value: '309K+', label: 'OTPs sent' }, // S12 Phase 3
    ],
    cardResults: [
      { value: '223K+', label: 'Users' },
      { value: '10K+', label: 'Devices' },
      { value: '309K+', label: 'OTPs sent' },
    ],
    context:
      'Every myU product (web, admin and the Flutter app) signs users in through MyU ID. It runs OAuth 2.0 flows, social login and token refresh, and it keeps a structured log of every step of the auth flows.',
    problem:
      'Accounts were protected by a password alone, on any device. OTP delivery depended on a single channel, so when that channel failed, users simply could not finish signing in. The team also had little visibility into which step of a login flow was failing.',
    decisions: [
      {
        title: 'Verify new devices',
        choice:
          'A sign-in from an unknown device must pass an OTP before tokens are issued. Users can see and revoke their devices.',
        why: 'A stolen password is no longer enough on its own.',
        tradeOff: 'One extra step on a new device.',
      },
      {
        title: 'Zalo first, SMS as fallback',
        choice: 'Send OTP through Zalo ZNS and fall back to SMS automatically when delivery fails.',
        why: 'Most users are on Zalo, and a failed message should never end a sign-in.',
        tradeOff: 'Two providers to integrate and monitor, each with its own delivery states.',
      },
      {
        title: 'Watch the flow, not only the server',
        choice: 'Monitor login flows in Grafana, using the step-level logs the service already writes.',
        why: '“Login is broken” becomes “OTP delivery is failing at step 3”.',
        tradeOff: 'More logging volume and dashboards to maintain.',
      },
    ],
    results:
      '223K+ users and 10K+ registered devices are on one identity layer, and 309K+ OTPs have been sent. A failed Zalo message now falls back to SMS instead of ending the sign-in.',
    myRole:
      'I extended an existing service; I did not build MyU ID from scratch. My parts were device verification, OTP over Zalo ZNS with automatic SMS fallback, and Grafana monitoring of the login flows.',
    figure: 'otp-fallback',
  },
  events: {
    // v2 L2 (D4): mục "More work", không có trang chi tiết.
    tagline: 'Dynamic forms and surveys for large events',
    summary: 'Dynamic forms and surveys for large events, with QR check-in and reporting.',
    impact: '48 events, 270K+ survey responses.',
    categories: [],
    tech: ['Node.js', 'Express', 'Gatsby', 'React'],
  },
  'hung-hau-house': {
    tagline: 'Internal HRM & content platform for web and mobile',
    summary:
      'An internal platform where HungHau staff sign in with their Microsoft account to read and discuss company news, run performance reviews and register for events, on the web and in a mobile app whose screens are configured from the server.',
    impact:
      'An HRM platform with Azure AD sign-in, audited APIs and real-time posts; 100 concurrent registrations without a duplicate.',
    categories: ['Internal tools', 'Real-time & performance'],
    links: {
      live: 'https://hrm.hexagon.xyz/auth/login',
      deeplink: 'https://hrm.hexagon.xyz/open-app',
      deeplinkAndroid: 'https://hrm.hexagon.xyz/open-app-android',
    },
    // D3: SQL Server theo CV mới (thay MySQL).
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'SQL Server',
      'Sequelize',
      'TanStack Query',
      'Socket.IO',
      'AWS S3',
      'Azure AD',
    ],
    role: 'Full-stack Developer',
    period: 'Oct 2024 – Present',
    keyResults: [
      { value: '100', label: 'Concurrent registrations in a load test' }, // S13 CV 2026-12
      { value: '0', label: 'Duplicate or lost records in that test' }, // S13 CV 2026-12
    ],
    cardResults: [
      { value: '100', label: 'Concurrent registrations' },
      { value: '0', label: 'Duplicates or lost records' },
    ],
    context:
      'The platform covers users and organization, news posts with comments and reactions, multi-level performance reviews, dynamic registration forms and a server-driven CMS for the mobile app. It runs on Next.js with SQL Server, and every employee signs in with Azure AD.',
    problem:
      'HR and internal communications need an audit trail: who did what, through which request. Performance reviews and registrations must never lose or duplicate a record. Pages are data-heavy, and the mobile app needed new content without a store release for every change.',
    decisions: [
      {
        title: 'One middleware chain for every API request',
        choice:
          'Request tracing → Azure AD token verification → API audit log, run in that order before any controller.',
        why: 'Tracing, auth and auditing are guaranteed rather than remembered endpoint by endpoint.',
        tradeOff: 'A small cost on every request, and the order of the chain becomes part of the contract.',
      },
      {
        title: 'Registrations that cannot duplicate',
        choice:
          'A transactional write with a uniqueness guarantee, load-tested with 100 concurrent registrations.',
        why: 'When registration opens, many staff submit at the same second.',
        tradeOff: 'A rejected duplicate has to show a clear message instead of a generic error.',
      },
      {
        title: 'Server-rendered data-heavy pages with TanStack Query',
        choice: 'Render heavy pages on the server and cache them on the client with TanStack Query.',
        why: 'Faster first paint, fewer refetches.',
        tradeOff: 'Server and client data must agree to avoid hydration mismatches, which needs clear rules.',
      },
      {
        title: 'A server-driven CMS for the mobile app',
        choice: 'The server describes the mobile screens and the Flutter app renders them.',
        why: 'New content ships without an app release.',
        tradeOff: 'Layouts are limited to the components the app knows.',
      },
    ],
    results:
      'In a load test, 100 concurrent registrations produced no duplicates and no lost records. Posts and comments update in real time through Socket.IO. Every API call is traced and audited.',
    myRole:
      'I built Azure AD SSO, role-based access control and the tracing and audit middleware chain. I also built the real-time posts and comments, the multi-level reviews, the dynamic registration forms, the server-driven mobile CMS, and the move of heavy pages to server rendering.',
    figure: 'hrm-pipeline',
  },
};
