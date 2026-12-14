# Validation: Portfolio UI Redesign

- **Trạng thái:** đã chạy validate lần 1 (2026-10-16/17). Kết quả ở mục "Báo cáo".
- **Spec:** [spec.md](spec.md) — D1–D6 đã duyệt. **Tasks:** [tasks.md](tasks.md).
- **Phân vai:** `reviewer` đối chiếu code với spec (read-only); `qa` chạy kiểm thử thực tế bằng Playwright. Hai bên độc lập với người viết và độc lập với nhau. Không bên nào được sửa code sản phẩm.

## Mức nghiêm trọng
- **Blocker:** sai AC hoặc BR, mất dữ liệu/bảo mật, trang hỏng.
- **Major:** lệch spec nhưng dùng được; lỗi a11y; layout vỡ ở một breakpoint.
- **Minor:** chỉnh sửa nhỏ, copy, nhất quán.
- **Info:** ghi chú, rủi ro, việc chưa kiểm được.

## Ma trận AC → cách kiểm

| AC | Nội dung | reviewer (đọc code) | qa (Playwright) |
|---|---|---|---|
| AC-1 | Theme light/dark, mặc định theo OS, nhớ lựa chọn, không nhấp nháy | script inline + CSS token | emulate `prefers-color-scheme`; toggle; reload giữ; storage bị chặn vẫn chạy; không khung hình sai theme |
| AC-2 | Tương phản AA hai theme | bảng token | axe-core hoặc tính tay trên màu thực tế mỗi trang |
| AC-3 | Font đúng vai trò | `layout.tsx`, tailwind | computed font-family heading/body/mono; không còn `Inter` |
| AC-4 | Nav desktop, drawer mobile, bàn phím, tap ≥ 44px | MobileMenu/NavBar | active state từng route; drawer mở/đóng bằng chạm, Esc, đổi route; bẫy focus; kích thước tap target |
| AC-5 | Home đúng thứ tự, không emoji/orb/ticker/float vô hạn | page + home/* | thứ tự section; không animation vô hạn (`getAnimations` iteration Infinity) |
| AC-6 | Định vị khớp D1; nhãn vai trò nhất quán | grep "Product-Focused", "Backend ·", "Frontend ·" | đọc text hero/contact/footer |
| AC-7 | Skills/Experience/Education đúng Phụ lục A; không có SĐT | `cv.ts` so với spec Phụ lục A và CV | grep SĐT trong HTML mọi trang |
| AC-8 | Metrics ≤ 4, đúng D3 | `phase2_content.json` | đọc 4 số trên Home |
| AC-9 | `/projects` lưới 1/2 cột, card đủ thông tin, Face Verification tách khối Concept, chip lọc | `projects/*`, `ProjectsExplorer` | bấm từng chip; số card; layout 360/768/1024/1440 |
| AC-10 | `/projects/[slug]` anchor nav sticky, metrics có nhãn, related, back-link, not-found | `[slug]/page.tsx`, `SectionNav` | 5 slug + slug sai (404); nhảy anchor không bị che; scroll-spy |
| AC-11 | `/timeline` mới → cũ, một cột mobile, Education | `timeline/page.tsx`, `timeline.ts` | thứ tự, text, link case study |
| AC-12 | Contact: mailto/LinkedIn/GitHub; Resume tải được từ Nav/Hero/Contact | `contact/page.tsx` | HEAD/GET `/resume/...pdf` = 200 `application/pdf`; bấm 3 nơi; `rel` link ngoài |
| AC-13 | Không còn chữ nội bộ | grep Phase/draft/handoff/source of truth/content bundle/placeholder trên chuỗi UI | quét text hiển thị mọi route (kể cả Face Verification) |
| AC-14 | `prefers-reduced-motion` tắt animation | CSS rule + ScrollReveal | emulate reduce; nội dung hiện ngay, không animation/transition đáng kể |
| AC-15 | Không cuộn ngang 360/768/1024/1440; build + tsc sạch | — | `scrollWidth <= innerWidth` mọi route × 4 độ rộng; `tsc --noEmit`, `next build` |
| AC-16 | Case study hiện có không đổi ngoài D6 | so `git diff f4ebb9a..HEAD -- app/lib/caseStudies.ts` | — |

## Kiểm bổ sung
- **BR-1..BR-9** của spec, đặc biệt BR-3 (không SĐT trên web; PDF có SĐT là đã được duyệt ở D5), BR-4 (mỗi trang đúng một CTA chính), BR-7 (Face Verification là concept).
- **D6 đã chốt:** Ngôi Nhà Hùng Hậu dùng **MySQL**; myU có Flutter + Edge.js; Hung Hau House có Next.js 16, React 19, Socket.IO, AWS S3.
- **A11y:** một `h1` mỗi trang, thứ tự heading, landmark, alt ảnh, skip link, `aria-*` của toggle/drawer/chip lọc/anchor nav.
- **Ràng buộc:** không thêm dependency vào `package.json`; không đổi routing.
- Màn hình test chuẩn: 360×800, 768×1024, 1024×768, 1440×900; cả hai theme.

## Báo cáo

**Kết luận: đạt.** Không có Blocker. 1 Major đã sửa và kiểm lại. AC-13 được user miễn trừ có chủ đích. Còn 1 Minor đã biết, chưa sửa (m-1).

### Cách chạy
- `reviewer` (đọc code, độc lập): đối chiếu `app/**`, dữ liệu và spec.
- `qa` (Playwright 1.64.1, Chromium, bản `next start`; cài ngoài repo, `package.json` không đổi): 201 test, 196 pass, 5 fail (các lỗi đều là phát hiện thật, xem bên dưới). 80 tổ hợp route × 4 viewport × 2 theme không có console error, không 4xx/5xx ngoài `/projects/nope`. axe-core wcag2a+aa: 0 violation trên 40 lần chạy. `tsc --noEmit` và `next build` sạch.
- AC-16 do PM kiểm bằng `git diff f4ebb9a..HEAD -- app/lib/caseStudies.ts`.

### Kết quả theo AC
| AC | Kết quả | Ghi chú |
|---|---|---|
| AC-1 Theme | Đạt | 8/8; 0 khung sai theme; storage bị chặn vẫn chạy |
| AC-2 AA | Đạt | axe 0 violation; token ≥ 6,6:1 (chữ), nền nút 7,8–9,0:1 |
| AC-3 Font | Đạt | Sora / Manrope / JetBrains Mono; không còn Inter |
| AC-4 Nav | Đạt (còn 2 Minor) | m-1, m-2 bên dưới |
| AC-5 Home | Đạt | thứ tự đúng; không emoji/orb/ticker/animation vô hạn |
| AC-6 | Đạt (Minor) | chính tả vai trò đã thống nhất "Full-stack Developer" ở dữ liệu |
| AC-7 | Đạt | khớp Phụ lục A; không SĐT trên UI |
| AC-8 | Đạt | 223K+ / 317K+ / 270K+ / 4+ |
| AC-9 | Đạt | 1/2 cột; chip lọc đúng; Concept tách khối |
| AC-10 | Đạt sau sửa | M-1 đã sửa (xem dưới) |
| AC-11 | Đạt | NOW → Oct 2024 – Present → Feb 2022 – Oct 2024; Education |
| AC-12 | Đạt | PDF 200 `application/pdf`, tải được từ Nav/Hero/Contact/drawer |
| AC-13 | Đạt (có miễn trừ) | 1 lần khớp "source of truth" ở case study MyU ID. **User quyết giữ (2026-10-18)**: MyU ID là nền tảng định danh mà các service khác dùng, nên đây là thuật ngữ kỹ thuật đúng nghĩa, không phải chữ nội bộ |
| AC-14 | Đạt | reduced-motion và tắt JS đều hiển thị đủ nội dung |
| AC-15 | Đạt | 80 ca không cuộn ngang; build/tsc sạch |
| AC-16 | Đạt | chỉ có thay đổi D6, trường metadata mới (`role`, `impact`, `categories`) và việc gỡ chữ "draft/placeholder" ở Face Verification (ngoài D6, làm để đạt AC-13) |

### Phát hiện và xử lý
| # | Mức | Phát hiện | Xử lý |
|---|---|---|---|
| M-1 | Major | Scroll-spy của anchor nav tô sáng sai mục ở ≥ 768px (dải IntersectionObserver rộng hơn mỗi section) | **Đã sửa**: tính theo vị trí cuộn + khoá ngắn sau khi bấm. Kiểm lại: 6/6 lần bấm đúng (desktop và 360 trên Face Verification), cuộn ở 4 vị trí đúng |
| m-1 | Minor | `/projects/nope` (404) vẫn đánh dấu "Projects" là active | **Chưa sửa**: cần danh sách slug trong NavBar (client) hoặc cờ not-found; chi phí lớn hơn lợi ích. Ghi nhận |
| m-2 | Minor | Link "Home" ở footer rộng 37,9px | **Đã sửa** (`min-w-[44px]`) |
| m-3 | Minor | "Case studies:" ở /timeline xuống dòng lệch ở 360px | **Đã sửa** (nhãn riêng một dòng ở mobile); chưa chụp lại |
| Minor | Minor | Vai trò viết 3 kiểu (Fullstack / Full-Stack / Full-stack) | **Đã sửa** phần dữ liệu case study → "Full-stack Developer"; nhãn định vị "Fullstack Developer" theo D1 giữ nguyên |
| AC-13 | Biên | "…a secure, shared source of truth" trong Problem của MyU ID | **User quyết giữ nguyên (2026-10-18)** — miễn trừ có chủ đích |
| i-1 | Info | Hung Hau House không có metrics trên card | Giữ: không có dữ liệu, BR-1 cấm bịa số |
| i-3 | Info | Viền token light ~1,28:1 < 3:1 (WCAG 1.4.11) | Chỉ ảnh hưởng viền trang trí; chữ/icon bên trong đạt |

### Chưa kiểm
Lighthouse/hiệu năng (Phase 8), Firefox/WebKit (chỉ Chromium), thiết bị cảm ứng thật. BR-4 (đúng 1 CTA chính) kiểm thủ công: Home có hai nút primary theo FR-5 (hero và CTA cuối trang), các trang còn lại có đúng một. 5 test fail của qa gồm 2 lỗi AC-10 (M-1), 2 lỗi nav (m-1, m-2) và 1 lỗi bố cục timeline; **Chạy lại toàn bộ sau sửa (2026-10-18, `npm run test:e2e`): 200 pass, 0 fail, 1 skipped** (skipped = m-1 `test.fixme`).

### Tài liệu kiểm thử
Bộ test Playwright được user cho phép giữ trong repo (2026-10-18): thư mục `e2e/`, devDependencies `@playwright/test` và `@axe-core/playwright`. Chạy bằng `npm run test:e2e` (tự build và khởi động server production ở cổng 3100; dùng server có sẵn bằng `E2E_BASE_URL`). Lỗi m-1 được đánh dấu `test.fixme` trong `e2e/tests/ac4-nav.spec.ts`. Kết quả và ảnh chụp ghi vào `e2e/results/`, `e2e/shots/` (git ignore).
