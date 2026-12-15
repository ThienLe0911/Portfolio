# Nháp nội dung — L4 `experience-and-how-i-work`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15) theo đề xuất. Y1: export Excel thuộc hệ thống support ticket (đúng như nháp). Y2: không thêm gì ngoài CV. Y3: h1 như đề xuất.
- **Quy ước:**
  - Copy công khai bằng tiếng Anh (BR-3). Ghi chú cho user bằng tiếng Việt, đặt trong khối `> Ghi chú`.
  - Mọi con số và dữ kiện có mã nguồn `[C#]`, tra ở bảng **Đối chiếu nguồn** cuối file (L4-BR-1).
  - Số trùng với case study L2 được chép giống hệt.
  - Chỗ đánh dấu **[XÁC NHẬN]** là chi tiết không có nguyên văn trong CV.
- **Nguồn:** Phụ lục A của spec mẹ (CV mới 2026-12, bản tóm tắt tiếng Việt) và copy case study L2 đã duyệt (`app/lib/caseStudies.ts`).

## Cần bạn xác nhận (tổng hợp)

| # | Chỗ | Câu hỏi |
|---|-----|---------|
| Y1 | Performance · Excel export | CV đặt ý "stream export Excel theo lô" ở mục Performance của HungHau. Ở L2 (X5) bạn cho biết export này thuộc **hệ thống support ticket**. Tôi viết "Streamed large Excel exports for a support ticket system…". Đúng chưa? |
| Y2 | How I work · Spec before code | CV ghi "spec viết sẵn, ADR và impact analysis trước khi code, rồi review và QA độc lập". Tôi không thêm gì ngoài các ý đó. Bạn có muốn nêu thêm công cụ (ví dụ quy trình SPDD) không? |
| Y3 | Đầu trang · h1 | Đề xuất: "From front-end foundations to owning payment, identity and event systems". Giữ mạch "front-end → full-stack" của v1, gắn với 3 mảng sở hữu. |

---

## 1. Đầu trang

- **Eyebrow:** Experience
- **h1:** From front-end foundations to owning payment, identity and event systems *(Y3)*
- **Tóm tắt:** Four-plus years across enterprise front ends and full-stack product work: payment, identity and event systems for a multi-product commerce platform, and an internal HRM platform. `[C1]`
- **Mục lục:** Experience · How I work · Skills · Education

## 2. Experience

### HungHau Holdings — Full-stack Developer · Oct 2024 – Present `[C2]`

**Scope:** Three product lines: the myU e-commerce platform (customer web, admin, Flutter app and identity service), an event and minigame platform (one shared backend for many campaigns), and Ngôi Nhà Hùng Hậu, an internal HRM and content platform for web and mobile. `[C2]`

**Stack:** Node.js (Koa, Express) · Next.js 16 · React 19 · TypeScript · Flutter · MySQL · SQL Server · Redis · Elasticsearch · Socket.IO · AWS S3 `[C2]` *(L4-D6: không có Edge.js, đúng theo CV)*

| # | Tiêu đề mảng | Nội dung | Link |
|---|---|---|---|
| 1 | **Payment correctness** | Led the redesign of order payments across MoMo, ZaloPay, VNPay, Sacombank Pay and the in-app coin wallet. Consolidated three duplicated settlement paths into one idempotent handler with row locks and conditional status updates, and added gateway reconciliation jobs and safe payment-method switching. Rolled out behind a feature flag after 260+ automated sandbox and concurrency tests. `[C3]` | FIG. 01 · myU |
| 2 | **Checkout & order rules** | Built coupon rules (whitelists, per-user limits, shop-level coupons, blocking reuse across orders) and self-pickup flows across web, mobile and admin, and eliminated duplicate orders and vendor transactions under concurrent requests. `[C4]` | FIG. 01 · myU |
| 3 | **Identity & authentication** | Extended the identity service with device verification and OTP over Zalo ZNS, with automatic SMS fallback when delivery fails, and monitored login flows in Grafana. `[C5]` | FIG. 03 · MyU ID |
| 4 | **Event platform** | Built the backend and React frontends for campus event games (QR check-in, voting, quizzes, photo contests) with Microsoft 365 sign-in. A load test with 3,000 users had 0 errors across 20,100 writes, no duplicate check-ins or votes, and a reconciliation ledger that matched after every run. The leaderboard is served from a 30-second single-flight cache: ~6,500 polls in 65 seconds produced 8 database queries (p95 3 ms). Also maintain a lucky-draw service with exact weighted-probability selection. `[C6]` | FIG. 02 · Campus event platform |
| 5 | **Internal HRM platform** | Built on Next.js and SQL Server, with Azure AD single sign-on, role-based access and a middleware chain for request tracing and API audit logs. Real-time posts and comments (Socket.IO), multi-level performance reviews, dynamic registration forms and a server-driven mobile CMS. A load test of 100 concurrent registrations produced no duplicates and no lost records. `[C7]` | FIG. 04 · Ngôi Nhà Hùng Hậu |
| 6 | **Performance** | Profiled the event backend stage by stage (p50/p95/p99) and found the database connection pool, not compute, was the limit: raising it from 5 to 20 cut check-in p95 from 1.3 s to 0.23 s at 3,000 requests per minute and tripled write throughput. Traced 13–15 s timeouts after idle periods to stale pooled connections, reproduced them through a TCP proxy and fixed them with idle eviction. Streamed large Excel exports for a support ticket system in batches with backpressure, keeping memory flat at any size *(Y1)*. Moved data-heavy HRM pages to server rendering with TanStack Query caching. `[C8]` | FIG. 02 · Campus event platform |
| 7 | **Mobile delivery** | Ship regular releases of the myU Flutter app on iOS and Android, including the Android 16 / 16 KB page-size migration, deep links and in-app payments. `[C9]` | — |
| 8 | **Engineering practice** | Set up GitLab CI/CD with PM2 deployments. Work spec-first with AI coding agents: written specs, ADRs and impact analysis before code, then independent review and QA. `[C10]` | How I work (cùng trang) |

> Ghi chú: "profile … phase by phase" trong CV đổi thành "stage by stage", vì test AC-13 chặn từ "Phase". L2 cũng đã làm vậy.

### DXC Technology Vietnam — Front-end Developer · Feb 2022 – Oct 2024 `[C11]`

**Scope:** Project Modernize UI/UX: an enterprise product rebuilt in Angular. `[C11]`

**Stack:** Angular · TypeScript · HTML · SCSS · Jira · Marvel · TortoiseGit · Postman `[C11]`

| # | Tiêu đề mảng | Nội dung |
|---|---|---|
| 1 | **Configuration-driven onboarding** | Moved product onboarding to a configuration-driven design, where a product is defined by its code, type and workflow. Onboarding went from about a week to a few hours, with no code changes. `[C12]` |
| 2 | **Performance** | Cut initial load time by 50% with lazy loading, code splitting and image compression. `[C13]` |
| 3 | **Reusable UI** | Reusable Angular components, custom directives and pipes, CRUD for multiple transaction types, responsive layouts for tablet devices, and API error handling. `[C14]` |

## 3. How I work — `#how-i-work`

- **Eyebrow:** Process
- **h2:** How I work
- **Câu dẫn:** How I work on a remote team, and where to see it in my work.

| # | Tiêu đề | What I do | Evidence |
|---|---|---|---|
| 1 | **Spec before code** | I start from a written spec, an ADR for each real decision and an impact analysis of what the change touches. Independent review and QA come before anything ships. `[C10]` | Every case study lists its decisions with the choice, the reason and the trade-off → FIG. 01 · myU |
| 2 | **AI agents, with review** | I work with AI coding agents (Claude Code) inside that spec-driven loop. The agent speeds up implementation; the spec, the review and the tests decide what ships. `[C10]` | Engineering practice at HungHau Holdings → mục Experience |
| 3 | **Safe rollouts** *(mới)* | Risky changes ship behind a feature flag, after automated tests that exercise the failure cases, through GitLab CI/CD. `[C3][C10]` | Payment redesign rolled out after 260+ sandbox and concurrency tests → FIG. 01 · myU |
| 4 | **Measured, not guessed** | Load tests and p50/p95/p99 profiling before a decision; Grafana dashboards after it ships. `[C5][C8]` | Connection pool 5 → 20 cut check-in p95 from 1.3 s to 0.23 s → FIG. 02 · Campus event platform |
| 5 | **Async by default** | Decisions and trade-offs are written down, so a teammate in another timezone can pick them up without a meeting. *(L3-D4, user xác nhận)* | The Decisions section of each case study is written for exactly that reader → FIG. 02 · Campus event platform |

> Ghi chú: trên Home (L3), 4 ý ngắn giữ nguyên copy đã duyệt và thêm link "How I work →" tới `/timeline#how-i-work`. "Safe rollouts" chỉ có ở trang đầy đủ.

## 4. Skills — `#skills` `[C15]`

| Nhóm | Mục |
|---|---|
| Languages | JavaScript (ES6+) · TypeScript · Dart · SQL · HTML5 · CSS3/SCSS |
| Backend | Node.js (Koa, Express, Next.js API routes) · Sequelize · REST APIs · Socket.IO · Cron & background jobs |
| Frontend | React 18/19 · Next.js (SSR) · TanStack Query · Angular · Vite · Tailwind CSS · shadcn/ui · Material UI |
| Mobile | Flutter · Store releases on iOS and Android |
| Data | MySQL · SQL Server · Redis · Elasticsearch |
| Integrations | MoMo · ZaloPay · VNPay · Sacombank Pay · GHN · Zalo ZNS · Azure AD / Microsoft 365 (OAuth 2.0) |
| DevOps & QA | Docker · GitLab CI · PM2 · Grafana · Jest · Playwright |

## 5. Education & certifications — `#education` `[C16]`

- **Master of Computer Science** · In progress *(L4-D3: chưa có tên trường)*
- **Bachelor of Software Engineering** · University of Information Technology, VNU-HCM · 2018 – 2023
- **AWS Certified Cloud Practitioner** *(L4-D4: chưa có năm và link xác thực)*

## 6. CTA cuối trang

- **h2:** Want to see how I'd fit your team?
- **Nút chính:** Get in touch → `/contact`

## 7. Metadata

- **title:** Experience
- **description:** Full-stack developer at HungHau Holdings (payments, identity, event systems, internal HRM) and front-end developer at DXC Technology. Skills, education and how I work remotely.

---

## Đối chiếu nguồn

| Mã | Dữ kiện | Nguồn (Phụ lục A spec mẹ) | Khớp L2 |
|---|---|---|---|
| C1 | 4+ năm; payment, identity, event systems; HRM | Summary | — |
| C2 | HungHau, Full-stack Developer, Oct 2024 – Present; 3 dòng sản phẩm; stack | HungHau Holdings, đoạn mở đầu | — |
| C3 | 4 cổng + ví coin; 3 → 1 handler idempotent, row lock, conditional update; job đối soát; đổi phương thức an toàn; feature flag; 260+ tests | Payment correctness | myu S2, S3, S4 |
| C4 | Coupon rules, self-pickup, chống trùng đơn và giao dịch vendor | Checkout & order rules | myu |
| C5 | Device verification, OTP ZNS, fallback SMS, Grafana | Identity & authentication | myu-id |
| C6 | QR check-in, bình chọn, quiz, thi ảnh, M365; 3,000 user, 0 lỗi / 20,100 ghi, không trùng, sổ cái khớp; cache single-flight 30 s, ~6,500 poll / 65 s → 8 query, p95 3 ms; quay số có trọng số | Event platform | event-platform S5, S7 |
| C7 | Next.js + SQL Server, Azure AD SSO, phân quyền, middleware trace/audit; Socket.IO, đánh giá nhiều cấp, form động, CMS server-driven; 100 đăng ký đồng thời, không trùng, không mất | Internal HRM platform | hung-hau-house S13 |
| C8 | Profile p50/p95/p99; pool 5 → 20; p95 1,3 s → 0,23 s ở 3.000 req/phút; ghi gấp 3; timeout 13–15 s, TCP proxy, idle eviction; export Excel theo lô, bộ nhớ phẳng; HRM sang SSR + TanStack Query | Performance | event-platform S6, S8 |
| C9 | Phát hành Flutter đều đặn, Android 16 / 16 KB, deep link, thanh toán trong app | Mobile delivery | — |
| C10 | GitLab CI/CD, PM2; spec-driven với AI agent: spec, ADR, impact analysis, review và QA độc lập | Engineering practice; Summary | — |
| C11 | DXC, Front-end Developer, Feb 2022 – Oct 2024; Modernize UI/UX; stack | DXC Technology Vietnam | — |
| C12 | Onboarding theo cấu hình: ~1 tuần → vài giờ, không đổi code | DXC, ý 1 | — |
| C13 | Giảm 50% thời gian tải ban đầu | DXC, ý 2 | — |
| C14 | Component tái sử dụng, directive, pipe; CRUD; layout tablet; xử lý lỗi API | DXC, ý 3 | — |
| C15 | 7 nhóm kỹ năng | Technical skills | — |
| C16 | Master of CS (in progress); Bachelor SE, UIT VNU-HCM, 2018–2023; AWS CCP | Education & certifications | — |
