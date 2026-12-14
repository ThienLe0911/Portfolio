# Validation — L1 `visual-shell`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-13). Đang triển khai (nhánh cloud `feat/v2-visual-shell-lxdt3t`).
- **Công cụ:** Playwright + axe-core trong `e2e/` (theo AGENTS.md). Mã ca `V-<AC>.<n>`. Ca không tự động hoá được ghi **kiểm tay** kèm bước làm.
- **Môi trường chuẩn:** `next start` (production) ở cổng 3100; viewport 360×800, 768×1024, 1024×768, 1440×900; theme light và dark.

## Baseline (T0) — 2026-12-13, nhánh `feat/v2-visual-shell` tại `5c1e11e` (code = main)
- `npm run build`: thành công; **First Load JS chung 87,1 kB**.
- `npm run test:e2e`: **200 pass, 1 skip** (skip = `test.fixme` m-1). Không có test đỏ sẵn từ trước.

## AC-1 — Theme và token

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-1.1 | Mọi route, `colorScheme: light`, chưa có lựa chọn lưu | Màu nền `body` = `rgb(244, 241, 234)`; chữ chính `rgb(28, 27, 25)` |
| V-1.2 | Mọi route, `colorScheme: dark`, chưa có lựa chọn lưu | Màu nền `rgb(14, 26, 43)`; chữ chính `rgb(233, 238, 245)` |
| V-1.3 | Bấm toggle; reload; điều hướng sang route khác | Theme đổi ngay, giữ sau reload và khi điều hướng; `role="switch"` + `aria-checked` đồng bộ |
| V-1.4 (biên) | localStorage ném lỗi khi đọc/ghi; lựa chọn lưu trái với OS | Trang vẫn render, toggle chạy trong phiên, không lỗi console; lựa chọn lưu thắng OS; không có khung hình sai theme khi tải |
| V-1.5 | axe-core wcag2a + wcag2aa trên mọi route × 2 theme × (360, 1440) | 0 violation |

## AC-2 — Ngôn ngữ thị giác

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-2.1 | Computed font-family | h1–h3: Space Grotesk; body và đoạn văn: Inter; `.font-mono`: JetBrains Mono; không còn Sora, Manrope |
| V-2.2 | Computed style của `body` | `background-image` chứa lưới (linear-gradient) ở cả hai theme |
| V-2.3 | Button, Card, Chip trên mọi route | `border-radius` = 0; có viền ≥ 1px; nút vẫn cao ≥ 44px; focus ring thấy được khi Tab |
| V-2.4 (hồi quy) | Mọi route v1 × 4 viewport × 2 theme | Không phần tử nào vượt viewport (trừ vùng cuộn ngang nội bộ); số `h1` = 1; nội dung chữ chính của v1 vẫn hiện đủ |

## AC-3 — Header, nav, drawer, footer

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-3.1 | Desktop 1440, mọi route | Header có monogram "LHT" + tên (link `/`), link Work, Experience, Contact, nhãn "Remote · GMT+7", theme toggle, nút CV tải `/resume/…pdf` |
| V-3.2 | `aria-current="page"` | `/projects` và 5 slug hợp lệ → Work; `/timeline` → Experience; `/contact` → Contact; `/` → không mục nào |
| V-3.3 (sai) | `/khong-ton-tai` và `/projects/nope` | Không mục nav nào có `aria-current` (sửa m-1) |
| V-3.4 | Mobile 360: mở drawer | Mở bằng nút; đóng bằng nút, Esc, đổi route và khi phóng lên ≥ 768; bẫy focus; trả focus; khoá cuộn nền; cùng bộ link như desktop |
| V-3.5 | Tap target ở 360 và 768 | Mọi link/nút trong header, drawer, footer ≥ 44×44 px |
| V-3.6 | Footer mọi route | Có Email/LinkedIn/GitHub đúng URL, nhãn remote; không có chuỗi số điện thoại (`+84`, `847`, `0847`) |

## AC-4 — Trang 404

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-4.1 | GET `/khong-ton-tai` | HTTP 404; có `h1`, nhãn "FIG. 404", link về `/` và `/projects` |
| V-4.2 | GET `/projects/nope` | HTTP 404; trang 404 phong cách mới, có link về `/projects` |
| V-4.3 | Trang 404 ở 360 và 1440, hai theme | Không tràn ngang; axe 0 violation |

## AC-5 — Metadata và Open Graph

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-5.1 | `<title>` mọi route | `/` = "Le Hoang Thien — Full-stack Developer (Remote, GMT+7)"; route khác dạng "`<tên trang>` \| Le Hoang Thien" |
| V-5.2 | Thẻ meta mọi route | Có `og:title`, `og:description`, `og:image`, `twitter:card` = `summary_large_image`; URL ảnh tuyệt đối dựa trên `metadataBase` |
| V-5.3 | GET URL `og:image` | HTTP 200, `content-type: image/png`, kích thước 1200×630 |
| V-5.4 (sai) | Nội dung ảnh OG | Có tên, "Full-stack Developer", "Remote · GMT+7"; không có số điện thoại (kiểm bằng mắt trên ảnh chụp lưu ở `e2e/shots/`) |
| V-5.5 | **Kiểm tay:** dán URL công khai vào Slack hoặc LinkedIn Post Inspector | Ảnh xem trước hiện đúng. Chưa có URL công khai → để "chưa chạy", không tính đạt |

## AC-6 — Motion

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-6.1 | Trang 404, mặc định | Khung "FIG. 404" có animation draw-in chạy một lần (iteration count 1), kết thúc ở trạng thái hiện đầy đủ |
| V-6.2 | Mọi route | `document.getAnimations()` không có animation nào lặp vô hạn |
| V-6.3 | `reducedMotion: reduce`, mọi route | Không animation/transition > 10 ms; không phần tử nào bị ẩn chờ reveal |
| V-6.4 (biên) | `javaScriptEnabled: false`, mọi route | Nội dung và khung 404 hiện đầy đủ, theme theo OS đúng |

## AC-7 — Chất lượng giao

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-7.1 | `npm run test:e2e` | Xanh; chỉ còn `test.fixme` có ghi lý do (m-1 phải được bật lại và xanh) |
| V-7.2 | `npx tsc --noEmit`, `npm run build` | Sạch, build thành công |
| V-7.3 | First Load JS chung so với baseline T0 | Tăng ≤ 10 kB |
| V-7.4 | Tài liệu Phase 5 và File 2 | Đã áp dụng đúng diff user duyệt trong `design-docs-proposal.md`; không còn mô tả token/font v1 |

## Báo cáo

### Lần 1 — 2026-12-13, cloud, nhánh `feat/v2-visual-shell-lxdt3t` tại commit `feat(v2): L1 visual shell…` (T1–T7 + T8)
- `npx tsc --noEmit`: **sạch** (V-7.2).
- `npm run build`: **thành công**; First Load JS chung **87,1 kB** = baseline T0, tăng 0 kB (V-7.3 đạt). Route `/opengraph-image`, `/twitter-image` được prerender tĩnh.
- `npm run test:e2e`: **213 pass, 1 fail, 0 skip** (214 test; `test.fixme` m-1 đã bật lại và xanh).
  - Ca fail: `pages.spec.ts` › AC-12, bước cuối bấm link LinkedIn và chờ tab mới mở `linkedin.com`. Tab nhận `chrome-error://chromewebdata/` vì proxy mạng của môi trường cloud chặn `www.linkedin.com` (403). Các kiểm tra trước đó trong cùng test (tải PDF, href, `target=_blank`, `rel=noreferrer`) đều đạt. Kết luận: **lỗi môi trường, không phải lỗi code**; cần chạy lại ca này trên máy local hoặc nơi được truy cập LinkedIn để đóng.
  - Ghi chú môi trường: bản `@playwright/test` của dự án đòi Chromium build 1248, cloud chỉ có 1243. Lần chạy này dùng config phụ tạm thời (không commit) đặt `launchOptions.executablePath = /opt/pw-browsers/chromium`; nội dung test không đổi.
- Kết quả theo AC: AC-1 → AC-6 các ca tự động đều xanh (gồm V-1.5 và V-4.3 axe 0 violation). V-5.5 (kiểm tay qua URL công khai): **chưa chạy**. V-7.1: xanh trừ ca môi trường nêu trên. V-7.4: diff tài liệu thiết kế đã áp dụng ở commit `docs(v2)…`.
- Còn lại của T9: chạy lại AC-12 ở môi trường có mạng ra LinkedIn (đã đóng ở Lần 3).

### Lần 2 — 2026-12-14, kiểm bằng mắt (T9)
- Ảnh chụp: 6 trang (`/`, `/projects`, `/projects/myu`, `/timeline`, `/contact`, 404) × 4 độ rộng (360, 768, 1024, 1440) × 2 theme, toàn trang, kèm màn hình đầu ở 360, drawer mở và ảnh OG. Lưu ở `e2e/shots/v2-l1/` (không commit, theo `.gitignore`). Chụp với `reducedMotion: reduce`: chụp toàn trang bằng cuộn lập trình không kích hoạt reveal; khi cuộn thật bằng chuột, các mục reveal hiện đủ, opacity 1 và không có lỗi console.
- Kết quả: lưới giấy kẻ ô, góc vuông, viền mảnh, font, nav (gạch chân mục active), nhãn Remote · GMT+7, drawer, footer và khung "FIG. 404" hiển thị đúng ở cả hai theme và bốn độ rộng. Không thấy tràn ngang hay chồng chữ. **V-5.4 đạt:** ảnh OG có tên, "Full-stack Developer", "Remote · GMT+7" và không có số điện thoại.
- Ghi nhận cho các lát sau (không chặn L1):
  1. Ảnh OG render bằng font dự phòng của `next/og`, không phải Space Grotesk/Inter. Có thể nhúng font vào `opengraph-image.tsx`.
  2. Thẻ Hung Hau House và stack trên site vẫn ghi **MySQL**, trong khi D3 chốt SQL Server. Test v1 `content.spec.ts` › "D6 … MSSQL absent" cũng đang khẳng định điều ngược với D3. Xử lý ở lát nội dung.
  3. `/timeline` có cụm tiếng Việt "Ngôi Nhà Hùng Hậu" trong copy tiếng Anh. Cần xác nhận đây là tên riêng có chủ đích.
  4. Ảnh hero và ảnh ở Contact vẫn là ảnh minh hoạ, chờ ảnh thật (D7).

### Lần 3 — 2026-12-14, MacBook của chủ repo (macOS arm64), commit `81d21e0`
- Chạy `npx playwright test --config e2e/playwright.config.ts -g "AC-12"` trong worktree riêng tách từ `81d21e0` (build và `next start` cổng 3100): **1/1 pass**. Tab mới mở đúng `https://www.linkedin.com/in/thien-le-hoang-074313208`; 4 nút Resume tải đúng file PDF 135 107 byte.
- Kết hợp với Lần 1, toàn bộ e2e của L1 xanh: **214/214**. V-7.1 đạt.
- Ca còn mở của L1: V-5.5 (kiểm ảnh xem trước qua URL công khai). Chưa có URL nên ca này chưa chạy.
