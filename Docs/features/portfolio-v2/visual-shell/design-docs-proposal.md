# Đề xuất cập nhật tài liệu thiết kế (FR-10 / task T8)

- **Trạng thái:** ĐÃ DUYỆT (2026-12-13). Đang triển khai trên nhánh `feat/v2-visual-shell`.
- **Căn cứ:** D1 (hướng A · Engineering Blueprint), spec L1 FR-1 → FR-3, FR-9.

## 1. `Docs/guide/Phase5/visual-direction.md`

| Mục | Trước | Sau |
|---|---|---|
| Design Intent — Tone | Premium, calm, confident. | Precise, inventive, confident — "engineering notebook": như bản vẽ kỹ thuật của một người làm hệ thống cẩn thận. |
| Design Intent — Personality | Engineering-first, không phô trương. | Engineering-first; sáng tạo qua **cách trình bày bằng chứng** (sơ đồ, chú thích, số đo), không qua trang trí. |
| Experience goal | Người xem nắm được năng lực trong 30–60 giây đầu. | Giữ nguyên, thêm: hiring manager remote thấy ngay vai trò, múi giờ, 3–4 bằng chứng định lượng. |
| Visual Principles | 4 nguyên tắc (typography dẫn dắt, whitespace, màu tiết chế, motion phục vụ hierarchy) | Giữ 4 nguyên tắc, thêm: (5) **Sơ đồ là hình minh hoạ chính** — thay ảnh trang trí bằng sơ đồ luồng thật của dự án; (6) **Viền mảnh, góc vuông, lưới giấy** là ngôn ngữ hình khối; (7) **Nhãn kiểu bản vẽ** (mono, "FIG. 0n —") cho hero và section chính. |
| Style References | Apple, Linear, Vercel | Engineering notebook / bản vẽ kỹ thuật (hướng chính); Apple, Linear, Vercel giữ làm tham chiếu về sự tiết chế. |
| Content-first Rules | Tránh icon trang trí; tránh card noise và gradient đậm | Giữ nguyên, thêm: không dùng ảnh stock; ảnh người chỉ là ảnh chân dung thật, đặt nhỏ (D7). |
| UI Tone by Section | Home ấn tượng nhưng điềm tĩnh… | Home: hero là sơ đồ một hệ thống thật; Projects: danh sách đánh số như mục lục bản vẽ; Project detail: đọc dài, ít hiệu ứng; Contact: ngắn, nêu rõ múi giờ. |

## 2. `Docs/guide/Phase5/design-system.md`

| Mục | Trước | Sau |
|---|---|---|
| 2) Theme Tokens — Light | bg `#F7F7F4`, surface `#FFFFFF`, text `#141413`/`#4B4B45`, border `#DCDCD4`, accent `#0E4A86` | Light "paper": bg `#F4F1EA`, surface `#FBFAF6`, surface-2 `#E9E4D8`, fg `#1C1B19`, muted `#45433E`, subtle `#5F5C55`, line = fg, grid = fg 5%, accent `#B23A0B`, accent-soft `#FFF1E6`, on-accent `#FFFFFF` |
| 2) Theme Tokens — Dark | bg `#0E1116`, surface `#141922`, text `#F3F5F7`/`#A9B2BF`, border `#2A3342`, accent `#66A9FF` | Dark "blueprint": bg `#0E1A2B`, surface `#13233A`, surface-2 `#1A2E4A`, fg `#E9EEF5`, muted `#B4C0D1`, subtle `#93A1B6`, line = fg 60%, grid = fg 6%, accent `#FF9A5C`, accent-soft `#2A2420`, on-accent `#0E1A2B` |
| 3) Typography | Sora / Manrope / JetBrains Mono | Space Grotesk (tiêu đề) / Inter (thân) / JetBrains Mono (nhãn, số liệu, chú thích); giữ thang chữ |
| 5) Radius & Elevation | Radius 8, 12, 16, 24; bóng nhẹ cho card | Radius **0** cho button, card, chip (ngoại lệ: chấm trạng thái, ảnh chân dung tròn); không dùng bóng — phân lớp bằng viền 1–1,5px và nền giấy/surface |
| 6) Component Baseline | Buttons Primary/Secondary/Ghost; Cards…; sticky top bar + mobile drawer | Giữ danh sách; thêm **Figure** (khung sơ đồ có nhãn "FIG." và chú thích mono) và **DrawIn** (đường nối vẽ dần một lần) |
| 7) Accessibility Baseline | AA, focus ring, touch ≥ 44px | Giữ nguyên, thêm: viền dùng để phân biệt vùng phải ≥ 3:1 với nền |

## 3. `Docs/guide/Phase5/motion-spec.md`

| Mục | Trước | Sau |
|---|---|---|
| Allowed Patterns | Fade in; slide up 8–16px; hover elevation nhẹ; page transition nhẹ | Giữ fade, slide up, page transition. **Bỏ** hover elevation (hướng A không dùng bóng) → thay bằng đổi màu viền/nền. **Thêm** draw-in: đường nối và khung sơ đồ vẽ dần một lần khi vào viewport (≤ 600 ms tổng), rồi đứng yên |
| Avoid | Parallax nặng; 3D; stagger dài | Giữ, thêm: không animation lặp vô hạn; không typewriter cho tiêu đề |

## 4. `Docs/guide/File 2 - Portfolio Requirement Specification v1 (Agentic AI).md` — mục "Visual Direction" (dòng ~271–284)

| Trước | Sau |
|---|---|
| Inspiration: Apple, Linear, Vercel · Principles: Minimal, Premium, Engineering-focused | Inspiration: **engineering notebook / technical blueprint**; Apple, Linear, Vercel cho sự tiết chế · Principles: Precise, Inventive, Engineering-focused · Ghi chú: "Updated 2026-12 for Portfolio v2 (remote full-stack); see `Docs/features/portfolio-v2/`." |

**Không đổi:** `Phase5/responsive-rules.md` (breakpoint, container, quy tắc trang vẫn đúng); Phase 4 (IA) — việc đổi route `/timeline` thuộc lát L4 và sẽ có đề xuất riêng.
