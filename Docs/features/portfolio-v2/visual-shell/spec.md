# Lát L1 — `visual-shell`: bản sắc thị giác mới và khung site

- **Trạng thái:** ĐÃ DUYỆT (2026-12-13). Ảnh chân dung thật user gửi sau (D7) — không chặn lát này.
- **Spec mẹ:** [../spec.md](../spec.md) — dẫn chiếu BR-1…BR-8, D1–D7 (không chép lại).
- **Mẫu thị giác gốc:** bảng **A · Engineering Blueprint** trên canvas https://claude.ai/artifact/QJF112WyzdP3rmArsKhm5V
- **Phụ thuộc:** không (lát đầu tiên). Các lát L2–L5 dựng trên token và primitive của lát này.

## Goal

Mọi trang hiện có mặc bản sắc **Engineering Blueprint** (D1): giấy kẻ ô, đường viền mảnh sắc, chữ mono chú thích, một màu nhấn cam; có bản dark "blueprint" xanh đậm. Khung site (header, nav, drawer, footer, 404, metadata chia sẻ link) đổi theo, mà không cần chờ các lát nội dung.

## Business Context

- Hướng A được chọn vì vừa sáng tạo vừa giữ hình ảnh kỹ sư cẩn thận, hợp hiring manager remote (spec mẹ, D1).
- Link portfolio thường được dán vào form ứng tuyển, LinkedIn hay Slack. v1 chưa có Open Graph nên khi chia sẻ link không có ảnh xem trước. Đây là chỗ mất điểm rẻ nhất cần sửa.
- v1 còn lỗi m-1: trang 404 vẫn tô sáng "Projects" trên nav; site chưa có trang 404 chung.

## User Stories

- **US-1** Là hiring manager, khi mở bất kỳ trang nào tôi thấy một giao diện nhất quán, có cá tính và dễ đọc ở cả light lẫn dark.
- **US-2** Là người xem trên điện thoại, tôi điều hướng được bằng drawer như v1, chạm thoải mái.
- **US-3** Là recruiter dán link vào Slack/LinkedIn, tôi thấy ảnh xem trước có tên, vai trò và "remote · GMT+7".
- **US-4** Là người gõ sai URL, tôi thấy trang 404 rõ ràng có đường quay lại, và nav không tô sáng mục nào.
- **US-5** Là người nhạy cảm với chuyển động, tôi không bị hiệu ứng làm phiền.

## Functional Requirements

**FR-1 Token màu.** Thay token v1 trong `app/globals.css` (giữ cơ chế: kênh RGB, `prefers-color-scheme` + `data-theme`, script chống nhấp nháy, toggle). Bảng màu đã kiểm AA:

| Token | Light "paper" | Dark "blueprint" |
|---|---|---|
| bg | `#F4F1EA` | `#0E1A2B` |
| surface | `#FBFAF6` | `#13233A` |
| surface-2 | `#E9E4D8` | `#1A2E4A` |
| fg (mực) | `#1C1B19` | `#E9EEF5` |
| muted | `#45433E` | `#B4C0D1` |
| subtle (chú thích) | `#5F5C55` | `#93A1B6` |
| line (viền mạnh) | = fg | = fg ở 60% |
| grid (ô giấy) | fg ở 5% | fg ở 6% |
| accent | `#B23A0B` | `#FF9A5C` |
| accent-soft | `#FFF1E6` | `#2A2420` |
| on-accent | `#FFFFFF` | `#0E1A2B` |

Tương phản đo được: chữ/nền ≥ 13,5:1; muted ≥ 8,5:1; subtle ≥ 5,9:1; accent trên nền ≥ 5,3:1; chữ trên nền accent ≥ 6:1. Màu cam của bản phác (`#C2410C`, 4,59:1 trên giấy) được chốt sậm hơn để có dư địa AA.

**FR-2 Chữ.** Space Grotesk (tiêu đề), Inter (thân), JetBrains Mono (nhãn, số liệu, chú thích kiểu bản vẽ), nạp bằng `next/font` (không thêm dependency). Giữ thang chữ v1, chỉnh tracking cho Space Grotesk.

**FR-3 Ngôn ngữ thị giác và primitive.**
- Nền giấy kẻ ô 32px (CSS gradient, không ảnh).
- Góc vuông (radius 0) cho button, card, chip; viền 1–1,5px màu `line`.
- Nhãn kiểu bản vẽ: mono, chữ hoa, có tiền tố "FIG. 0n —" cho hero và section chính.
- Restyle `Button`, `Card`, `Chip`, `SectionHeader`, `Section` theo ngôn ngữ trên. Giữ API hiện có để các trang v1 không phải sửa. Focus ring vẫn luôn thấy, tap target ≥ 44px.

**FR-4 Header.** Monogram "LHT" khung vuông và tên (link về `/`); nav: **Work** (`/projects`), **Experience** (`/timeline`), **Contact** (`/contact`); nhãn "Remote · GMT+7" (D2); theme toggle; nút CV.
- Bỏ link "Home" riêng vì brand đã về `/`.
- Mục **How I work** sẽ do L4 thêm khi có trang; L4 cũng đổi `/timeline` thành route mới có redirect.
- Active state đúng route; trên trang 404 không mục nào active (sửa m-1 của v1).

**FR-5 Drawer mobile.** Giữ hành vi v1 (portal, Esc, đổi route, bẫy focus, khoá cuộn, trả focus), restyle theo FR-3, cùng bộ link như FR-4.

**FR-6 Footer.** Restyle theo FR-3: brand, nav, Email/LinkedIn/GitHub, nhãn remote, ©. Không có số điện thoại.

**FR-7 Trang 404 chung.** Thêm `app/not-found.tsx` theo phong cách mới (nhãn "FIG. 404", thông điệp ngắn, link về Home và Work). Restyle `app/projects/[slug]/not-found.tsx` cho khớp.

**FR-8 Metadata và Open Graph.**
- Title template `%s | Le Hoang Thien`, mặc định `Le Hoang Thien — Full-stack Developer (Remote, GMT+7)`.
- Description theo summary của CV mới.
- Ảnh OG/Twitter 1200×630 sinh bằng `next/og` (có sẵn trong Next 14, không thêm dependency): tên, vai trò, "Remote · GMT+7", nền giấy kẻ ô.
- Ảnh chân dung chỉ đưa vào khi user đã gửi ảnh thật (D7). Chưa có ảnh thì không dùng ảnh.
- `metadataBase` đọc từ biến môi trường site URL. Thiếu biến thì dùng mặc định cục bộ và ghi rõ trong README/AGENTS.md (chưa có domain; triển khai nằm ngoài phạm vi).

**FR-9 Motion.** Giữ reveal theo cuộn và fade route của v1 (CSS, không phụ thuộc rAF). Thêm một hiệu ứng **"draw-in"** cho đường nối và khối sơ đồ: viền vẽ dần rồi đứng yên, chạy một lần khi vào viewport. L1 cung cấp sẵn utility; L3 dùng cho sơ đồ hero. Không animation vô hạn. `prefers-reduced-motion` tắt hết; tắt JS vẫn hiện đầy đủ.

**FR-10 Đồng bộ tài liệu thiết kế (D1).** Trình diff rồi chỉ áp dụng khi user duyệt cho:
- `Docs/guide/Phase5/visual-direction.md` và `Docs/guide/Phase5/design-system.md`: token, font, radius, nguyên tắc.
- `Docs/guide/Phase5/motion-spec.md`: thêm draw-in.
- Mục "Visual Direction" của `Docs/guide/File 2…`: thêm "Engineering Blueprint", giữ Apple/Linear/Vercel làm tham chiếu về sự tiết chế.

## Business Rules

Dẫn chiếu spec mẹ: BR-2 (không SĐT), BR-3 (tiếng Anh, không chữ nội bộ), BR-5 (không thêm dependency), BR-6 (AA, reduced motion, không JS), BR-7 (e2e xanh). Riêng lát này:

- **L1-BR-1** Chỉ đổi giao diện và khung; không đổi nội dung các trang (Home, case study, timeline, contact). Nội dung là việc của L2–L5.
- **L1-BR-2** Test e2e đang khẳng định thiết kế v1 (màu nền nhận diện theme, font Sora/Manrope, nhãn nav "Home/Projects/Timeline") phải được cập nhật theo spec này. Đây là thay đổi do spec đổi, không phải sửa test cho xanh. Mỗi test đổi được liệt kê trong tasks.md và validation.md.

## Permissions

Site tĩnh công khai; không đăng nhập. Lựa chọn theme lưu ở localStorage như v1.

## Integrations

`next/font/google` (Space Grotesk, Inter, JetBrains Mono); `next/og` để sinh ảnh OG. Không có dịch vụ ngoài mới.

## Non Functional Requirements

- AA ở cả hai theme (axe-core 0 violation như v1). Viền trang trí nên ≥ 3:1 với nền nếu dùng để phân biệt vùng, vì hướng A dựa nhiều vào viền (khắc phục i-3 của v1).
- Không cuộn ngang ở 360 / 768 / 1024 / 1440 trên mọi route hiện có.
- Không layout shift lớn do font; nền kẻ ô bằng CSS, không thêm ảnh nặng.
- First Load JS chung không tăng quá 10 kB so với v1 (đo bằng `next build`).

## Acceptance Criteria

- **AC-1 Theme và token.** Light "paper" và dark "blueprint" đúng bảng FR-1 trên mọi route; toggle, mặc định theo OS, lưu lựa chọn, không nhấp nháy như v1; axe 0 violation ở cả hai theme.
- **AC-2 Ngôn ngữ thị giác.** Đúng font FR-2; nền kẻ ô; button/card/chip góc vuông có viền; nhãn mono kiểu bản vẽ. Mọi route v1 render không tràn ngang ở 4 độ rộng, không mất nội dung so với v1.
- **AC-3 Header, nav, drawer, footer.**
  - Có đủ thành phần FR-4 và FR-6.
  - `aria-current` đúng: Work cho `/projects` và `/projects/*` hợp lệ, Experience cho `/timeline`, Contact cho `/contact`. Home và trang 404 không có mục nào active.
  - Drawer giữ đủ hành vi v1. Tap target ≥ 44px.
- **AC-4 Trang 404.** URL không tồn tại (gồm `/projects/<slug sai>`) trả 404 với trang mới, có link về Home và Work, nav không active.
- **AC-5 Metadata và Open Graph.**
  - Mỗi route có `<title>` theo template.
  - Có `og:title`, `og:description`, `og:image` (1200×630, trả `image/png`) và `twitter:card` = `summary_large_image`.
  - Ảnh OG có tên, vai trò, "Remote · GMT+7"; không có số điện thoại.
- **AC-6 Motion.** Draw-in chạy một lần khi vào viewport, không lặp vô hạn. Với `reduced-motion: reduce` không có animation hay transition đáng kể. Tắt JS vẫn thấy đầy đủ nội dung.
- **AC-7 Chất lượng giao.**
  - `npm run test:e2e` xanh, chỉ cho phép `test.fixme` đã ghi lý do; test v1 được cập nhật theo L1-BR-2.
  - `tsc --noEmit` và `npm run build` sạch; First Load JS chung tăng ≤ 10 kB.
  - Diff tài liệu Phase 5 và File 2 đã được user duyệt và áp dụng.

## Out Of Scope

- Nội dung mới của Home, case study, experience, how I work, contact (L2–L5).
- Thay avatar bằng ảnh thật trên trang (L3 và L5 làm khi có ảnh, D7).
- Đổi route `/timeline` (L4).
- Triển khai hosting và domain thật.
- Sơ đồ hero cụ thể: L1 chỉ cung cấp utility draw-in, L3 vẽ sơ đồ.

## Phạm vi ảnh hưởng dự kiến

- **Sửa:** `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `app/components/{NavBar,MobileMenu,Footer,ThemeToggle,navigation}.ts(x)`, `app/components/ui/*`, `app/projects/[slug]/not-found.tsx`.
- **Thêm:** `app/not-found.tsx`, ảnh OG (`app/opengraph-image.tsx` hoặc tương đương), utility draw-in.
- **Test bị ảnh hưởng:**
  - `e2e/tests/helpers.ts` và `ac1-theme.spec.ts`: nhận diện theme qua màu nền v1.
  - `ac3-fonts.spec.ts`: font v1.
  - `ac4-nav.spec.ts`: nhãn "Home/Projects/Timeline", fixme m-1 sẽ được bật lại.
  - `motion-a11y.spec.ts`: màu nền dark v1.
  - `content.spec.ts`: thứ tự và nhãn v1, chỉ những chỗ phụ thuộc giao diện.
- **Không đụng:** `app/lib/*` (dữ liệu), nội dung trang, `package.json`.
