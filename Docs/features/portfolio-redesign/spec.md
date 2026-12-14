# Spec: Portfolio UI Redesign

- **Trạng thái:** D1–D6 đã được user đồng ý theo đề xuất (2026-10-14). Các ghi chú nhỏ ở mục 11 áp dụng như mặc định. D6 đã được user trả lời (2026-10-15). Đang triển khai theo tasks.md.
- **Feature:** `portfolio-redesign`
- **Nguồn tham chiếu (ưu tiên giảm dần):**
  1. Vision: `Docs/guide/File 1 - Portfolio Discovery Document v1.md`, `File 2 - Portfolio Requirement Specification v1 (Agentic AI).md`, `MasterPlan.md`
  2. IA: `Docs/guide/Phase4/*` (sitemap, navigation, content-hierarchy)
  3. Design: `Docs/guide/Phase5/*` (design-system, visual-direction, motion-spec, responsive-rules)
  4. Dữ kiện nghề nghiệp: CV `Fullstack developer (1).pdf` (xem Phụ lục A)
  5. Hiện trạng code: `app/*`
- **Ngôn ngữ giao diện:** English (đa ngôn ngữ nằm ngoài phạm vi V1 theo MasterPlan). Spec viết tiếng Việt.

---

## 1. Goal

UI lại toàn bộ portfolio theo hệ thiết kế Phase 5 (calm, premium, engineering-first; light + dark), đồng thời đồng bộ nội dung với CV mới (Fullstack Developer, 4 năm), để nhà tuyển dụng trong 30–60 giây nắm được: Thiện là ai, đã xây sản phẩm gì, giải quyết vấn đề kỹ thuật nào, và đang phát triển theo hướng nào.

## 2. Business Context

Portfolio phục vụ ứng tuyển và đánh giá của recruiter / engineering manager (File 1). Hiện trạng lệch cả tài liệu thiết kế lẫn CV:

**Lệch Phase 5 / vision**
- Chỉ có dark theme, phong cách neon-cyan + glass + orb blur; File 2 và Phase 4 yêu cầu light + dark có theme toggle.
- Dùng emoji làm icon (`app/page.tsx:7-13`), glow chạy vô hạn (`.glass-card`), card số liệu "float" vô hạn, ticker chạy liên tục — Phase 5 cấm icon trang trí và motion không phục vụ định hướng.
- Font `Inter` chỉ khai báo trong CSS, không được load; Phase 5 chỉ định Sora / Manrope / JetBrains Mono.
- `NavBar` không có menu mobile, không có theme toggle, không có Resume CTA, không có active state (Phase 4 yêu cầu).
- `framer-motion` đã cài nhưng chưa dùng.

**Lỗi / rác trong UI**
- Nút Download Resume (hero + Contact) trỏ tới `Docs/assets/profile/resume.pdf`; dự án không có `public/` nên đường dẫn này không tồn tại trong bản build.
- Copy nội bộ lộ ra giao diện: "uses the existing Phase 3 drafts as the source of truth" (Projects), "Milestones from the project docs" + chip `slug` (Timeline), "Why this portfolio works" + "Portfolio handoff" (Contact), khối "Highlights" giữ chỗ trong project detail (`app/projects/[slug]/page.tsx:57-62`).
- Nhãn vai trò không nhất quán giữa trang: "Backend · Product-minded engineer" (Home) vs "Frontend · Product-minded engineer" (Contact).
- Class `reveal-on-scroll` (Contact) không được định nghĩa trong `globals.css`.
- Project detail thiếu sticky anchor nav, "Related projects", back-link rõ ràng; metrics hiển thị key camelCase thô.

**Lệch CV**
- CV: Fullstack Developer, 4 năm; HungHau Holdings (10/2024–nay), DXC Technology Vietnam (2/2022–10/2024), UIT 2018–2023. Site: "Product-Focused Engineer", timeline chỉ là các mốc dự án, không có vai trò/công ty/học vấn/kỹ năng theo nhóm.
- Stack trên ticker thiếu Flutter, Angular, Socket.IO, AWS, Docker.
- Kết quả đo được trong CV (onboarding ~1 tuần → vài giờ; −50% initial load; SSR thay CSR…) chưa xuất hiện.

## 3. User Stories

- **US-1** Là recruiter, tôi thấy vai trò, số năm kinh nghiệm, stack chính và 1 CTA chính ngay màn hình đầu (above the fold).
- **US-2** Là recruiter, tôi xem được lộ trình nghề nghiệp (vai trò, công ty, thời gian, kết quả chính) và học vấn.
- **US-3** Là engineering manager, tôi mở một case study và đọc thoải mái theo mạch Overview → Problem → Architecture → Challenges → Trade-offs → Results, nhảy giữa các phần bằng anchor.
- **US-4** Là người xem, tôi chọn light/dark; mặc định theo hệ điều hành; lựa chọn được nhớ.
- **US-5** Là người xem trên điện thoại, tôi điều hướng bằng menu drawer, mọi thứ chạm được dễ dàng.
- **US-6** Là recruiter, tôi tải được CV PDF và liên hệ qua Email / LinkedIn / GitHub chỉ với 1–2 thao tác.
- **US-7** Là chủ site, tôi cập nhật nội dung (hero, kinh nghiệm, kỹ năng, metrics, case study) qua file dữ liệu mà không phải sửa JSX.

## 4. Functional Requirements

**FR-1 Theme & design tokens.** Toàn bộ màu/spacing/radius/shadow dùng token theo `Phase5/design-system.md` (light: bg `#F7F7F4`, surface `#FFFFFF`, text `#141413`/`#4B4B45`, border `#DCDCD4`, accent `#0E4A86`; dark: bg `#0E1116`, surface `#141922`, text `#F3F5F7`/`#A9B2BF`, border `#2A3342`, accent `#66A9FF`). Theme mặc định theo `prefers-color-scheme`, có toggle, lưu lựa chọn, không nhấp nháy sai theme khi tải trang.

**FR-2 Typography.** Heading Sora, body Manrope, dữ liệu/mono JetBrains Mono; thang chữ theo Phase 5 (Display 56/64 … Caption 12/18). Font tải qua cơ chế tối ưu của Next, tránh layout shift lớn.

**FR-3 Layout & responsive.** Breakpoint và container theo `Phase5/responsive-rules.md` (mobile 360–767, tablet 768–1023, desktop 1024–1439, wide 1440+). Khoảng cách section: 96–128 desktop, 56–80 mobile. Desktop-first nhưng dùng tốt trên mobile.

**FR-4 Navigation & Footer.**
- Desktop: sticky top bar — brand (về `/`), Home / Projects / Timeline / Contact, theme toggle, Resume CTA; route hiện tại có active state rõ.
- Mobile: top bar (brand + menu icon) → drawer full-height gồm các link + Resume CTA + theme toggle; tap target ≥ 44px; đóng bằng nút, Esc, hoặc khi đổi route.
- Focus ring luôn nhìn thấy; điều hướng bằng bàn phím được.
- Footer gọn: brand, link điều hướng, kênh liên hệ.

**FR-5 Home (`/`).** Thứ tự theo `Phase4/content-hierarchy.md`, bổ sung phần CV:
1. **Hero** — portrait, tên, vai trò (xem D1), positioning statement, mô tả ngắn; CTA chính "View Projects", CTA phụ "Download Resume". Hiển thị một lần khi vào trang.
2. **About** — kể chuyện (hành trình FE → Fullstack → hệ thống sản phẩm); không liệt kê công nghệ (File 2).
3. **Key Metrics** — tối đa 4 (xem D3).
4. **Featured Projects** — 3–4 case study (myU, MyU ID, Events, Hung Hau House), mỗi card: tên, mô tả ngắn, key impact, link case study. Không dùng emoji; bỏ "bento" nhiều lớp gradient.
5. **Skills** — nhóm kỹ năng theo CV (Backend / Languages / Frameworks & Libraries / UI & Styling / Tools & Platforms), dạng tĩnh, dễ quét; thay thế ticker chạy liên tục.
6. **Career Timeline preview** — 2–3 mốc gần nhất + link `/timeline`.
7. **Currently Learning** — compact, nguồn dữ liệu `learning` hiện có.
8. **Contact CTA** — một CTA chính.

**FR-6 Projects (`/projects`).** Intro ngắn → (tuỳ chọn) filter chip theo Phase 4 (Featured / Identity / Platform / Internal Tools) → lưới card (1/2/2–3 cột theo breakpoint) → khối phụ "Concept" cho Face Verification (làm dịu hơn, gắn nhãn rõ chưa phải case study hoàn chỉnh — xem D-ghi chú) → CTA Contact. Card quét nhanh: title, tagline, tech, 2–3 metrics thật, link "Open case study", link live nếu có.

**FR-7 Project detail (`/projects/[slug]`).** Header (tên, vai trò, stack, snapshot, link live/deeplink nếu có) → sticky anchor nav (Overview, Problem, Architecture, Challenges, Trade-offs, Results; trên mobile là thanh cuộn ngang hoặc dropdown) → các phần narrative dạng bài đọc (độ rộng dòng dễ đọc, không bọc mỗi đoạn trong card) → khối Metrics → Related projects → back-link `/projects` → Contact CTA. Bỏ khối "Highlights" giữ chỗ. "Learnings" và "Next Iteration" (Phase 4) chỉ render khi dữ liệu tồn tại — hiện chưa có nên không tạo nội dung mới. Slug không tồn tại → trang not-found có link quay lại. Metrics hiển thị bằng nhãn đọc được, không phải key thô.

**FR-8 Timeline (`/timeline`).** Intro → danh sách mốc (mới → cũ), một cột trên mobile; mỗi mốc: thời gian, tiêu đề, vai trò/công ty (nhãn phụ), 2–3 kết quả chính lấy từ CV, link sang case study liên quan nếu có → khối Education → Contact CTA. Bỏ chip `slug` và copy nội bộ. Xem D2.

**FR-9 Contact & Resume (`/contact`).** Intro ngắn → Email / LinkedIn / GitHub → Download Resume → trạng thái availability. Bỏ khối "Why this portfolio works". Nút Resume ở Nav/Hero/Contact đều tải được file thật (xem D5).

**FR-10 Motion.** Theo `Phase5/motion-spec.md`: fast 160 / standard 240 / slow 360 ms; easing `cubic-bezier(0.22, 1, 0.36, 1)`; chỉ dùng fade-in + slide-up 8–16px khi section vào viewport, hover elevation nhẹ cho card/button, route transition nhẹ. Bỏ: glow/float vô hạn, ticker, parallax, 3D, stagger dài. Tôn trọng `prefers-reduced-motion`. Chỉ animate `opacity`/`transform`.

**FR-11 Data layer & đồng bộ CV.** Dữ kiện CV (Phụ lục A) nằm trong file dữ liệu tập trung, tách khỏi JSX; các trang đọc từ đó. Không hard-code copy dài hay trạng thái availability trong JSX. Giữ nguyên nguồn case study hiện có (`phase3_case_studies.json`, `app/lib/caseStudies.ts`); chỉ sửa khi D6 được xác nhận.

**FR-12 Dọn dẹp.** Xoá copy nội bộ/giữ chỗ, emoji-icon, class không dùng, animation vô hạn; icon (nếu còn) chỉ dùng khi phục vụ thông tin (icon liên hệ, menu, theme).

## 5. Business Rules

- **BR-1** CV là nguồn sự thật cho dữ kiện nghề nghiệp (vai trò, công ty, thời gian, stack, kết quả). Không bịa số liệu; số liệu chỉ lấy từ CV, File 2 hoặc dữ liệu Phase 2/3 đã có.
- **BR-2** Không hiển thị doanh thu (File 2). Metrics tối đa 4.
- **BR-3** **Không hiển thị số điện thoại** trên web (File 2 chỉ định kênh: Email, LinkedIn, GitHub). Xem D5 về file CV PDF.
- **BR-4** Mỗi trang có đúng 1 CTA chính; CTA toàn site: View Projects / Contact; phụ: Download Resume (Phase 4).
- **BR-5** Không lặp nguyên văn nội dung giữa Home và Project detail (Phase 4).
- **BR-6** Không tạo route ngoài sitemap V1; mọi project detail có đường quay lại `/projects`.
- **BR-7** Face Verification là placeholder: không đưa lên Home, không trình bày như case study hoàn chỉnh.
- **BR-8** Badge availability ("Available for work") là dữ liệu cấu hình do chủ site quyết định.
- **BR-9** Quyết định kỹ thuật ảnh hưởng nhiều feature phải đi theo ADR (PM charter); spec này chỉ chốt các quyết định trong phạm vi feature (xem D4).

## 6. Permissions

Site tĩnh công khai: không đăng nhập, không phân quyền, không form, không thu thập dữ liệu cá nhân. Lưu trữ phía client duy nhất: lựa chọn theme. Không đụng tới luồng authentication, schema DB, API contract hay audit logging (không tồn tại trong dự án này).

## 7. Integrations

- Link ngoài: LinkedIn, GitHub (`ThienLe0911`), mailto, live/deeplink của dự án (myu.vn, hrm.hexagon.xyz, onelink).
- File CV PDF phục vụ từ chính site (xem D5).
- Font Google qua cơ chế `next/font` (tải lúc build, không gọi runtime). Không thêm thư viện mới (xem D4).

## 8. Non Functional Requirements

- **Accessibility:** WCAG AA cho text/body trong cả hai theme; semantic HTML (header/nav/main/section/footer, một `h1` mỗi trang); focus ring luôn thấy; điều hướng bàn phím đầy đủ (kể cả drawer, toggle); alt cho ảnh; trạng thái toggle/drawer có thuộc tính ARIA phù hợp; touch target ≥ 44px.
- **Performance:** ảnh qua `next/image`; không animation nặng trên mobile; không CLS đáng kể do font; hiệu năng đo lại bằng Lighthouse sau triển khai (mục tiêu số cụ thể do Phase 8 chốt — đề xuất ≥ 90 Performance/Accessibility trên mobile, cần bạn xác nhận khi `/validate`).
- **Responsive:** không cuộn ngang ở 360px; đã kiểm ở 360 / 768 / 1024 / 1440.
- **Maintainability:** nội dung tách khỏi JSX; token màu tập trung một nơi; không chồng chéo class trang trí lặp lại.
- **Browser:** trình duyệt hiện đại (Chrome, Safari, Firefox, Edge bản gần nhất).

## 9. Acceptance Criteria

- **AC-1** Light/dark: toggle đổi theme toàn site; lần truy cập đầu theo hệ điều hành; tải lại giữ lựa chọn; không có khung hình sai theme khi tải.
- **AC-2** Mọi màu text/nền/accent trong hai theme đạt tương phản AA (kiểm bằng công cụ).
- **AC-3** Font Sora/Manrope/JetBrains Mono được dùng đúng vai trò; không còn tham chiếu `Inter` chưa load.
- **AC-4** Nav desktop có active state đúng route, theme toggle, Resume CTA; nav mobile mở/đóng drawer được bằng chạm, bàn phím và Esc; tab order hợp lý; tap target ≥ 44px.
- **AC-5** Home đúng thứ tự FR-5; above-the-fold có vai trò, positioning, 1 CTA chính; không còn emoji-icon, orb blur, ticker, float/glow vô hạn.
- **AC-6** Hero có positioning khớp D1 sau khi duyệt; nhãn vai trò nhất quán ở mọi trang.
- **AC-7** Skills, Experience/Timeline, Education hiển thị đúng dữ kiện Phụ lục A (đối chiếu từng mục), không có số điện thoại.
- **AC-8** Metrics ≤ 4, đúng tập đã duyệt ở D3.
- **AC-9** `/projects`: 1 / 2 / 2–3 cột theo breakpoint; mỗi card có title, tagline, tech, metrics đọc được, link case study; Face Verification nằm ở khối "Concept" tách biệt.
- **AC-10** `/projects/[slug]`: có sticky anchor nav chạy đúng cho 6 mục (mobile: cuộn ngang hoặc dropdown); không còn "Highlights" giữ chỗ; metrics có nhãn đọc được; có Related projects và link về `/projects`; slug sai → trang not-found.
- **AC-11** `/timeline`: mới → cũ, một cột trên mobile, không còn chip `slug` hay copy nội bộ; Education hiển thị.
- **AC-12** `/contact`: Email / LinkedIn / GitHub hoạt động; nút Download Resume tải được file PDF thật (không 404) từ Nav, Hero, Contact; không còn khối "Why this portfolio works".
- **AC-13** Không còn bất kỳ câu chữ nội bộ nào (Phase, draft, handoff, "source of truth", "content bundle") trên giao diện công khai.
- **AC-14** Với `prefers-reduced-motion: reduce`, các animation reveal/transition bị tắt hoặc thay bằng đổi trạng thái tức thì.
- **AC-15** Không cuộn ngang ở 360 / 768 / 1024 / 1440; `next build` và `tsc --noEmit` thành công không lỗi type. (Dự án chưa cấu hình ESLint; thêm ESLint là thêm dependency nên nằm ngoài phạm vi theo D4.)
- **AC-16** Nội dung và thứ tự các case study hiện có không bị đổi ngoài những thay đổi đã duyệt ở D6.

## 10. Out Of Scope

- Blog, Engineering Notes, Open Source, Speaking, CMS, đa ngôn ngữ (MasterPlan).
- SEO nâng cao, Open Graph, sitemap.xml, tối ưu Lighthouse chuyên sâu (Phase 8) — ngoại trừ cập nhật `title`/`description` cho khớp định vị.
- Viết mới nội dung case study, "Learnings", "Next Iteration"; thêm route ngoài sitemap V1.
- Backend/API/DB/auth; form liên hệ; analytics.
- Chỉnh sửa tài liệu vision (File 1, File 2, MasterPlan) — chỉ làm khi D1–D3 được duyệt và có đề xuất riêng.

---

## 11. Quyết định & xung đột cần bạn duyệt

Vision có ưu tiên cao hơn spec, nên các điểm dưới đây **không được tự chọn**. Mỗi dòng có phương án đề xuất; bạn duyệt spec nghĩa là chấp nhận đề xuất (hoặc ghi chú đổi).

| # | Vấn đề | Tài liệu / dữ liệu mâu thuẫn | Đề xuất |
|---|--------|------------------------------|---------|
| **D1** | Định vị | File 1 + MasterPlan: "Product-Focused Engineer Designing Reliable Systems at Scale". CV: "Fullstack Developer". | Nhãn vai trò = **Fullstack Developer · 4 yrs**; giữ vế "designing reliable systems at scale" làm positioning. Sau khi duyệt, tôi đề xuất riêng việc cập nhật File 1 / MasterPlan / `phase2_content.json` cho khớp. |
| **D2** | Hình thức timeline | File 2: "Focus on evolution. Not company history." CV + yêu cầu đồng bộ: có HungHau Holdings, DXC, UIT. | Timeline vẫn là **tiến trình phát triển** (FE Angular → Fullstack → sản phẩm quy mô lớn), mỗi mốc gắn vai trò/công ty/thời gian làm nhãn phụ, không phải danh sách công ty. |
| **D3** | Bộ metrics (tối đa 4) | File 2 duyệt: 223K+ Users, 317K+ Transactions, 270K+ Survey Responses, 3+ Years. `phase2_content.json` hiện hiển thị: 184,908 users, 270,524 responses, 4 projects. CV: 4 năm. | Dùng **4 metrics của File 2**, đổi "3+ Years" → **"4+ Years"** theo CV. Bạn xác nhận lại các con số (tôi không kiểm chứng được). Kết quả trong CV (−50% load, onboarding 1 tuần → vài giờ) đặt ở Timeline, không vào metrics strip. |
| **D4** | Kỹ thuật (trong phạm vi feature) | MasterPlan khuyến nghị Framer Motion; hiện đã cài nhưng chưa dùng. | Theme bằng CSS variables + thuộc tính trên `<html>` (không thêm `next-themes`); font bằng `next/font`; **dùng framer-motion** (đã có) cho route transition và reveal. **Không thêm thư viện mới.** |
| **D5** | Resume công khai | Có 3 file: `Docs/assets/profile/resume.pdf`, `Docs/info/FE-Developer.pdf`, CV mới `Fullstack developer (1).pdf` (có số điện thoại). | Dùng **CV mới** làm file tải về, đặt trong `public/`. Lưu ý: PDF này **chứa số điện thoại**; bạn quyết định giữ nguyên hay xuất bản bản đã bỏ SĐT. |
| **D6** | Mâu thuẫn dữ liệu CV ↔ case study | Hung Hau House: case study ghi MSSQL; CV ghi MySQL (Next.js 16, React 19, Socket.IO, AWS S3). myU: CV có Flutter, Edge.js; case study không có. MyU ID và Events không xuất hiện trong CV. | Bạn xác nhận số liệu đúng cho từng dự án; tôi chỉ sửa data case study sau khi bạn trả lời. MyU ID / Events giữ nguyên (nguồn Phase 3). |

**Kết quả duyệt (2026-10-14):** user đồng ý đề xuất cho D1–D6. Hệ quả cụ thể:
- **D1–D3:** vision docs (File 1, File 2, MasterPlan) cần đồng bộ. Việc này là task riêng T01, trình diff cho user duyệt trước khi sửa.
- **D3:** dùng 4 metrics của File 2 với "4+ Years". Con số 223K+/317K+/270K+ lấy nguyên từ File 2 (tôi không kiểm chứng được).
- **D5:** dùng CV mới làm file tải về, nguyên bản. PDF này có số điện thoại nên số sẽ công khai qua file tải; user có thể thay file bất cứ lúc nào (task T02 chỉ đổi đường dẫn).
- **D6 — đã trả lời (2026-10-15), chốt lại 2026-10-16:** Hung Hau House / Ngôi Nhà Hùng Hậu dùng **MySQL** (lúc đầu user trả lời MSSQL, sau đó đổi; CV PDF vốn ghi MySQL nên nay site và CV khớp nhau); myU thêm **Flutter và Edge.js**; Hung Hau House ghi thêm **Next.js 16, React 19, Socket.IO, AWS S3**.
- **D4 — lệch khi triển khai (2026-10-15):** route transition làm bằng CSS animation, không dùng `framer-motion` (xem tasks.md, T10). Vẫn không thêm thư viện mới.

**Ghi chú nhỏ (áp dụng theo thứ tự ưu tiên, không cần quyết riêng):**
- File 2 liệt kê nav "About / Projects / Timeline / Contact"; Phase 4 + code hiện tại dùng "Home". Giữ **Home** (About là một section trên Home).
- File 2: About "avoid technology lists" → kỹ năng nằm ở section Skills riêng, không nằm trong About.
- Face Verification: giữ ở `/projects` dạng khối "Concept", chưa phải case study hoàn chỉnh.

## 12. Phạm vi ảnh hưởng dự kiến (blast radius)

- **Sửa:** `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`, `app/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/timeline/page.tsx`, `app/contact/page.tsx`, `app/components/{NavBar,Footer,ScrollReveal,icons}.tsx`.
- **Thêm:** token/theme + theme toggle, drawer mobile, file dữ liệu CV, `public/` chứa CV PDF.
- **Dữ liệu:** `Docs/guide/Phase2/phase2_content.json` (hero, about, metrics, timeline, contact.resume) và có thể `Docs/guide/Phase3/phase3_case_studies.json`, `app/lib/caseStudies.ts` (theo D6). `app/lib/portfolio.ts` import trực tiếp 2 file JSON này nên mọi thay đổi schema phải rà soát mọi trang.
- **Không đụng:** `package.json` (không thêm/bớt dependency — D4), `next.config.js`, kiến trúc routing.

---

## Phụ lục A — Dữ kiện từ CV (nguồn sự thật cho nội dung)

*Trích từ `Fullstack developer (1).pdf`. Số điện thoại cố ý không đưa vào (BR-3).*

**Hồ sơ:** Le Hoang Thien — Fullstack Developer. Email `lehollo09112000@gmail.com`; LinkedIn `https://www.linkedin.com/in/thien-le-hoang-074313208/`.

**Summary:** Software Developer, 4 năm xây dựng và tối ưu web app có khả năng mở rộng và giải pháp đa nền tảng. Mạnh về hệ sinh thái JavaScript/TypeScript (React, Next.js, Angular); thiết kế kiến trúc UI sạch, tích hợp REST API, cải thiện hiệu năng.

**Key competencies**
- *Backend:* Redis, Node.js, Express, Sequelize, MySQL, SQL Server
- *Languages:* JavaScript (ES6+), TypeScript, HTML5, CSS3/SCSS
- *Frameworks & Libraries:* React 18/19 (Context API, Hooks), Next.js, TanStack Query (React Query)
- *UI & Styling:* Tailwind CSS, Material UI, Shadcn/ui, Bootstrap
- *Tools & Platforms:* AWS (S3, Cloud Practitioner), Docker, Socket.IO, GitHub, Postman

**Experience**

1. **HungHau Holdings — Full-stack Developer (10/2024 – nay)**
   - *myU — E-commerce Platform (Web & Mobile)* · Flutter (Dart), Node.js (Koa), Edge.js (SSR), Tailwind CSS, Redis, MySQL, REST APIs · Web / Android / iOS
     - Thiết kế hệ thống quản lý đơn hàng end-to-end (tạo đơn, thanh toán, vận chuyển, đồng bộ tồn kho, vòng đời giao dịch).
     - Logic chọn/kiểm tra coupon nhiều luật khuyến mãi, đảm bảo nhất quán giá khi checkout.
     - Thiết kế lại fulfillment cho giao hàng truyền thống và tự đến lấy.
     - Tích hợp ví MoMo, ZaloPay, VNPay và logistics GHN qua API + Webhook.
     - Xác thực & định danh: JWT, OTP, phone binding, Zalo ZNS.
     - Hệ thống logging tập trung với correlation ID (truy vết API, audit giao dịch, xử lý sự cố production).
     - Tối ưu xử lý đơn đồng thời cao: Redis cache, API rate limiting, database indexing (giảm lock contention, tăng tốc truy vấn giờ cao điểm).
     - Phát triển & phát hành app Flutter trên iOS và Android.
   - *Ngôi Nhà Hùng Hậu — Internal HRM & Content Management Platform* · Next.js 16, React 19, TypeScript, Node.js, MySQL, Redis, Socket.IO, AWS S3
     - Nền tảng nội bộ: quản lý nhân sự, truyền thông nội bộ, nội dung mobile cấu hình được.
     - IAM: Azure AD SSO (OAuth 2.0), JWT, RBAC, quản lý hồ sơ người dùng.
     - CMS nội bộ đồng bộ thời gian thực (bài viết, bình luận, reaction, trạng thái) bằng Socket.IO.
     - Kiến trúc Server-Driven UI (SDUI): màn hình mobile cấu hình qua DB (screen, block, block item), không cần cập nhật app.
     - Background worker cho import/export Excel lớn (tránh timeout).
     - Chuyển trang nặng dữ liệu từ CSR sang SSR (giảm first-load, hết màn hình trắng).
     - TanStack Query: cache phía client, invalidation theo mutation, optimistic update (giảm số lần gọi API).
     - Redis cache + API rate limiting + composite index; audit logging, request tracing bằng correlation ID, xử lý lỗi tập trung.

2. **DXC Technology Vietnam — Front-end Developer (2/2022 – 10/2024)**
   - *Modernize UI/UX (2/2022 – 2/2023)* · Angular, HTML, SCSS, TypeScript, Jira, Marvelapp, TortoiseGit, Postman
     - Refactor onboarding sản phẩm thành thiết kế dựa trên cấu hình (mã, loại, workflow): từ ~1 tuần xuống vài giờ, không cần đổi code.
     - Component Angular tái sử dụng; CRUD cho nhiều loại giao dịch.
     - Lazy loading, code splitting, nén ảnh mạnh → **giảm 50% thời gian tải ban đầu**.
     - UI responsive cho tablet; sửa lỗi liên quan API; directive/pipe tuỳ biến cho date picker, input, định dạng dữ liệu.

**Education:** Bachelor of Software Engineering — University of Information Technology (UIT), 2018 – 2023.
