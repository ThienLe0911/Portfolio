# Nháp nội dung — L2 `case-studies` (T1)

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14) với các trả lời sau. T4 đưa nguyên văn phần copy tiếng Anh vào `app/lib/caseStudies.ts`.
  - **X3:** stack event platform = Node.js · Express · React · MySQL · Redis · Microsoft 365 (OAuth 2.0).
  - **X4:** chống trùng bằng unique constraint kết hợp row lock khi update. Copy đã sửa theo.
  - **X5:** export Excel theo lô thuộc hệ thống support ticket, không phải HRM. Gỡ key result "Flat" khỏi HRM, HRM còn 2 key results; AC-3 nới thành "2–4 key results". S14 không dùng.
  - **X1, X2, X6, X7, X8:** duyệt theo đề xuất.
  - **Sửa khi đưa vào code (T4):** "profile the backend phase by phase" đổi thành "stage by stage" vì test AC-13 chặn từ "Phase". Nghĩa không đổi.
- **Quy ước:**
  - Copy công khai bằng tiếng Anh (BR-3); ghi chú cho user bằng tiếng Việt, đặt trong khối `> Ghi chú`.
  - Mọi con số có mã nguồn `[S#]`, tra ở bảng **Đối chiếu nguồn** cuối file (L2-BR-1).
  - Chỗ đánh dấu **[XÁC NHẬN]** là chi tiết không có nguyên văn trong CV. Tôi suy ra từ tài liệu dự án trong `Docs/` hoặc từ bản chất kỹ thuật. User xác nhận, sửa hoặc bỏ trước khi duyệt.
- **Nguồn:** CV mới (Phụ lục A của spec mẹ), `Docs/guide/Phase3/phase3_case_studies.json`, `Docs/myu & id-myu/*`, `Docs/Hung Hau House/*`, `Docs/events-myu-vn/*`.

## Cần bạn xác nhận (tổng hợp)

| # | Chỗ | Câu hỏi |
|---|-----|---------|
| X1 | Mọi case study · Period | CV chỉ có thời gian theo công ty (Oct 2024 – Present). Tôi ghi "Oct 2024 – Present" cho cả 4. Nếu từng dự án có mốc riêng thì cho tôi biết. |
| X2 | myU · Decision 1 | CV ghi "consolidated three duplicated settlement paths", không nêu tên 3 đường. Tôi viết chung là "three separate code paths could settle the same order". Đúng ý chưa? |
| X3 | Event platform · Stack | CV không ghi riêng stack của event platform. Tôi đề xuất "Node.js, React, Microsoft 365 (OAuth 2.0), Redis". Cần bạn sửa cho đúng: Koa hay Express, MySQL hay SQL Server, có Redis không. |
| X4 | Event platform · Decision 4 | CV ghi kết quả (không trùng check-in/vote, sổ cái khớp) nhưng không ghi cơ chế. Tôi viết chung là "uniqueness enforced in the database". Có đúng cơ chế không (unique constraint, lock…)? |
| X5 | HRM · Key result "Flat memory" | CV đặt ý export Excel theo lô ở mục Performance, không ghi rõ của dự án nào. Tài liệu HRM có export Excel. Có phải export này thuộc HRM không? |
| X6 | HRM · Decision 2 | Cơ chế đạt "100 đăng ký đồng thời, không trùng, không mất" không có trong CV. Tôi viết chung "transactional write with a uniqueness guarantee". Có đúng không? |
| X8 | Mọi case study · Problem | CV mô tả giải pháp, ít mô tả hiện trạng trước đó. Phần Problem tôi dựng ngược từ giải pháp, ví dụ: có job đối soát thì suy ra từng có giao dịch lệch; có device verification thì suy ra trước đó chỉ dùng mật khẩu. Bạn đọc kỹ 4 đoạn Problem và sửa chỗ nào không đúng thực tế. |
| X7 | MyU ID · Decision 2 | Lý do chọn ZNS làm kênh chính: tôi viết "most users are on Zalo" và không nói về chi phí. Có đúng không? |

---

## 1. `myu` — Payments & checkout

**Title:** myU — Payments & checkout
**Tagline:** Payment correctness for a multi-product commerce platform
**Card impact:** Rebuilt order payments around one idempotent settlement path, verified by 260+ automated tests.
**Card numbers:** 317K+ transactions processed `[S1]` · 3 → 1 settlement paths `[S2]` · 260+ sandbox & concurrency tests `[S3]`
**Categories:** Payments
**Period:** Oct 2024 – Present (X1 ✓)
**Role (đầu trang):** Full-stack Developer
**Stack:** Flutter · Node.js · Koa · Edge.js · Sequelize · MySQL · Redis · S3 (giữ v1; Edge.js theo L2-D1)
**Links:** Live · App deeplink (giữ v1)

**Summary:** I led the redesign of how myU settles order payments across MoMo, ZaloPay, VNPay, Sacombank Pay and an in-app coin wallet, so a paid order is settled exactly once, even when callbacks race each other.

**Key results**
| Value | Label |
|---|---|
| 3 → 1 | Settlement paths merged into one idempotent handler `[S2]` |
| 260+ | Automated sandbox and concurrency tests before rollout `[S3]` |
| 5 | Payment methods on the same settlement path `[S4]` |
| 317K+ | Transactions processed on the platform `[S1]` |

**Context.** myU is a multi-product commerce platform with a customer website, an admin console, a Flutter app on iOS and Android, and a shared identity service. Customers pay through four payment gateways or an in-app coin wallet. Checkout also enforces business rules: coupon whitelists, per-user limits, shop-specific coupons and self-pickup orders.

**Problem.** Three separate code paths could settle the same order (X2 ✓). Under concurrent callbacks and retries, they could disagree about an order's state. A gateway could also confirm a payment that the platform never recorded. Concurrent requests could create duplicate orders or vendor transactions. In payments, every one of these is a support ticket or a financial discrepancy.

**Decisions**
1. **One idempotent settlement handler.**
   - *Choice:* consolidate the three paths into a single handler that takes a row lock on the order and settles it with a conditional status update (only "pending" can become "paid").
   - *Why:* correctness has to live in one place. A conditional update makes a repeated callback a harmless no-op instead of a second settlement.
   - *Trade-off:* settlement for the same order is serialized. That is acceptable, because contention is per order rather than global.
2. **Reconcile with the gateways instead of trusting callbacks.**
   - *Choice:* a reconciliation job that checks gateway transactions against orders, plus a safe flow for switching payment method on an unpaid order.
   - *Why:* callbacks can arrive late, twice or not at all; the gateway's record is the one that matters.
   - *Trade-off:* one more scheduled job to operate and monitor.
3. **Roll out behind a feature flag, after automated proof.**
   - *Choice:* 260+ automated sandbox and concurrency tests, then a flagged rollout.
   - *Why:* payment bugs are expensive to discover in production.
   - *Trade-off:* old and new paths lived side by side for a while, so both had to be maintained.

**Results.** The new handler went live behind a feature flag after passing 260+ sandbox and concurrency tests `[S3]`. Duplicate orders and vendor transactions under concurrent requests were eliminated. Checkout gained the coupon rules and self-pickup flow across web, mobile and admin.

**My role.** I led the payment-flow redesign: settlement handler, reconciliation job and payment-method switching. I built the coupon rules and the self-pickup flow, and removed the duplicate-order race. I also ship the Flutter app to the stores regularly.

**Figure (FIG. 1):** *Before → after settlement.* Bên trái: 3 đường (tên chung "path A/B/C") cùng chạm bảng Orders. Bên phải: callbacks và job đối soát → 1 settlement handler (row lock + conditional update) → Orders. `aria-label`: "Before: three code paths settle the same order. After: callbacks and a reconciliation job feed one idempotent settlement handler that locks the order row and updates its status only from pending to paid."

---

## 2. `event-platform` — Campus event platform (mới)

**Title:** Campus event platform
**Tagline:** Real-time event games that stay correct under load
**Card impact:** 3,000 concurrent users, 0 errors across 20,100 writes, with no duplicate check-ins or votes.
**Card numbers:** 0 errors / 20,100 writes `[S5]` · p95 1.3 s → 0.23 s `[S6]` · ~6,500 polls → 8 queries `[S7]`
**Categories:** Real-time & performance
**Period:** Oct 2024 – Present (X1 ✓)
**Role (đầu trang):** Full-stack Developer
**Stack:** Node.js · Express · React · MySQL · Redis · Microsoft 365 (OAuth 2.0) (X3)
**Links:** không có

**Summary:** One shared backend and several React frontends run campus event games (QR check-in, voting, quizzes and photo contests) for thousands of people at once. I made it correct and fast under that load.

**Key results**
| Value | Label |
|---|---|
| 0 errors | Across 20,100 writes with 3,000 concurrent users `[S5]` |
| 1.3 s → 0.23 s | Check-in p95 at 3,000 requests/min `[S6]` |
| ~6,500 → 8 | Leaderboard polls in 65 s served by 8 DB queries (p95 3 ms) `[S7]` |
| 3× | Write throughput after fixing the real bottleneck `[S8]` |

**Context.** Campus events at HungHau run games for students and staff: QR check-in, voting, quizzes, photo contests and a lucky draw. People sign in with Microsoft 365. One backend serves every campaign; each event gets its own React frontend.

**Problem.** Event traffic arrives all at once: everyone checks in when the doors open and votes when the poll opens. The system must not drop a write and must not count a check-in or vote twice. Every leaderboard screen polls for updates, and each poll used to hit the database. At peak, check-in latency grew past a second.

**Decisions**
1. **Measure before optimizing.**
   - *Choice:* profile the backend phase by phase (p50, p95, p99) under realistic load.
   - *Why:* the bottleneck turned out to be the database connection pool, not compute. Raising the pool from 5 to 20 cut check-in p95 from 1.3 s to 0.23 s and tripled write throughput `[S6][S8]`.
   - *Trade-off:* more connections per instance, which has to stay within the database's connection budget.
2. **Serve the leaderboard from a single-flight cache.**
   - *Choice:* a 30-second cache where concurrent requests share one in-flight refresh.
   - *Why:* about 6,500 polls in 65 seconds produced only 8 database queries, with p95 at 3 ms `[S7]`.
   - *Trade-off:* the leaderboard can be up to 30 seconds behind. That is fine for a screen on a wall, but not for scoring.
3. **Evict idle connections.**
   - *Choice:* idle eviction in the connection pool.
   - *Why:* requests timed out after 13–15 s following quiet periods. I traced the cause to stale pooled connections and reproduced it through a TCP proxy before fixing it `[S9]`.
   - *Trade-off:* a fresh connection costs a little after idle time.
4. **Make duplicates impossible, then prove it.**
   - *Choice:* unique constraints in the database combined with row locks on updates (X4), plus a ledger reconciled after every load-test run.
   - *Why:* "no duplicate votes" has to hold under concurrency, not only in normal use.
   - *Trade-off:* duplicate attempts become errors that the frontend must handle gracefully.

**Results.** In a 3,000-user load test the platform completed 20,100 writes with 0 errors and no duplicate check-ins or votes, and the reconciliation ledger matched after every run `[S5]`. The lucky-draw service picks winners with exact weighted probability.

**My role.** I built the backend and the React frontends, ran the load tests and profiling, and made the pool, cache and idle-eviction fixes. I also maintain the lucky-draw service.

**Figure (FIG. 2):** *Single-flight leaderboard cache.* Nhiều màn hình poll → cache 30 s (single-flight) → 1 query DB mỗi lần làm mới; nhãn "~6,500 polls / 65 s → 8 queries". `aria-label`: "Many leaderboard screens poll the API. A 30-second single-flight cache answers them, and only one request at a time refreshes from the database: about 6,500 polls in 65 seconds produced 8 database queries."

---

## 3. `myu-id` — MyU ID: Identity

**Title:** MyU ID — Identity
**Tagline:** One sign-in for the myU ecosystem, with verified devices
**Card impact:** 223K+ users and 10K+ devices on one identity layer, with OTP that falls back from Zalo to SMS.
**Card numbers:** 223K+ users `[S10]` · 10K+ registered devices `[S11]` · 309K+ OTPs sent `[S12]`
**Categories:** Identity
**Period:** Oct 2024 – Present (X1 ✓)
**Role (đầu trang):** Full-stack Developer
**Stack:** Node.js · Koa · Sequelize · MySQL · Redis · Elasticsearch · Zalo ZNS · Grafana
**Links:** không có

**Summary:** MyU ID is the shared sign-in service for every myU product, and the source of truth for identity across them. I extended it with device verification and OTP delivery that falls back automatically when a channel fails.

> Ghi chú: giữ cụm "source of truth" ở MyU ID theo quyết định của bạn ở v1 (miễn trừ AC-13 đã ghi).

**Key results**
| Value | Label |
|---|---|
| 223K+ | Users on one identity layer `[S10]` |
| 10K+ | Registered devices under verification `[S11]` |
| 309K+ | OTPs sent `[S12]` |

**Context.** Every myU product (web, admin and the Flutter app) signs users in through MyU ID. It runs OAuth 2.0 flows, social login and token refresh, and it keeps a structured log of every step of the auth flows.

**Problem.** Accounts were protected by a password alone, on any device. OTP delivery depended on a single channel, so when that channel failed, users simply could not finish signing in. The team also had little visibility into which step of a login flow was failing.

**Decisions**
1. **Verify new devices.**
   - *Choice:* a sign-in from an unknown device must pass an OTP before tokens are issued. Users can see and revoke their devices.
   - *Why:* a stolen password is no longer enough on its own.
   - *Trade-off:* one extra step on a new device.
2. **Zalo first, SMS as fallback.**
   - *Choice:* send OTP through Zalo ZNS and fall back to SMS automatically when delivery fails.
   - *Why:* most users are on Zalo (X7 ✓), and a failed message should never end a sign-in.
   - *Trade-off:* two providers to integrate and monitor, each with its own delivery states.
3. **Watch the flow, not only the server.**
   - *Choice:* monitor login flows in Grafana, using the step-level logs the service already writes.
   - *Why:* "login is broken" becomes "OTP delivery is failing at step 3".
   - *Trade-off:* more logging volume and dashboards to maintain.

**Results.** 223K+ users and 10K+ registered devices are on one identity layer `[S10][S11]`, and 309K+ OTPs have been sent `[S12]`. A failed Zalo message now falls back to SMS instead of ending the sign-in.

**My role.** I extended an existing service; I did not build MyU ID from scratch. My parts were device verification, OTP over Zalo ZNS with automatic SMS fallback, and Grafana monitoring of the login flows.

> Ghi chú: v1 viết "Built a centralized SSO platform". CV mới chỉ ghi "Extended the identity service", nên tôi sửa theo L2-BR-3.

**Figure (FIG. 3):** *Sign-in on a new device.* Login → thiết bị mới? → OTP qua ZNS → thất bại → SMS → xác minh → cấp token. `aria-label`: "Sign-in flow: if the device is new, an OTP is sent through Zalo ZNS; if delivery fails it falls back to SMS; after the OTP is verified, tokens are issued and the device is registered."

---

## 4. `hung-hau-house` — Ngôi Nhà Hùng Hậu: Internal HRM

**Title:** Ngôi Nhà Hùng Hậu — Internal HRM (L2-D4)
**Tagline:** Internal HRM & content platform for web and mobile
**Card impact:** An HRM platform with Azure AD sign-in, audited APIs and real-time posts; 100 concurrent registrations without a duplicate.
**Card numbers:** 100 concurrent registrations `[S13]` · 0 duplicates or lost records `[S13]`
**Categories:** Internal tools · Real-time & performance
**Period:** Oct 2024 – Present (X1 ✓)
**Role (đầu trang):** Full-stack Developer
**Stack:** Next.js 16 · React 19 · TypeScript · SQL Server · Sequelize · TanStack Query · Socket.IO · AWS S3 · Azure AD (D3; bỏ MySQL)
**Links:** Live · Deeplink · Android deeplink (giữ v1, L2-D5)

**Summary:** An internal platform where HungHau staff sign in with their Microsoft account to read and discuss company news, run performance reviews and register for events, on the web and in a mobile app whose screens are configured from the server.

**Key results**
| Value | Label |
|---|---|
| 100 | Concurrent registrations in a load test `[S13]` |
| 0 | Duplicate or lost records in that test `[S13]` |

> Ghi chú: X5 = export Excel thuộc support ticket, nên HRM chỉ còn 2 key results (AC-3 đã nới thành 2–4).

**Context.** The platform covers users and organization, news posts with comments and reactions, multi-level performance reviews, dynamic registration forms and a server-driven CMS for the mobile app. It runs on Next.js with SQL Server, and every employee signs in with Azure AD.

**Problem.** HR and internal communications need an audit trail: who did what, through which request. Performance reviews and registrations must never lose or duplicate a record. Pages are data-heavy, and the mobile app needed new content without a store release for every change.

**Decisions**
1. **One middleware chain for every API request.**
   - *Choice:* request tracing → Azure AD token verification → API audit log, run in that order before any controller.
   - *Why:* tracing, auth and auditing are guaranteed rather than remembered endpoint by endpoint.
   - *Trade-off:* a small cost on every request, and the order of the chain becomes part of the contract.
2. **Registrations that cannot duplicate.**
   - *Choice:* a transactional write with a uniqueness guarantee (X6 ✓), load-tested with 100 concurrent registrations `[S13]`.
   - *Why:* when registration opens, many staff submit at the same second.
   - *Trade-off:* a rejected duplicate has to show a clear message instead of a generic error.
3. **Server-rendered data-heavy pages with TanStack Query.**
   - *Choice:* render heavy pages on the server and cache them on the client with TanStack Query.
   - *Why:* faster first paint, fewer refetches.
   - *Trade-off:* server and client data must agree to avoid hydration mismatches, which needs clear rules.
4. **A server-driven CMS for the mobile app.**
   - *Choice:* the server describes the mobile screens and the Flutter app renders them.
   - *Why:* new content ships without an app release.
   - *Trade-off:* layouts are limited to the components the app knows.

**Results.** In a load test, 100 concurrent registrations produced no duplicates and no lost records `[S13]`. Posts and comments update in real time through Socket.IO. Every API call is traced and audited.

**My role.** I built Azure AD SSO, role-based access control and the tracing and audit middleware chain. I also built the real-time posts and comments, the multi-level reviews, the dynamic registration forms, the server-driven mobile CMS, and the move of heavy pages to server rendering.

**Figure (FIG. 4):** *API request pipeline.* Request → relation id (trace) → Azure AD auth → API logger (audit) → controller → service → SQL Server; nhánh audit log. `aria-label`: "Every API request passes through tracing, Azure AD authentication and audit logging before reaching the controller, service and SQL Server; the audit log records each call."

---

## 5. More work (`/projects#more-work`)

**Heading:** More work
**Intro:** Earlier and smaller projects without a full case study.

- **Events Platform** — Dynamic forms and surveys for large events, with QR check-in and reporting. 48 events, 270K+ survey responses `[S15]`. *Node.js · Express · Gatsby · React* (giữ stack v1)

> Ghi chú: Events Platform cũ (form/khảo sát) và event platform mới (game sự kiện) là hai sản phẩm khác nhau. Nếu thật ra là một, cho tôi biết để gộp.

---

## Đối chiếu nguồn

| Mã | Số / dữ kiện | Nguồn |
|---|---|---|
| S1 | 317K+ transactions | Phase 3 JSON, `myu.totalTransactions` = 317,084 |
| S2 | 3 → 1 settlement paths | CV: "consolidated three duplicated settlement paths into one idempotent handler with row locking and conditional status updates" |
| S3 | 260+ tests | CV: "rolled out behind a feature flag after 260+ automated sandbox and concurrency tests" |
| S4 | 5 payment methods | CV: MoMo, ZaloPay, VNPay, Sacombank Pay, in-app coin wallet (đếm được 5) |
| S5 | 3,000 users, 20,100 writes, 0 errors; không trùng; sổ cái khớp | CV: "Load-tested at 3,000 users: zero errors across 20,100 writes, no duplicate check-ins or votes, reconciled ledger after every run" |
| S6 | p95 1.3 s → 0.23 s ở 3,000 req/min; pool 5 → 20 | CV, mục Performance |
| S7 | ~6,500 polls / 65 s → 8 queries, p95 3 ms; cache single-flight 30 s | CV, mục Event platform |
| S8 | 3× write throughput | CV, mục Performance |
| S9 | Timeout 13–15 s, TCP proxy, idle eviction | CV, mục Performance |
| S10 | 223K+ users | Phase 3 JSON, `myu-id.totalUsers` = 223,864 |
| S11 | 10K+ devices | Phase 3 JSON, `myu-id.registeredDevices` = 10,454 |
| S12 | 309K+ OTPs | Phase 3 JSON, `myu-id.otpSent` = 309,239 |
| S13 | 100 đăng ký đồng thời, không trùng, không mất | CV, mục Internal HRM platform |
| S14 | (không dùng: export Excel thuộc hệ thống support ticket, X5) | — |
| S15 | 48 events, 270K+ responses | Phase 3 JSON, `events.eventsOrganized` = 48, `surveyResponses` = 270,524 |

Các dữ kiện không phải số (tên cổng thanh toán, Zalo ZNS, Azure AD, Microsoft 365, Grafana, middleware chain, server-driven CMS) đều lấy từ CV. Riêng chuỗi middleware lấy thêm từ `Docs/Hung Hau House/tonghopduanNgoinhaHunghau.md` §1.3; OAuth 2.0, social login và log từng bước của MyU ID lấy từ `Docs/myu & id-myu/tonghopDuanMyuIdMyu.md` §2–3.
