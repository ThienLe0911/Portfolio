# Validation — L5 `hire-me`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15). Triển khai trên nhánh `feat/v2-hire-me`.
- **Công cụ:** Playwright + axe-core trong `e2e/` (theo AGENTS.md). Test mới viết ở `e2e/tests/v2-l5-hire-me.spec.ts`. Mã ca `V-<AC>.<n>`. Ca không tự động hoá được ghi **kiểm tay** kèm bước làm.
- **Môi trường chuẩn:** `next start` (production) ở cổng 3100; viewport 360×800, 768×1024, 1024×768, 1440×900; theme light và dark.
- **Copy chuẩn:** spec FR-4 và FR-6 (đã duyệt). Test so đúng chuỗi.
- **PDF cũ:** sha256 `5b1175f0efb0e211faa3921a920383733bc5dc5c5cdd2548f5ff5e7431fddfd9`, 135 107 byte.

## AC-1 — Cấu trúc

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-1.1 | `/contact` ở 1440 | HTTP 200. Đúng 1 `h1` = "Hiring for a remote team? Let's talk.", eyebrow "Contact", câu dẫn đúng FR-6. Các `h2` theo thứ tự: "Working with me" → "Get in touch" → "What to include" |
| V-1.2 | `/contact` ở 1440 | Hai cột: "Working with me" ở cột trái, "Get in touch" ở cột phải (left của "Get in touch" lớn hơn ít nhất 1/3 bề rộng nội dung) |
| V-1.3 (biên) | `/contact` ở 360 | Một cột, thứ tự trên → dưới: h1 → "Working with me" → "Get in touch" → "What to include"; cùng lề trái |

## AC-2 — Working with me

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-2.1 | `dl` trong khối "Working with me" | Đúng 5 cặp `dt`/`dd` theo thứ tự: Based in = "Ho Chi Minh City, Vietnam"; Timezone = "GMT+7 (UTC+7)"; Open to = "Remote · full-time"; Working style chứa "Async-first" và link "How I work" → `/timeline#how-i-work`; Resume = "Updated Dec 2026 · PDF" |
| V-2.2 | So với Home title-block | Giá trị Based in và Open to trùng hệt Home; Timezone của Home ("GMT+7") là tiền tố của giá trị Contact |
| V-2.3 | Bấm link "How I work" | Tới `/timeline#how-i-work`; tiêu đề "How I work" trong khung nhìn, không bị header che |
| V-2.4 (sai) | Toàn bộ chữ của `/contact` | Không có "overlap", "working hours", giờ dạng `\d{1,2}(:\d{2})?\s?(am|pm)` hay `\d{1,2}:\d{2}`. Không có "contract" (L5-D5) |

## AC-3 — Kênh liên hệ và CTA

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-3.1 | `[data-ui=button]` trong `#content` | Đúng 1 nút `data-variant="primary"`: "Send an email", href `mailto:lehollo09112000@gmail.com`. "Download Resume" có `data-variant` khác primary, có thuộc tính `download`, href `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` |
| V-3.2 | Danh sách kênh | 3 link: Email → `mailto:lehollo09112000@gmail.com`; LinkedIn → `https://www.linkedin.com/in/thien-le-hoang-074313208/`; GitHub → `https://github.com/ThienLe0911`. Link ngoài có `target=_blank` và `rel` chứa `noreferrer` |
| V-3.3 | Meta CV dưới nút | Có chuỗi "PDF · {n} pages · Updated Dec 2026" với `{n}` = `resumeMeta.pages`. Có dòng trạng thái "Open to remote full-time roles"; không còn "Available for work" |
| V-3.4 (biên) | Nút và link kênh ở 360 | Cao ≥ 44 px; chữ không tràn khỏi khung (email dài xuống dòng được) |

## AC-4 — What to include

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-4.1 | Khối "What to include" | Đúng 1 danh sách 3 `li`, chữ đúng FR-4 theo thứ tự |

## AC-5 — Không avatar, không số điện thoại

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-5.1 | `/contact` | Không `img` nào có `src` chứa "avatar"; mọi `img` (nếu có) có `alt` khác rỗng và `naturalWidth > 0` |
| V-5.2 (sai) | HTML của mọi route trong `ROUTES` | Không khớp mẫu số điện thoại Việt Nam (`(\+?84|0)\s?\d{2,3}[\s.]?\d{3}[\s.]?\d{3,4}`) |

## AC-6 — CV mới

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-6.1 | GET `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` | 200, `application/pdf`, bắt đầu bằng `%PDF`, kích thước > 1 KB và ≤ 1 MB |
| V-6.2 (sai) | Checksum file tải về | sha256 **khác** checksum PDF cũ ghi ở đầu file này |
| V-6.3 (**kiểm tay**, L5-D4) | Đọc text PDF bằng `pdftotext` (hoặc `strings` nếu không có) | Có: "Full-stack Developer", "HungHau Holdings", "DXC Technology", "Sacombank Pay", "20,100" (hoặc "20.100"), "0.23", "Master of Computer Science", "AWS Certified Cloud Practitioner". Số trang trùng `resumeMeta.pages`. Ghi kết quả và chỗ lệch (nếu có) vào mục Báo cáo; lệch thì báo user, không sửa PDF |

## AC-7 — Chuyển động và a11y

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-7.1 | Mặc định | Draw-in của bảng "Working with me" chạy một lần; không animation vô hạn |
| V-7.2 | `reducedMotion: reduce` | Không animation hay transition dài hơn 10 ms |
| V-7.3 | `javaScriptEnabled: false` | Không phần tử nào trong `#content` bị ẩn; đọc đủ chữ của 4 khối (thêm danh sách chữ L5 vào `motion-a11y` cho `/contact`) |
| V-7.4 | axe-core wcag2a + wcag2aa trên `/contact` × 2 theme × (360, 1440) | 0 violation (nằm trong `ac2-axe`) |
| V-7.5 | `/contact` ở 360, 768, 1024, 1440 | Không cuộn ngang (nằm trong `ac15-layout`) |

## AC-8 — Chất lượng giao

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-8.1 | `npm run test:e2e` | Toàn bộ xanh. AC-12 (`pages.spec.ts`) chạy trên MacBook vì cloud chặn linkedin.com |
| V-8.2 | AC-12 trên MacBook sau T4 | Tải PDF từ Nav, Hero, Contact được file mới (kích thước khác 135 107 byte) |
| V-8.3 | `npx tsc --noEmit`, `npm run build` | Sạch. First Load JS của `/contact` không tăng quá 1 kB so với baseline T0 |
| V-8.4 | Metadata `/contact` | `<title>` bắt đầu bằng "Contact"; `meta[name=description]` đúng FR-6; `og:image` có |

## Baseline (T0) — 2026-12-15, nhánh tại `e39a0ec` (= `main`)
- `npm run build`: thành công. First Load JS chung **87,1 kB**; `/contact` **99,9 kB** (6,01 kB riêng trang, phần lớn do `next/image` của avatar).
- `npm run test:e2e`: lấy số giao của L4, **242/242**.
- PDF cũ: 2 trang, sha256 ghi ở đầu file này.

## Báo cáo

### T0–T3 trên cloud — 2026-12-15
- `e2e/tests/v2-l5-hire-me.spec.ts`: **15 pass, 1 skip** (V-6.1/V-6.2, chờ PDF mới).
- Toàn bộ `npm run test:e2e` (cloud config, Chromium sẵn có): **256 pass, 1 skip, 1 fail**. Ca fail là **AC-12** (`pages.spec.ts`): proxy cloud chặn linkedin.com, giống L3/L4. AC-12 chạy lại trên MacBook ở T5, sau khi có PDF mới (V-8.2).
- `npx tsc --noEmit`: sạch. `npm run build`: thành công.
- **Ngân sách JS (V-8.3):** `/contact` **94,5 kB** (581 B riêng trang), **giảm 5,4 kB** so với baseline do bỏ `next/image`. Chung vẫn 87,1 kB.
- **Ảnh** `e2e/shots/v2-l5/contact-{light,dark}-{360,768,1024,1440}.png` (không commit): không cuộn ngang ở cả 8 tổ hợp; 1440/1024 hai cột, 360/768 một cột đúng thứ tự. Đã xem bằng mắt.
- **Trạng thái AC:** AC-1 → AC-5, AC-7 đạt. AC-6 (CV mới) và AC-8 (AC-12 trên Mac) chờ T4/T5.

### T4 — CV PDF mới — 2026-12-15
- File user gửi: `Le_Hoang_Thien_CV.pdf`, PDF title "Le Hoang Thien - Full-stack Developer", **2 trang**, 133 612 byte, sha256 `a02b00bd07cd8c7918ba561b618e8da97fac39bd0c28e06887c34a256ad4e0eb` (khác file cũ).
- **V-6.3 (kiểm tay, `pdftotext` + `pdfinfo`):** có đủ "Full-stack Developer", "HungHau Holdings", "DXC Technology", "Sacombank Pay", "20,100", "0.23", "Master of Computer Science", "AWS Certified Cloud Practitioner". Đọc toàn văn: Summary, 7 nhóm Technical skills, 8 mảng HungHau, 6 ý DXC, Education & certifications **khớp Phụ lục A** và những gì site đang hiển thị (số liệu 260+, 3,000, 20,100, ~6,500 / 8 query, p95 3 ms, 1.3 s → 0.23 s, 100 đăng ký đồng thời, 50%, "about one week to a few hours"). Không có Edge.js; HRM ghi SQL Server (D3). Link nhúng trong PDF: `mailto:lehollo09112000@gmail.com` và LinkedIn `…/thien-le-hoang-074313208/`, trùng site. **Không lệch.**
- CV có số điện thoại theo D5; trang web không hiển thị (V-5.2 xanh trên mọi route).
- Số trang = `resumeMeta.pages` (2): caption "PDF · 2 pages · Updated Dec 2026" đúng.

### T5 trên cloud — 2026-12-15
- Toàn bộ e2e: **257 pass, 1 fail** (AC-12, proxy cloud chặn linkedin.com). V-6.1, V-6.2 đã bật và xanh. `tsc` sạch.
- Còn: AC-12 trên MacBook (V-8.1, V-8.2).

### AC-12 trên MacBook — 2026-12-15
- Worktree tạm `../portfolio-check` tại commit `90ea069`, user duyệt sau khi xem id và hai bản diff (87 file; diff đường dẫn nhạy cảm trống). `npm ci` rồi `npx playwright test --config e2e/playwright.config.ts -g "AC-12"`: **1 passed**.
- **V-8.2:** asset trả 200 `application/pdf`, 133 612 byte (file mới; file cũ 135 107 byte). Tải từ Nav và Hero (Home), Nav và trang Contact đều nhận `Le-Hoang-Thien-Fullstack-Developer.pdf` 133 612 byte. Link LinkedIn mở tab mới tới đúng hồ sơ.
- Worktree đã gỡ. Thư mục Portfolio của user (nhánh `feat/v2-visual-shell`) không bị đụng tới.
- **Tổng hợp lát L5: 258/258 pass** (257 trên cloud + AC-12 trên MacBook). tsc sạch, build thành công, `/contact` 94,5 kB (−5,4 kB).
- **AC-1 → AC-8 đạt.** Cổng merge L5-D1 đã thoả (có PDF mới, AC-6 đạt). L5 sẵn sàng merge vào `main` khi user đồng ý.
