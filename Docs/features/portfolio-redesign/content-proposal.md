# Đề xuất nội dung chờ duyệt (T01 + T08)

- **Trạng thái:** DRAFT — chưa ghi vào bất kỳ file nguồn nào. Chỉ áp dụng sau khi user duyệt.
- **Căn cứ:** D1–D3 đã duyệt (spec mục 11); dữ kiện lấy từ CV (spec Phụ lục A) và dữ liệu Phase 3. Không thêm số liệu mới.
- **Ngôn ngữ:** copy trên site viết tiếng Anh (site là English).

---

## Phần A — T01: đồng bộ vision docs theo D1–D3

| # | File | Dòng | Trước | Sau |
|---|------|------|-------|-----|
| A1 | `Docs/guide/File 1 - Portfolio Discovery Document v1.md` | 23 | `Product-Focused Engineer Designing Reliable Systems at Scale` | `Fullstack Developer Designing Reliable Systems at Scale` |
| A2 | `Docs/guide/File 1 - Portfolio Discovery Document v1.md` | 167 | `Product-Focused Engineer Designing Reliable Systems at Scale` | `Fullstack Developer Designing Reliable Systems at Scale` |
| A3 | `Docs/guide/MasterPlan.md` | 7 | `…the journey of a Product-Focused Engineer who is evolving toward Software Engineering…` | `…the journey of a Fullstack Developer who is evolving toward Software Engineering…` |
| A4 | `Docs/guide/MasterPlan.md` | 35 | `Product-Focused Engineer Designing Reliable Systems at Scale` | `Fullstack Developer Designing Reliable Systems at Scale` |
| A5 | `Docs/guide/File 2 - Portfolio Requirement Specification v1 (Agentic AI).md` | 107 | `* 3+ Years Building Products` | `* 4+ Years Building Products` |
| A6 | `Docs/guide/Phase2/hero.en.md` | 4, 19 | headline + alt text có "Product-Focused Engineer" | khớp copy hero ở Phần B |
| A7 | `Docs/guide/Phase2/about.en.md` | 4 | `…Product-focused engineer. I design and build…` | khớp copy about ở Phần B |
| A8 | `Docs/guide/Phase2/contact.en.md` | 14 | alt text "Product-Focused Engineer" | `Portrait of Le Hoang Thien — Fullstack Developer` |

**Không đổi:** vế "Designing Reliable Systems at Scale" và toàn bộ Career Narrative (Frontend → Fullstack → product systems) của File 1 vì đã khớp CV. `Phase2/plan.md:43` ("tone: professional, product-focused") là mô tả giọng văn, giữ nguyên. `Phase2/metrics.md` / `metrics.json` không được code đọc; nếu bạn muốn đồng bộ chúng với bộ 4 metrics mới thì báo tôi, mặc định tôi để nguyên.

---

## Phần B — T08: copy mới cho `Docs/guide/Phase2/phase2_content.json`

### B1. Hero (D1)

| Trường | Nội dung |
|---|---|
| `role_label` (mới) | `Fullstack Developer · 4 yrs` |
| `headline` | `Fullstack Developer designing reliable systems at scale` |
| `subheadline` | `Four years building and optimizing web and mobile products — from checkout and identity flows to internal platforms — with React, Next.js, Node.js and Flutter.` |
| `ctas.primary` | `View Projects` → `/projects` |
| `ctas.secondary` | `Download Resume` → `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` |
| `microcopy` | `Resume (PDF) — experience, skills and project outcomes.` |
| `image.alt` | `Portrait of Le Hoang Thien — Fullstack Developer` |

### B2. About (không liệt kê công nghệ — File 2)

- `short_blurb`: `A fullstack developer who started on the front end and grew into owning products end to end — from UI architecture to APIs, data and reliability.`
- `extended_story` (3 đoạn):
  1. `I started in 2022 as a front-end developer, building enterprise interfaces and learning how a product behaves at scale: reusable components, configuration-driven design, and performance work that cut initial load time in half.`
  2. `Since late 2024 I have worked across the whole stack on commerce and internal platforms — ordering and payments, identity and access, real-time content and server-driven mobile screens. Each project taught me to treat reliability as a feature: tracing, caching and clear trade-offs instead of heroics.`
  3. `Today I am deepening my grounding in system design, observability and secure identity, aiming to design systems rather than only build features.`
- `engineering_journey`: giữ trường (không còn dùng ở Home mới; sẽ gỡ ở T19) — cập nhật thành 4 dòng ngắn: `Front-end foundations in enterprise software` · `Full-stack ownership of commerce and internal platforms` · `Reliability: caching, tracing, rate limiting, indexing` · `Next: system design and architecture`.

### B3. Metrics — đúng 4 số của File 2 (D3), có nguồn trong dữ liệu Phase 3

Thêm trường `display` (chuỗi hiển thị) để không phụ thuộc hàm làm tròn.

| id | label | display | value | description |
|---|---|---|---|---|
| `users_managed` | Users managed | `223K+` | 223864 | Registered users on the MyU ID identity platform. |
| `transactions_processed` | Transactions processed | `317K+` | 317084 | Transactions processed on the myU commerce platform. |
| `survey_responses` | Survey responses | `270K+` | 270524 | Responses collected across 48 events on the Events Platform. |
| `years_building` | Years building products | `4+` | 4 | Professional experience since 2022, from front end to full stack. |

Các metric cũ (184,908 active users, "4 featured projects") bị bỏ khỏi bộ này.

### B4. Timeline — tiến trình phát triển (D2), mới → cũ

Mỗi mốc có `experience` (`hunghau` | `dxc` | không có) để trang lấy công ty/vai trò từ `cv.ts`; `caseStudies` là slug nếu có.

| id | period | title | description | experience | highlights | caseStudies |
|---|---|---|---|---|---|---|
| `growing-toward-architecture` | `Now` | Growing toward system design | Deepening system design, observability, performance engineering and secure identity — the skills that turn feature work into dependable architecture. | — | — | — |
| `fullstack-ownership` | `Oct 2024 – Present` | Full-stack ownership of commerce and internal platforms | Owning features end to end across web, mobile and backend: ordering and payments in myU; identity, real-time content and server-driven UI in Ngôi Nhà Hùng Hậu. | `hunghau` | 1) Integrated MoMo, ZaloPay, VNPay and GHN logistics through APIs and webhooks. 2) Cut lock contention and query time at peak traffic with Redis caching, rate limiting and indexing. 3) Designed a server-driven UI so mobile screens change without app releases. | `myu`, `hung-hau-house` |
| `frontend-foundations` | `Feb 2022 – Oct 2024` | Front-end foundations in enterprise software | Built reusable Angular components and responsive UIs for enterprise products, learning how performance and configuration design shape what users feel. | `dxc` | 1) Cut initial load time by 50% with lazy loading, code splitting and image compression. 2) Turned product onboarding into configuration — from about a week to a few hours, with no code changes. | — |

MyU ID và Events Platform không có trong CV nên không xuất hiện ở timeline; hai case study vẫn nằm ở `/projects` như cũ.

### B5. Contact / assets

- `contact.resume` và `hero.ctas.secondary.href` → `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` (sửa lỗi 404). `assets.profile.resume` cập nhật cùng giá trị.
- `contact.email`, `linkedin`, `github` giữ nguyên. Không có số điện thoại.
- `learning` giữ nguyên.

---

## Cần bạn quyết

1. Duyệt Phần A (hoặc chỉnh từng dòng).
2. Duyệt Phần B (hoặc chỉnh câu chữ; đặc biệt B1 headline và B2).
3. (Chỉ để bạn biết, không cần quyết) Các trang đọc thông tin liên hệ/CV từ `app/lib/cv.ts`; `phase2_content.json` chỉ giữ các trường copy (hero, about, metrics, timeline, learning).
