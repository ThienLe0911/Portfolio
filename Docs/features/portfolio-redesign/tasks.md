# Tasks: Portfolio UI Redesign

- **Trạng thái:** ĐÃ DUYỆT (2026-10-14). Đang triển khai — xem bảng tiến độ bên dưới.
- **Tiến độ (cập nhật 2026-10-15):**

| Task | Trạng thái | Ghi chú |
|---|---|---|
| T02 | Xong | `curl` trả 200, `application/pdf` |
| T03 | Xong | tương quan AA đạt ở cả hai theme (bảng trong báo cáo giai đoạn) |
| T04 | Xong | Sora / Manrope / JetBrains Mono đã tải; không còn `Inter` |
| T05 | Xong | lưu lựa chọn, không nhấp nháy khi tải lại, `role="switch"` |
| T06 | Xong | `app/components/ui/*`; đã kiểm bằng trang tạm (đã xoá) |
| T07 | Xong | `app/lib/cv.ts`, `app/lib/projects.ts` (lớp truy cập dùng chung) |
| T09 | Xong | drawer qua portal; kiểm 375/768/desktop |
| T10 | Xong, lệch D4 | route fade bằng CSS, xem ghi chú bên dưới |
| T18 | Xong | D6 đã trả lời; thêm `role`, `impact`, `categories` |
| T01, T08 | Xong | đã duyệt và áp dụng (content-proposal.md); chỉ `Phase2/plan.md` giữ nguyên có chủ đích |
| T11–T13 | Xong | Home: 8 section ở `app/components/home/*` |
| T14, T15, T17 | Xong | giao 3 `dev` song song (worktree), đã merge; T15 sửa thêm lỗi tràn ngang mobile khi tự kiểm |
| T16 | Xong | `app/lib/timeline.ts` + `/timeline` |
| T19 | Xong | gỡ `direction` và `engineering_journey`; sửa chữ "draft" ở Face Verification |
| T20 | Xong, còn mục chưa kiểm | xem báo cáo giai đoạn; chưa chạy Playwright/screenshot đủ 5 route x 4 độ rộng x 2 theme |

**Lệch so với kế hoạch (T10 / D4):** route transition dùng CSS animation thay vì `framer-motion`. Lý do: bản `framer-motion` đặt `opacity:0` inline và phụ thuộc `requestAnimationFrame`; khi frame bị chặn thì nội dung kẹt ẩn. CSS animation không phụ thuộc JS. Reveal theo cuộn vốn đã dùng IntersectionObserver. Hệ quả: `framer-motion` vẫn nằm trong `package.json` nhưng không còn import nào (không đụng `package.json` theo D4).

**Việc dồn cho T19:** gỡ tham số `direction` đã deprecated của `ScrollReveal`; gỡ `engineering_journey` khỏi JSON nếu không dùng.
- **Spec:** [spec.md](spec.md) (D1–D6 đã duyệt 2026-10-14)
- **Quy ước:** mỗi task nhỏ, có thứ tự, có tiêu chí hoàn thành kiểm chứng được. Dự án chưa có test framework và ESLint, nên kiểm chứng ở giai đoạn Implementation gồm `npx tsc --noEmit`, `npm run build` và xem trực tiếp trong trình duyệt. Test tự động (Playwright) và review độc lập thuộc `/validate`.
- **Mọi task đều không được:** thêm/bớt dependency trong `package.json`, đổi routing, sửa nội dung case study ngoài T18.

## Thứ tự & phụ thuộc

```
T01 (docs, cần duyệt diff)        T02 (resume asset)
T03 tokens → T04 fonts → T05 theme toggle → T06 UI primitives → T09 Nav/Footer
T03 → T10 motion
T07 CV data → T08 phase2 content ─┐
                                  ├─► Nhóm Pages: [T11→T12→T13] (Home), T14, T15, T16, T17
T06 + T09 + T10 ──────────────────┘
Nhóm Pages xong → T19 cleanup → T20 self-check
T18 (D6) bị chặn, độc lập với các task khác, chạy trước T20 nếu đã có câu trả lời
```

---

## Nhóm 0 — Tài liệu

### T01 — Đồng bộ vision docs theo D1–D3
- **Spec:** D1, D2, D3
- **Phụ thuộc:** —
- **Làm:** lập danh sách đề xuất sửa (dạng before/after) cho: File 1 (positioning statement, dòng "Today" ở Career Narrative, tiêu chí hiểu trong 30 giây nếu cần), MasterPlan (Core Statement/Positioning), File 2 (metric "3+ Years Building Products" → "4+ Years", tinh chỉnh nhãn vai trò). Rà thêm `Docs/guide/Phase2/*.md` và `Phase3/*` để liệt kê chỗ còn ghi "Product-Focused Engineer".
- **Hoàn thành khi:** user duyệt từng diff, sau đó mới áp dụng. Chưa duyệt thì không sửa file nào.
- **Kiểm chứng:** `grep -rn "Product-Focused Engineer" Docs/guide` chỉ còn các chỗ user cố ý giữ.

## Nhóm 1 — Nền tảng

### T02 — Đưa CV PDF vào `public/`
- **Spec:** FR-9, D5, AC-12
- **Phụ thuộc:** —
- **Files:** thêm `public/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` (sao chép từ `~/Downloads/Fullstack developer (1).pdf`). Không xoá `Docs/assets/profile/resume.pdf`.
- **Hoàn thành khi:** `npm run dev` rồi `curl -I /resume/Le-Hoang-Thien-Fullstack-Developer.pdf` trả 200, `content-type: application/pdf`.

### T03 — Design tokens & theme CSS
- **Spec:** FR-1, FR-3, FR-12; AC-1, AC-2
- **Phụ thuộc:** —
- **Files:** `app/globals.css`, `tailwind.config.ts`
- **Làm:** khai báo token light/dark (đúng giá trị Phase 5) bằng CSS variables theo `html[data-theme]`, có mặc định theo `prefers-color-scheme`; ánh xạ vào Tailwind (`bg`, `surface`, `text`, `muted`, `border`, `accent`, radius, shadow nhẹ). Xoá `pulseGlow`, `float`, `ticker`, `spinSlow`, `.glass-card`, `.ticker-track` và nền radial/neon cũ ở `body`.
- **Hoàn thành khi:** đổi thủ công `data-theme` trên `<html>` thì màu body/surface đổi đúng; mọi cặp màu text/nền/accent trong hai theme đạt tương phản AA (liệt kê bảng tỉ lệ trong báo cáo).
- **Kiểm chứng:** `npm run build`; xem trang hiện có ở cả hai theme (các trang cũ có thể xấu tạm thời, chấp nhận).

### T04 — Font & thang chữ
- **Spec:** FR-2; AC-3
- **Phụ thuộc:** T03
- **Files:** `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`
- **Làm:** nạp Sora, Manrope, JetBrains Mono bằng `next/font/google` (display swap), gán CSS variable và `fontFamily` trong Tailwind; thêm thang chữ Phase 5 (Display 56/64 … Caption 12/18), có biến thể mobile.
- **Hoàn thành khi:** heading dùng Sora, body Manrope, số liệu/mono dùng JetBrains Mono; không còn `Inter` trong CSS; `<html lang>` giữ `en`.
- **Kiểm chứng:** build OK; DevTools xác nhận font tải; reload không nhảy layout đáng kể.

### T05 — Theme toggle & chống nhấp nháy
- **Spec:** FR-1, US-4; AC-1
- **Phụ thuộc:** T03, T04
- **Files:** `app/layout.tsx`, thêm `app/components/ThemeToggle.tsx` (client)
- **Làm:** script inline nhỏ trong `<head>` đặt `data-theme` trước khi paint (đọc lựa chọn đã lưu, fallback theo hệ điều hành; mọi truy cập storage bọc try/catch); component toggle có `aria-pressed`/nhãn rõ; lắng nghe thay đổi `prefers-color-scheme` khi chưa có lựa chọn lưu.
- **Hoàn thành khi:** lần đầu theo hệ điều hành; đổi toggle thì đổi toàn site; reload giữ lựa chọn; không có khung hình sai theme; không lỗi hydration trong console.
- **Kiểm chứng:** thử cả hai chế độ hệ điều hành, tắt storage (private mode) vẫn chạy.

### T06 — UI primitives
- **Spec:** FR-3, FR-12; Phase 5 "Component Baseline"
- **Phụ thuộc:** T03, T04
- **Files:** thêm `app/components/ui/` gồm `Container`, `Section` (spacing 96–128 / 56–80), `SectionHeader`, `Button` (primary/secondary/ghost, focus ring), `Chip`, `Card` (hover elevation nhẹ).
- **Hoàn thành khi:** primitives dùng token (không hard-code màu); focus ring thấy rõ ở cả hai theme; tap target nút ≥ 44px; không phụ thuộc dữ liệu trang.
- **Kiểm chứng:** `tsc --noEmit`; render thử tạm trong một route nháp rồi xoá.

### T07 — Module dữ liệu CV
- **Spec:** FR-11, US-7, BR-1, BR-3; Phụ lục A
- **Phụ thuộc:** —
- **Files:** thêm `app/lib/cv.ts`
- **Làm:** type hoá và nhập dữ kiện Phụ lục A: profile (tên, vai trò, số năm, summary, email, LinkedIn, GitHub, resume URL), skills theo 5 nhóm, experience (công ty, vai trò, thời gian, dự án, stack, kết quả chính), education, cờ `availability` (nhãn do chủ site quyết định). **Không đưa số điện thoại.**
- **Hoàn thành khi:** mọi mục Phụ lục A có mặt đủ và đúng chính tả; không có SĐT; `tsc --noEmit` sạch.
- **Kiểm chứng:** đối chiếu từng mục với CV (tick từng dòng trong báo cáo).

### T08 — Cập nhật `phase2_content.json` theo D1–D3
- **Spec:** D1, D2, D3, FR-5, FR-8, FR-9; AC-6, AC-8
- **Phụ thuộc:** T02, T07; copy mới do user duyệt trước khi ghi
- **Files:** `Docs/guide/Phase2/phase2_content.json` (và chỉ chỗ nào `app/lib/portfolio.ts` đang đọc)
- **Làm:** hero (nhãn "Fullstack Developer · 4 yrs", positioning giữ "designing reliable systems at scale", CTA, ảnh alt), about (narrative FE → Fullstack → hệ thống sản phẩm, không liệt kê tech), metrics = 4 số của File 2 với "4+ Years", timeline = tiến trình phát triển có nhãn vai trò/công ty/thời gian và kết quả từ CV, `contact.resume` → đường dẫn T02. Giữ `learning` hiện có.
- **Hoàn thành khi:** user duyệt bản copy; JSON hợp lệ; mọi trang hiện tại vẫn build (schema không đổi hoặc đã rà hết nơi dùng — `grep -rn "portfolioContent" app`).
- **Kiểm chứng:** `npm run build`; không còn "Product-Focused Engineer" trong hero/about.

### T09 — NavBar, mobile drawer, Footer
- **Spec:** FR-4, US-5; AC-4
- **Phụ thuộc:** T05, T06
- **Files:** `app/components/NavBar.tsx`, `app/components/Footer.tsx`, thêm `MobileDrawer.tsx` (client), `app/components/icons.tsx` (chỉ icon menu/close/theme/contact)
- **Làm:** nav desktop sticky (brand, 4 link, active state theo route, ThemeToggle, Resume CTA); mobile top bar + drawer full-height (link, Resume CTA, theme toggle), đóng bằng nút/Esc/đổi route, khoá cuộn nền khi mở, quản lý focus (trap + trả focus); footer gọn.
- **Hoàn thành khi:** đúng AC-4; Tab đi đúng thứ tự; drawer có `aria-expanded`/`aria-controls`; không tràn ngang ở 360px.
- **Kiểm chứng:** thử bàn phím và chạm ở 360 / 768 / 1280; build OK.

### T10 — Motion foundation
- **Spec:** FR-10; AC-14
- **Phụ thuộc:** T03
- **Files:** `app/components/ScrollReveal.tsx`, thêm `app/template.tsx` (route transition), `app/globals.css`
- **Làm:** reveal = fade + slide-up 8–16px, 240ms, easing Phase 5; route transition nhẹ bằng `framer-motion` (D4); mọi animation tắt khi `prefers-reduced-motion`; chỉ `opacity`/`transform`; không còn float/glow/ticker.
- **Hoàn thành khi:** đổi route có fade nhẹ; bật reduced-motion thì nội dung hiện ngay, không animation; nội dung không bị ẩn nếu JS lỗi/IntersectionObserver không có.
- **Kiểm chứng:** bật "Reduce motion" trong hệ điều hành rồi xem lại; build OK.

## Nhóm 2 — Trang (các luồng độc lập, chỉ bắt đầu khi T06–T10 xong)

> Home (T11→T13) cùng sửa `app/page.tsx` nên chạy tuần tự. T14, T15, T16, T17 mỗi task chỉ sửa một route riêng nên có thể chạy song song với Home và với nhau.

### T11 — Home: Hero + About
- **Spec:** FR-5.1–5.2; AC-5, AC-6
- **Phụ thuộc:** T08, T09, T10
- **Files:** `app/page.tsx` (xoá phần cũ, dựng lại Hero + About)
- **Hoàn thành khi:** above-the-fold có portrait, tên, nhãn vai trò, positioning, 1 CTA chính ("View Projects") + CTA phụ ("Download Resume" tải được); badge availability đọc từ dữ liệu; không còn orb blur/emoji/glow/scroll-hint; hero reveal một lần; about không liệt kê tech.
- **Kiểm chứng:** xem ở 360 / 768 / 1024 / 1440, hai theme; nút resume trả PDF thật.

### T12 — Home: Key Metrics + Featured Projects
- **Spec:** FR-5.3–5.4; AC-8
- **Phụ thuộc:** T11
- **Files:** `app/page.tsx`
- **Hoàn thành khi:** metrics ≤ 4 đúng D3, định dạng bằng JetBrains Mono, stagger rất ngắn; Featured gồm myU, MyU ID, Events, Hung Hau House với tên/mô tả ngắn/key impact/link case study; không emoji, không gradient đậm, không `bento` nhiều lớp; Face Verification không xuất hiện ở Home.
- **Kiểm chứng:** mọi link case study đúng slug; xem responsive.

### T13 — Home: Skills + Timeline preview + Learning + Contact CTA
- **Spec:** FR-5.5–5.8
- **Phụ thuộc:** T12
- **Files:** `app/page.tsx`
- **Hoàn thành khi:** Skills 5 nhóm theo CV, tĩnh (thay ticker); timeline preview 2–3 mốc gần nhất + link `/timeline`; Learning compact từ dữ liệu `learning`; Contact CTA là CTA chính duy nhất ở cuối trang; thứ tự mục đúng FR-5.
- **Kiểm chứng:** đối chiếu Skills với Phụ lục A; xem responsive.

### T14 — Projects list
- **Spec:** FR-6; AC-9
- **Phụ thuộc:** T08, T09, T10 (độc lập với Home)
- **Files:** `app/projects/page.tsx`
- **Hoàn thành khi:** intro ngắn (không còn copy nội bộ); filter chip (Featured / Identity / Platform / Internal Tools) hoạt động hoặc nếu dữ liệu không đủ phân loại thì ghi rõ trong báo cáo để PM quyết, không tự bỏ; card: title, tagline, tech, 2–3 metrics có nhãn đọc được, link case study, link live nếu có; lưới 1/2/2–3 cột; Face Verification ở khối "Concept" tách biệt; CTA Contact.
- **Kiểm chứng:** xem responsive; chip lọc đúng.

### T15 — Project detail
- **Spec:** FR-7; AC-10
- **Phụ thuộc:** T08, T09, T10 (độc lập với Home)
- **Files:** `app/projects/[slug]/page.tsx` (có thể thêm component phụ trong `app/components/project/`)
- **Hoàn thành khi:** header (tên, vai trò, stack, snapshot, link live/deeplink); sticky anchor nav 6 mục (mobile: cuộn ngang hoặc dropdown) có scroll-spy hoặc ít nhất anchor đúng; narrative dạng bài đọc, độ rộng dòng dễ đọc; bỏ "Highlights" giữ chỗ; metrics có nhãn đọc được (map key → nhãn, không hiển thị camelCase thô); Related projects; back-link `/projects`; Contact CTA; slug sai → not-found đẹp có link quay lại. "Learnings"/"Next Iteration" chỉ render khi có dữ liệu.
- **Kiểm chứng:** mở đủ 5 slug và 1 slug sai; thử anchor trên mobile.

### T16 — Timeline
- **Spec:** FR-8, D2; AC-11
- **Phụ thuộc:** T08, T09, T10 (độc lập với Home)
- **Files:** `app/timeline/page.tsx`
- **Hoàn thành khi:** intro ngắn không copy nội bộ; mốc mới → cũ, một cột trên mobile; mỗi mốc: thời gian, tiêu đề, nhãn vai trò/công ty, 2–3 kết quả từ CV, link case study liên quan nếu có; không còn chip `slug`; khối Education (UIT 2018–2023); Contact CTA; reveal theo block, không animate từng chữ.
- **Kiểm chứng:** đối chiếu với Phụ lục A; xem responsive.

### T17 — Contact
- **Spec:** FR-9; AC-12
- **Phụ thuộc:** T02, T08, T09, T10 (độc lập với Home)
- **Files:** `app/contact/page.tsx`
- **Hoàn thành khi:** intro ngắn; Email/LinkedIn/GitHub hoạt động (mailto, mở tab mới an toàn `rel="noreferrer"`); Download Resume tải file thật; availability đọc từ dữ liệu; bỏ khối "Why this portfolio works" và "Portfolio handoff"; không có số điện thoại; nhãn vai trò khớp Home.
- **Kiểm chứng:** bấm từng link; nút resume trả PDF; xem responsive.

## Nhóm 3 — Dữ liệu cần xác nhận

### T18 — Đồng bộ dữ liệu case study theo D6  **[BỊ CHẶN — chờ user trả lời]**
- **Spec:** D6; AC-16
- **Phụ thuộc:** câu trả lời của user cho các điểm sau:
  1. Hung Hau House dùng MSSQL hay MySQL?
  2. myU có thêm Flutter và Edge.js vào tech không?
  3. Các điểm khác trong CV (Next.js 16, React 19, Socket.IO, AWS S3) có ghi vào Hung Hau House không?
- **Files:** `app/lib/caseStudies.ts`, và `Docs/guide/Phase3/phase3_case_studies.json` nếu trường tương ứng nằm ở đó.
- **Hoàn thành khi:** chỉ sửa đúng các mục user xác nhận; MyU ID và Events giữ nguyên.
- **Kiểm chứng:** diff chỉ chứa các mục đã xác nhận.

## Nhóm 4 — Hoàn thiện

### T19 — Dọn dẹp & rà copy
- **Spec:** FR-12; AC-13
- **Phụ thuộc:** T11–T17
- **Files:** toàn bộ `app/`; `app/layout.tsx` (cập nhật `metadata.title`/`description` theo D1)
- **Hoàn thành khi:** `grep -rniE "phase [0-9]|draft|handoff|source of truth|content bundle|reveal-on-scroll|glass-card|ticker|pulseGlow" app` không còn kết quả trên giao diện công khai; không còn emoji-icon; không CSS/keyframe/class thừa; không import thừa.
- **Kiểm chứng:** chạy grep trên; `tsc --noEmit`; `npm run build`.

### T20 — Tự kiểm tra tổng thể
- **Spec:** NFR; AC-1…AC-15
- **Phụ thuộc:** T19 (và T18 nếu đã mở)
- **Làm:** `npm run build` + `tsc --noEmit`; chụp màn hình 5 route × 4 độ rộng (360 / 768 / 1024 / 1440) × 2 theme; thử bàn phím và reduced-motion; kiểm cuộn ngang; ghi lại bảng tương phản.
- **Hoàn thành khi:** báo cáo PM nêu từng AC đã đạt / chưa đạt / chưa kiểm được kèm lý do. Bước này **không thay** `/validate` (reviewer + qa độc lập).

---

## Ghi chú thực thi (cần user đồng ý khi `/implement`)

- Mặc định tôi tự làm tuần tự: T01 → … → T20.
- **Đề xuất song song hoá** theo PM charter: sau khi T06–T10 xong, giao T14, T15, T16, T17 cho 4 `dev` chạy song song, mỗi `dev` một git worktree riêng, trong khi tôi làm chuỗi Home (T11→T13). Chúng chỉ sửa route riêng, không chung file. Điều kiện của charter (tasks đã duyệt, ≥ 2 task độc lập, không chung file) thoả khi bạn duyệt. Tôi sẽ hỏi lại trước khi bật subagent.
- Blast radius của từng task sẽ được báo trước khi sửa code hiện có (grep tham chiếu), đặc biệt T03 (xoá class/keyframe cũ), T08 (schema JSON) và T19.
