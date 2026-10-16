# Validation: Portfolio UI Redesign

- **Trạng thái:** kế hoạch kiểm chứng (2026-10-16). Báo cáo kết quả được ghi ở mục "Báo cáo" bên dưới sau khi chạy.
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
(chưa có)
