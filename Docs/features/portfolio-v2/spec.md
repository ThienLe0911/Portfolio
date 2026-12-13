# Spec mẹ: Portfolio v2 — Remote Full-stack

- **Trạng thái:** spec mẹ + danh sách lát ĐÃ CHỐT (2026-12-13). Đang viết chi tiết từng lát, mỗi lát duyệt riêng. Chưa sửa code.
- **Feature:** `portfolio-v2` (feature lớn → chia lát theo SPDD).
- **Kế thừa:** `Docs/features/portfolio-redesign/` (v1, đã merge 2026-10-18). Hạ tầng giữ lại: Next.js 14 App Router, Tailwind, token theme light/dark, data layer `app/lib/*`, bộ Playwright `e2e/`.
- **Nguồn tham chiếu:** CV mới `Le Hoang Thien CV.pdf` (2026-12, xem Phụ lục A) · vision `Docs/guide/File 1`, `File 2`, `MasterPlan.md` · thiết kế cũ `Docs/guide/Phase5/*` (sẽ bị thay phần visual direction nếu D1 được duyệt) · canvas so sánh 3 hướng giao diện: https://claude.ai/artifact/QJF112WyzdP3rmArsKhm5V

## Goal

Đưa portfolio lên phiên bản phục vụ **ứng tuyển Full-stack Developer remote**: nội dung bám CV mới (số liệu đo được, chiều sâu kỹ thuật, cách làm việc spec-first), tín hiệu "làm remote được" rõ ràng, và một giao diện mới đẹp, chuyên nghiệp, sáng tạo hơn v1.

## Business Context

- Người xem chính đổi từ recruiter trong nước sang **hiring manager / tech lead của công ty remote** (thường đọc tiếng Anh, so nhiều ứng viên, cần bằng chứng làm việc độc lập, giao tiếp bất đồng bộ, lệch múi giờ).
- CV mới mạnh hơn v1 rõ rệt nhưng site chưa phản ánh:
  - Có số liệu kỹ thuật thật: 0 lỗi / 20.100 lượt ghi khi 3.000 user; p95 1,3 s → 0,23 s; 6.500 lượt poll chỉ sinh 8 query; 260+ kiểm thử sandbox/concurrency.
  - Có thêm dự án **event & minigame platform** và vai trò sở hữu **payment, identity, event systems**.
  - Có **cách làm việc**: spec-first với AI coding agent, ADR, impact analysis, review độc lập. Đây là điểm khác biệt khi ứng tuyển remote.
  - Thêm Master of Computer Science (đang học) và chứng chỉ AWS Certified Cloud Practitioner. Kỹ năng được nhóm lại (Mobile, Data, Integrations, DevOps & QA).
- Giao diện v1 (calm-premium theo Phase 5) đúng nhưng an toàn; user muốn **ưu tiên sáng tạo hơn** để nổi bật giữa nhiều portfolio.

## Luồng tổng (người xem remote)

1. **Đánh giá nhanh (≤ 30 s):** vào Home → hiểu vai trò, mức kinh nghiệm, múi giờ / sẵn sàng remote, 3–4 bằng chứng định lượng.
2. **Đào sâu:** mở 1–2 case study → đọc vấn đề, quyết định kỹ thuật, đánh đổi, kết quả đo được.
3. **Kiểm tra độ phù hợp:** xem kinh nghiệm, kỹ năng, học vấn/chứng chỉ, **cách làm việc** (spec, review, async).
4. **Liên hệ:** tải CV / gửi email / LinkedIn / GitHub, thấy rõ múi giờ và hình thức hợp tác mong muốn.

## Quy tắc nghiệp vụ dùng chung (các lát dẫn chiếu, không chép lại)

- **BR-1** CV mới (Phụ lục A) là nguồn sự thật cho dữ kiện nghề nghiệp. Không bịa số; số liệu chỉ lấy từ CV hoặc dữ liệu Phase 3 đã có nguồn.
- **BR-2** Không hiển thị số điện thoại trên giao diện web (giữ BR-3 của v1).
- **BR-3** Toàn bộ copy công khai bằng tiếng Anh; không lộ chữ nội bộ (Phase, draft, handoff…).
- **BR-4** Mỗi trang có đúng một CTA chính.
- **BR-5** Không thêm thư viện mới nếu chưa có ADR được user duyệt (giữ ràng buộc D4 của v1). `framer-motion` đã có sẵn trong `package.json`, được phép dùng lại.
- **BR-6** Accessibility AA ở mọi theme; `prefers-reduced-motion` tắt hoặc giảm mọi chuyển động; nội dung đọc được khi tắt JS. Hiệu ứng sáng tạo không được đổi lại bằng việc mất khả năng đọc.
- **BR-7** Bộ Playwright `e2e/` luôn xanh khi giao mỗi lát. Mỗi lát cập nhật hoặc bổ sung test theo vòng tự kiểm chứng của SPDD (đỏ → code → xanh).
- **BR-8** Thông tin remote (múi giờ, hình thức làm việc, giờ chồng lấp) chỉ hiển thị những gì user xác nhận (D2).

## Danh sách lát và thứ tự giao

| # | Lát | Mục tiêu một dòng | Phụ thuộc |
|---|-----|-------------------|-----------|
| L1 | `visual-shell` | Bản sắc thị giác mới (token, font, motion, theme) và khung site (nav, footer, 404, metadata/Open Graph để chia sẻ link khi ứng tuyển) áp lên mọi trang | D1 |
| L2 | `case-studies` | Viết lại / bổ sung case study theo CV mới: payments, event platform & hiệu năng, identity, HRM; thống nhất cấu trúc vấn đề → quyết định → kết quả | L1, D3, D4 |
| L3 | `first-impression` | Home mới cho hiring manager remote: định vị, bằng chứng định lượng, tín hiệu remote, tác phẩm nổi bật | L1, L2 (dùng danh sách case study), D2 |
| L4 | `experience-and-how-i-work` | Kinh nghiệm + kỹ năng nhóm mới + học vấn/chứng chỉ + mục **How I work** (spec-first, AI agent, review, giao tiếp async) | L1 |
| L5 | `hire-me` | Trang liên hệ cho remote: múi giờ, hình thức hợp tác, kênh liên hệ, CV PDF mới | L1, D2, D5 |

Thứ tự đề xuất: **L1 → L2 → L3**; L4 và L5 chạy song song với L2/L3 sau khi L1 xong (khác route, không chung file → đủ điều kiện giao `dev` song song khi tasks được duyệt). Mỗi lát giao, test và rollback độc lập (mỗi lát một nhánh, merge riêng).

Mỗi lát sẽ có `Docs/features/portfolio-v2/<lát>/{spec,tasks,validation}.md` đầy đủ Spec Template và AC đánh số riêng. Theo SPDD tôi viết chi tiết **từng lát một**, mỗi lát bạn duyệt riêng.

## Quyết định cần user chốt trước khi viết lát

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **D1** | Hướng giao diện (xem canvas): A · Engineering Blueprint, B · Ops Console, C · Bold Editorial | Chờ user chọn. Hướng được chọn sẽ thay "Visual Direction" của Phase 5 và File 2; tôi trình diff riêng các tài liệu đó. |
| **D2** | Tín hiệu remote: múi giờ, hình thức (full-time / contract), giờ chồng lấp với khu vực nào | Hiển thị "Ho Chi Minh City · GMT+7 · open to remote full-time". Giờ chồng lấp và khu vực chỉ ghi khi user xác nhận. |
| **D3** | CV mới ghi Ngôi Nhà Hùng Hậu dùng **SQL Server** ("Built a Next.js and SQL Server platform"); 2026-10-16 user đã chốt **MySQL** | Theo CV mới (SQL Server) vì BR-1; user xác nhận. |
| **D4** | Bộ case study: CV mới không nhắc Face Verification (concept) và Events Platform cũ (form/khảo sát, 270K responses); có thêm event & minigame platform | 4 case study theo CV: Payments (myU), Event platform & hiệu năng (mới), Identity (thay MyU ID), HRM. Events Platform cũ giữ dạng mục "More work" gọn; gỡ Face Verification. |
| **D5** | CV PDF mới vẫn có số điện thoại; file tải về sẽ thay `public/resume/` | Dùng CV mới nguyên bản như v1 (D5 cũ). |
| **D7** | Ảnh của user: v1 dùng avatar minh hoạ dạng cartoon (`Docs/assets/profile/avatar.png`) | Thay bằng **ảnh chân dung thật**, đặt nhỏ: byline cạnh tên ở hero (bảng A đã có ô ảnh mẫu), trang Contact, ảnh Open Graph. Không làm ảnh lớn chiếm hero (hero dành cho bằng chứng kỹ thuật). Không có ảnh thật đạt chuẩn → bỏ hẳn ảnh, không dùng avatar cartoon. User cung cấp file ảnh. |
| **D6** | Framework test cho vòng tự kiểm chứng: SPDD yêu cầu ghi trong AGENTS.md; dự án chưa có AGENTS.md | Ghi vào AGENTS.md: Playwright `e2e/` + `tsc --noEmit` + `next build` (đều đã có). Tôi chỉ tạo AGENTS.md khi user đồng ý. |

**Kết quả duyệt (2026-12-13):**
- **D1:** hướng **A · Engineering Blueprint**. Phase 5 (visual direction, design system) và mục Visual Direction của File 2 sẽ được cập nhật theo diff trình trong lát L1.
- **D2:** "Ho Chi Minh City · GMT+7 · open to remote full-time"; không ghi giờ chồng lấp.
- **D3:** Ngôi Nhà Hùng Hậu dùng **SQL Server** (theo CV mới), thay quyết định MySQL ngày 2026-10-16.
- **D4:** 4 case study theo CV (Payments, Event platform & hiệu năng, Identity, HRM); Events Platform cũ thành mục "More work"; gỡ Face Verification.
- **D5:** CV PDF mới nguyên bản thay `public/resume/`.
- **D6:** đã tạo `AGENTS.md` ghi framework test.
- **D7:** ảnh chân dung thật, đặt nhỏ (byline hero, Contact, Open Graph); bỏ avatar cartoon; chưa có ảnh thì không dùng ảnh. Chờ user gửi file ảnh.

## Ngoài phạm vi (cả feature)

Blog, CMS, đa ngôn ngữ, form liên hệ có backend, analytics, triển khai hosting/domain (có thể là feature riêng), viết bài kỹ thuật dài ngoài case study.

---

## Phụ lục A — Dữ kiện từ CV mới (không có số điện thoại)

**Hồ sơ:** Le Hoang Thien — Full-stack Developer · Ho Chi Minh City, Vietnam · lehollo09112000@gmail.com · LinkedIn `https://www.linkedin.com/in/thien-le-hoang-074313208/` (link nhúng trong PDF, trùng site hiện tại).

**Summary:** Full-stack developer, 4+ năm; đang sở hữu payment, identity và event systems cho một nền tảng e-commerce đa sản phẩm và nền tảng nội bộ (web, iOS, Android). Mạnh Node.js và React/Next.js; có production work Flutter và Angular. Tập trung vào tính đúng khi xử lý đồng thời, tích hợp nhà cung cấp thanh toán/nhắn tin, observability. Làm spec-first với AI coding agents (Claude Code): written spec, impact analysis, independent review trước khi ship.

**Technical skills**
- Languages: JavaScript (ES6+), TypeScript, Dart, SQL, HTML5, CSS3/SCSS
- Backend: Node.js (Koa, Express, Next.js API routes), Sequelize, REST APIs, Socket.IO, cron/background jobs
- Frontend: React 18/19, Next.js (SSR), TanStack Query, Angular, Vite, Tailwind CSS, shadcn/ui, Material UI
- Mobile: Flutter, store releases on iOS and Android
- Data: MySQL, SQL Server, Redis, Elasticsearch
- Integrations: MoMo, ZaloPay, VNPay, Sacombank Pay, GHN, Zalo ZNS, Azure AD / Microsoft 365 (OAuth 2.0)
- DevOps & QA: Docker, GitLab CI, PM2, Grafana, Jest, Playwright

**HungHau Holdings — Full-stack Developer (Oct 2024 – Present)**
Ba dòng sản phẩm: myU e-commerce (customer web, admin, Flutter app, identity service); event & minigame platform (một backend dùng chung cho nhiều chiến dịch); Ngôi Nhà Hùng Hậu (HRM & content nội bộ, web + mobile).
Stack: Node.js (Koa, Express), Next.js 16, React 19, TypeScript, Flutter, MySQL, SQL Server, Redis, Elasticsearch, Socket.IO, AWS S3.
- **Payment correctness:** dẫn dắt thiết kế lại luồng thanh toán đơn qua MoMo, ZaloPay, VNPay, Sacombank Pay và ví coin trong app. Gộp 3 đường settlement trùng thành 1 handler idempotent với row lock và conditional status update. Thêm job đối soát cổng thanh toán và đổi phương thức thanh toán an toàn. Rollout sau feature flag, sau 260+ kiểm thử sandbox và concurrency tự động.
- **Checkout & order rules:** coupon rules (whitelist, giới hạn mỗi user, coupon theo shop, chặn dùng lại giữa các đơn), luồng tự đến lấy hàng trên web/mobile/admin; loại bỏ đơn và giao dịch vendor trùng dưới request đồng thời.
- **Identity & authentication:** mở rộng identity service với device verification và OTP qua Zalo ZNS, tự fallback SMS khi gửi thất bại; giám sát luồng login bằng Grafana.
- **Event platform:** backend và các frontend React cho game sự kiện campus (QR check-in, bình chọn, quiz, thi ảnh) với đăng nhập Microsoft 365. Load test 3.000 user: 0 lỗi trên 20.100 lượt ghi, không check-in/vote trùng, sổ cái đối soát khớp sau mỗi lần chạy. Leaderboard phục vụ từ cache single-flight 30 giây: ~6.500 poll trong 65 giây chỉ sinh 8 DB query (p95 3 ms). Duy trì dịch vụ quay số may mắn với chọn theo xác suất có trọng số chính xác.
- **Internal HRM platform:** Next.js + SQL Server, Azure AD SSO, phân quyền theo vai trò, chuỗi middleware cho request tracing và audit log API. Bài viết/bình luận real-time (Socket.IO), đánh giá hiệu suất nhiều cấp, form đăng ký động, CMS mobile server-driven. Load test 100 đăng ký đồng thời: không trùng, không mất bản ghi.
- **Performance:** profile backend sự kiện theo từng pha (p50/p95/p99), phát hiện giới hạn là DB connection pool chứ không phải compute; tăng 5 → 20 giảm check-in p95 1,3 s → 0,23 s ở 3.000 request/phút, throughput ghi gấp 3. Truy vết timeout 13–15 s sau thời gian rảnh do kết nối pool cũ, tái hiện qua TCP proxy, sửa bằng idle eviction. Stream export Excel lớn theo lô có backpressure, bộ nhớ phẳng ở mọi kích thước. Chuyển trang HRM nặng dữ liệu sang server rendering với TanStack Query caching.
- **Mobile delivery:** phát hành đều đặn app Flutter myU trên iOS/Android, gồm migration Android 16 / page-size 16 KB, deep link, thanh toán trong app.
- **Engineering practice:** dựng GitLab CI/CD với triển khai PM2. Quy trình spec-driven với AI coding agents: spec viết sẵn, ADR và impact analysis trước khi code, rồi review và QA độc lập.

**DXC Technology Vietnam — Front-end Developer (Feb 2022 – Oct 2024)** · Project Modernize UI/UX · Angular, TypeScript, HTML, SCSS, Jira, Marvel, TortoiseGit, Postman
- Onboarding sản phẩm chuyển sang configuration-driven (mã, loại, workflow): từ khoảng 1 tuần xuống vài giờ, không đổi code.
- Giảm 50% thời gian tải ban đầu (lazy loading, code splitting, nén ảnh).
- Component Angular tái sử dụng, directive và pipe tuỳ biến; CRUD cho nhiều loại giao dịch; layout tablet; xử lý lỗi API.

**Education & certifications:** Master of Computer Science (in progress) · Bachelor of Software Engineering — University of Information Technology, VNU-HCM (2018–2023) · AWS Certified Cloud Practitioner.

**Khác biệt so với dữ liệu site v1 (để các lát xử lý):** không còn nhắc Edge.js; Ngôi Nhà Hùng Hậu ghi SQL Server (D3); kỹ năng nhóm lại thành 7 nhóm; thêm event platform, Sacombank Pay, Elasticsearch, GitLab CI, PM2, Grafana, Jest, Playwright, Dart; DXC bỏ "Implemented responsive UI" thành "responsive layouts for tablet devices" (không đổi nghĩa).
