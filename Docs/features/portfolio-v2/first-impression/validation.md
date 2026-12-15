# Validation — L3 `first-impression`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14). Triển khai trên nhánh `feat/v2-first-impression`.
- **Công cụ:** Playwright + axe-core trong `e2e/` (theo AGENTS.md). Test mới viết ở `e2e/tests/v2-l3-first-impression.spec.ts`. Mã ca `V-<AC>.<n>`. Ca không tự động hoá được ghi **kiểm tay** kèm bước làm.
- **Môi trường chuẩn:** `next start` (production) ở cổng 3100; viewport 360×800, 390×844, 768×1024, 1024×768, 1440×900; theme light và dark.
- **Ký hiệu:** `CS` = 4 slug theo thứ tự L2: `myu`, `event-platform`, `myu-id`, `hung-hau-house`.

## Bảng đối chiếu nguồn số liệu trên Home

Mọi con số trên Home phải có một dòng ở bảng này (AC-4, BR-1). Test V-4.2 so `value` hiển thị với dữ liệu L2, nên không gõ lại số trong test.

| Số trên Home | Khối | Lấy từ (code) | Nguồn gốc (L2) |
|---|---|---|---|
| 0 errors | Proof | `projectStories['event-platform'].keyResults[0]` | S5 — CV 2026-12 |
| 1.3 s → 0.23 s | Proof | `projectStories['event-platform'].keyResults[1]` | S6 — CV 2026-12 |
| 260+ | Proof | `projectStories.myu.keyResults[1]` | S3 — CV 2026-12 |
| 3 → 1 | Proof | `projectStories.myu.keyResults[0]` | S2 — CV 2026-12 |
| 20,100 · 3,000 · 3,000 requests/min | Nhãn và cách đo của Proof | `app/lib/home.ts` (chép đúng chữ CV) | CV 2026-12 (Phụ lục A, Event platform, Performance) |
| 223K+ | Dòng quy mô | `projectStories['myu-id'].keyResults[0]` | S10 — Phase 3 |
| 317K+ | Dòng quy mô | `projectStories.myu.keyResults[3]` | S1 — Phase 3 |
| 4+ yrs | Nhãn Hero | `app/lib/home.ts` | CV 2026-12 (Summary: "4+ years") |
| Số trên card Selected work | Selected work | `cardResults` của từng `CS` | Đã đối chiếu ở L2 |

## Baseline (T0) — 2026-12-14, `main` `dde3fac`
- `npm run build`: thành công. First Load JS chung **87,1 kB**; `/` **99,9 kB** (937 B riêng trang).
- `npm run test:e2e`: lấy số giao của L2, **214/214** (213 cloud + AC-12 trên MacBook). Code không đổi kể từ đó.

## AC-1 — Cấu trúc Home

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-1.1 | `/` ở 1440 | Đúng 1 `h1`. Các `h2` theo thứ tự: "Measured in production" → "Case studies" → "How I work remotely" → "Hiring for a remote team?" |
| V-1.2 (sai) | `/`, toàn bộ chữ | Không còn: "Growing from front end", "Work that runs in production", "What I work with", "How I got here", "What I am working on next", "Featured projects" |
| V-1.3 | `/` | `section` cuối trong `#content` là Contact CTA; trong section đó có link "Get in touch" tới `/contact` |

## AC-2 — Màn hình đầu và CTA

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-2.1 | 1440×900, chưa cuộn | Trong khung nhìn có: `h1` đúng copy L3-D2, link "View case studies", title block có "GMT+7" và "Remote" |
| V-2.2 | 390×844, chưa cuộn | `h1` và link "View case studies" nằm trọn trong khung nhìn |
| V-2.3 | `/` | "View case studies" trỏ tới `/projects` và là nút chính duy nhất của Hero. Ngoài Hero, chỉ "Get in touch" ở khối Contact cuối trang được dùng kiểu nút chính (FR-6, như v1). So bằng `data-variant` của Button. *(Sửa 2026-12-14 cho khớp FR-6, xem tasks.md › Tiến độ.)* |
| V-2.4 | `/`, link "Download Resume" | Có thuộc tính `download`, trỏ tới `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` (AC-12 v1 vẫn kiểm việc tải thật) |

## AC-3 — Tín hiệu remote (title block)

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-3.1 | `<dl>` của title block | Đúng 7 cặp `dt`/`dd` theo thứ tự: NAME, ROLE, BASED IN, TIMEZONE, OPEN TO, OWNS, REV. Các giá trị: "Le Hoang Thien", "Full-stack Developer", "Ho Chi Minh City, Vietnam", "GMT+7", "Remote · full-time", "Payments · Identity · Event systems", REV. khớp mẫu `^[A-Z][a-z]{2} \d{4}$` |
| V-3.2 (sai) | `/`, toàn bộ chữ | Không có "overlap", "hours overlap", "UTC", "PST", "CET", "EST" hay khung giờ dạng `\d{1,2}(:\d{2})?\s?(am\|pm)` (L3-BR-2). Không có số điện thoại (`+84`, `0847`, `847`, `tel:`) |
| V-3.3 | 360 | Title block nằm dưới CTA; mọi ô hiện đủ; không cuộn ngang |

## AC-4 — Proof

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-4.1 | Section "Measured in production" | Đúng 4 ô, theo thứ tự: "0 errors", "1.3 s → 0.23 s", "260+", "3 → 1" |
| V-4.2 | So với dữ liệu L2 | `value` của mỗi ô bằng đúng `keyResults[i].value` của slug tương ứng ở bảng nguồn. Test import `projectStories` từ `app/lib/caseStudies.ts`, không chép số |
| V-4.3 | Link của mỗi ô | Nhãn "FIG. 02 →", "FIG. 02 →", "FIG. 01 →", "FIG. 01 →". Lần lượt trỏ tới `/projects/event-platform`, `/projects/event-platform`, `/projects/myu`, `/projects/myu`. Bấm thì vào trang 200. Mỗi link có tên truy cập rõ: `aria-label` chứa tên case study, không chỉ "FIG. 02" |
| V-4.4 | Dòng quy mô | Có "223K+" và "317K+", cả hai khớp dữ liệu L2 |
| V-4.5 (sai) | `/`, toàn bộ chữ | Không có "270K+", "270,524", "184,908". Không có doanh thu (`revenue`, `$`, `VND`) |

## AC-5 — Selected work

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-5.1 | Section "Case studies" | 4 mục theo thứ tự `CS`. Mỗi mục có: nhãn "FIG. 0n" theo vị trí trong `getCaseStudies()` (cùng cách tính `figureNo` ở trang chi tiết L2), tiêu đề L2, tagline, 1–2 `cardResults` (value + label khớp dữ liệu), tối đa 4 chip stack cộng "+n" nếu còn |
| V-5.2 | Link trong từng mục | "Read case study" trỏ đúng `/projects/<slug>`. Bấm vào mục thì tới trang 200 có `h1` đúng tiêu đề |
| V-5.3 | Link "All work" | Trỏ tới `/projects`, không dùng kiểu nút chính |

## AC-6 — How I work remotely

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-6.1 | Section "How I work remotely" | Đúng 4 ý theo thứ tự: "Spec before code", "AI agents, with review", "Async by default", "Measured, not guessed". Mỗi ý có 1–2 câu khớp copy đã duyệt |
| V-6.2 (sai) | Link trong section | Không có link nào trỏ tới route hay anchor chưa tồn tại (link trong section đều trả 200 khi GET). Hiện tại kỳ vọng 0 link |

## AC-7 — Ảnh

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-7.1 (sai) | `/` | Không có `<img>` nào có `src` chứa "avatar". Chưa có ảnh thật (D7) nên không có ảnh chân dung nào trong `#content` |
| V-7.2 | `/`, mọi `<img>` còn lại (nếu có) | Có `alt` và tải thành công (giữ kiểm tra của AC-5 v1) |

## AC-8 — Chuyển động và a11y

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-8.1 | Mặc định, cuộn hết trang | DrawIn và DrawLine chạy một lần (iteration 1) rồi xong. Không animation vô hạn (test AC-5 v1 vẫn chạy cho `/`) |
| V-8.2 | `reducedMotion: reduce` | Không animation hay transition dài hơn 10 ms. Title block và proof hiện ngay |
| V-8.3 | `javaScriptEnabled: false` | Thấy đủ chữ: h1, title block (7 ô), 4 số proof, dòng quy mô, 4 tiêu đề case study, 4 ý How I work, "Get in touch", "Download Resume". Không phần tử nào bị ẩn (opacity < 0,99) |
| V-8.4 | axe-core wcag2a + wcag2aa trên `/` × 2 theme × (360, 1440) | 0 violation (nằm trong `ac2-axe`) |
| V-8.5 | `/` ở 360, 768, 1024, 1440 | `scrollWidth ≤ clientWidth`, không cuộn ngang (nằm trong `ac15-layout`) |

## AC-9 — Chất lượng giao

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-9.1 | `npm run test:e2e` | Xanh. Test v1 đổi theo L3-BR-3 được liệt kê ở mục Báo cáo |
| V-9.2 | `npx tsc --noEmit` | Sạch |
| V-9.3 | `npm run build` | Thành công. First Load JS của `/` tăng ≤ 2 kB so với baseline T0 |
| V-9.4 | **Kiểm tay:** chụp `/` × (360, 768, 1024, 1440) × 2 theme | Không tràn ngang, không chồng chữ. Title block đọc được ở 360. Bố cục màn hình đầu ở 1440 gọn trong 900 px |

## Test v1 cập nhật theo L3-BR-3

| File | Test | Thay đổi | Task |
|---|---|---|---|
| `content.spec.ts` | AC-5 Home section order, hero content | Thứ tự 8 khối v1 → 4 `h2` của L3 (V-1.1). Màn hình đầu: "Fullstack Developer" → "Full-stack Developer", "View Projects" → "View case studies". Giữ kiểm tra `img` có `alt` và tải được, và khối cuối là Contact | T2 (màn hình đầu), T4 (thứ tự) |
| `content.spec.ts` | AC-8 exactly 4 metrics | Đổi thành: 4 số proof theo V-4.1, dòng quy mô 223K+ / 317K+, vẫn không có doanh thu, không có 270K+ và số cũ | T3 |
| `motion-a11y.spec.ts` | Không JS: danh sách chữ Home | Đổi sang danh sách V-8.3 | T4 |
| `pages.spec.ts` | AC-12 | Không đổi: nút Hero vẫn tên "Download Resume" | — |
| `content.spec.ts` | AC-6 role label | *(thêm 2026-12-14, CHG-label)* Nhãn "Fullstack Developer · 4 yrs" → "Full-stack Developer · 4+ yrs" trên mọi route; thêm ca sai: không còn nhãn cũ; h1 theo L3-D2 | T5 |
| `content.spec.ts` | AC-7 Skills, Timeline, Education | *(thêm 2026-12-14)* Bỏ phần Skills trên Home, chuyển sang L4. Tên test thành "AC-7 Timeline entries, Education" | T5 |

## Báo cáo

### T1 → T4 — 2026-12-14, cloud
- Test mới `v2-l3-first-impression.spec.ts`, 14 test phủ V-1.1 → V-8.3 (axe và tràn ngang nằm trong `ac2-axe`, `ac15-layout`). Trước khi code: **13 đỏ, 1 xanh**. Ca xanh là V-8.2 reduced-motion, vốn là ca chặn hồi quy. Sau khi code: **14/14 xanh**.
- Test v1 cập nhật theo L3-BR-3:
  - `content.spec.ts` AC-5: thứ tự 5 khối; màn hình đầu "View case studies", "Full-stack Developer".
  - `content.spec.ts` AC-8: 4 số proof + dòng quy mô, không 270K+.
  - `content.spec.ts` AC-6: phần h1 đổi theo L3-D2. Phần nhãn vai trò **chưa đổi** (chờ user, xem tasks.md).
  - `motion-a11y.spec.ts`: danh sách chữ Home khi tắt JS.
- `npx tsc --noEmit`: sạch. `npm run build`: thành công. `/` **94,5 kB** (giảm 5,4 kB so với baseline vì Home không còn `next/image`); chung 87,1 kB. V-9.3 đạt.
- **`npm run test:e2e` (cloud): 225 pass, 3 fail.**
  - AC-12: cloud chặn linkedin.com, như mọi lần.
  - AC-6 nhãn vai trò, AC-7 Skills: chờ user quyết (tasks.md › Tiến độ).
- **V-9.4 kiểm tay:** 16 ảnh `/` × (360, 768, 1024, 1440) × 2 theme, cả màn hình đầu và toàn trang, ở `e2e/shots/v2-l3/` (không commit). Sau khi sửa lỗi xuống dòng: không tràn, không chồng chữ; title block đọc được ở 360; màn hình đầu 1440 gọn trong 900 px.

### T5 — 2026-12-14, cloud
- **CHG-label** (user duyệt): AC-6 viết lại trước → **đỏ** ở mọi route có footer → sửa `cv.ts` và trang Contact → xanh.
- **AC-7:** bỏ phần Skills trên Home, phần Timeline và Education xanh. Cổng merge: L3 chỉ merge cùng hoặc sau L4 (tasks.md).
- `npx tsc --noEmit`: sạch. **`npm run test:e2e` (cloud): 227 pass, 1 fail** (AC-12, cloud chặn linkedin.com). Build trong webServer thành công.
- AC-12: chạy lại trên MacBook (xem mục dưới).

### AC-12 trên MacBook — 2026-12-15
- Worktree tạm `../portfolio-check` tại commit `52dbae1`, user duyệt sau khi xem id và hai bản diff. `npm ci` rồi `npx playwright test --config e2e/playwright.config.ts -g "AC-12"`: **1 passed**. PDF tải được từ Nav và Hero (Home), Nav và trang Contact; link LinkedIn mở tab mới tới đúng hồ sơ.
- Worktree đã gỡ. Thư mục Portfolio của user (nhánh `feat/v2-visual-shell`) không bị đụng tới.
- **Tổng hợp lát L3: 228/228 pass** (227 trên cloud + AC-12 trên MacBook). tsc sạch, build thành công, `/` 94,5 kB (baseline 99,9 kB).
- **AC-1 → AC-9 đạt.** Lát xong, nhưng **chưa merge**: theo cổng merge (tasks.md), L3 vào `main` cùng hoặc sau L4.
