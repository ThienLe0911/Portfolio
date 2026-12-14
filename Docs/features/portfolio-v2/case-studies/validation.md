# Validation — L2 `case-studies`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14). Triển khai trên nhánh `feat/v2-case-studies` (tạo từ L1).
- **Công cụ:** Playwright + axe-core trong `e2e/` (theo AGENTS.md). Test mới viết ở `e2e/tests/v2-l2-case-studies.spec.ts`. Mã ca `V-<AC>.<n>`. Ca không tự động hoá được ghi **kiểm tay** kèm bước làm.
- **Môi trường chuẩn:** `next start` (production) ở cổng 3100; viewport 360×800, 768×1024, 1024×768, 1440×900; theme light và dark.
- **Ký hiệu:** `CS` = 4 slug `myu`, `event-platform`, `myu-id`, `hung-hau-house`.

## Baseline (T0) — 2026-12-14, nhánh `feat/v2-case-studies` tạo từ `ecde31a`
Từ commit code cuối của L1 (`eb47315`) tới điểm tạo nhánh chỉ có commit tài liệu (`git diff eb47315 HEAD -- app e2e next.config.js package.json tailwind.config.ts` rỗng). Vì vậy baseline lấy lại số đo của L1 (validation L1 › Báo cáo Lần 1 và Lần 3):
- `npm run build`: thành công. First Load JS chung **87,1 kB**; `/projects/[slug]` **95,6 kB**; `/projects` **96,4 kB**.
- `npm run test:e2e`: **214/214 pass** (213 trên cloud + AC-12 chạy lại trên MacBook vì cloud chặn linkedin.com). Không có test đỏ sẵn từ trước.

## AC-1 — Bộ case study và chuyển hướng

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-1.1 | GET `/projects/<CS>` | HTTP 200; `h1` đúng tiêu đề đã duyệt ở T1 |
| V-1.2 | GET `/projects/face-verification`, không theo redirect | HTTP 308, `location` = `/projects` |
| V-1.3 | GET `/projects/events`, không theo redirect; rồi mở bằng trình duyệt | HTTP 308, `location` = `/projects#more-work`; trình duyệt dừng ở mục More work, mục này không bị header che |
| V-1.4 (sai) | GET `/projects/nope`, `/projects/event`, `/projects/MYU` | HTTP 404, trang 404 của L1 |

## AC-2 — Cấu trúc trang

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-2.1 | Mọi `CS` | Thứ tự trong DOM: đầu trang (nhãn "CASE STUDY", h1, tóm tắt, Role, Period, Stack) → Key results → Context → Problem → Decisions → Results → My role → Related; đúng 1 `h1` |
| V-2.2 | Mục lục "On this page" ở 360 và 1440 | Đúng 5 link: Context, Problem, Decisions, Results, My role. Bấm từng link: hash đúng, tiêu đề không bị header hay mục lục dính che, scroll-spy tô đúng mục |
| V-2.3 | Cuộn (không bấm) tới từng phần | Scroll-spy tô đúng mục đang xem |
| V-2.4 (biên) | `javaScriptEnabled: false` | Link mục lục nhảy được (hash đổi); toàn bộ nội dung và sơ đồ hiện đầy đủ |
| V-2.5 | Decisions của mọi `CS` | Có 2–4 quyết định; mỗi quyết định có đủ ba ý: chọn gì, vì sao, đánh đổi (nhãn hiển thị cho từng ý) |

## AC-3 — Số liệu và dữ kiện

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-3.1 | **Kiểm tay (T1):** bảng đối chiếu nguồn trong `content-draft.md` | Mọi con số trên 4 trang có một dòng nguồn trỏ tới CV (Phụ lục A) hoặc Phase 3 JSON; không có số không nguồn |
| V-3.2 | Key results của mọi `CS` | 2–4 mục, mỗi mục có giá trị và nhãn; giá trị khớp chính xác bảng nguồn (test so chuỗi với danh sách trong test) |
| V-3.3 | Toàn site, mọi route | Không trang nào ghi "MySQL" trong khối stack hay mô tả của Ngôi Nhà Hùng Hậu; `/projects/hung-hau-house` có "SQL Server" trong Stack; không route nào có chuỗi "MSSQL". Dòng stack Ngôi Nhà Hùng Hậu trong `app/lib/cv.ts` (hiện chưa hiển thị trên `/timeline`) ghi SQL Server: kiểm khi review diff |
| V-3.4 | Stack myU | Có "Edge.js" (L2-D1) và "Flutter" |
| V-3.5 (sai) | Mọi route | Không có Face Verification; không có số điện thoại (`+84`, `0847`, `847`); không có chữ nội bộ (Phase, draft, handoff…) theo test AC-13 v1 |

## AC-4 — Sơ đồ

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-4.1 | Mọi `CS` | Có đúng 1 `figure` chứa `svg` (hoặc phần tử) `role="img"` với `aria-label` dài ≥ 40 ký tự; có nhãn "FIG." trong `figcaption` |
| V-4.2 | Mặc định | Draw-in chạy một lần (iteration 1), kết thúc ở trạng thái hiện đầy đủ; không animation vô hạn |
| V-4.3 | `reducedMotion: reduce`; `javaScriptEnabled: false` | Không animation hay transition > 10 ms; sơ đồ hiện đầy đủ |
| V-4.4 | 360 và 1440, hai theme | Sơ đồ không gây cuộn ngang trang; nếu có vùng cuộn nội bộ thì vùng đó có `tabindex="0"` và nhãn; chữ trong sơ đồ đạt axe color-contrast |

## AC-5 — Trang Work

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-5.1 | Nhóm chip "Filter projects" | Đúng 5 chip theo thứ tự: All, Payments, Identity, Real-time & performance, Internal tools; mặc định All `aria-pressed=true`; bấm chip nào thì chỉ chip đó pressed; dòng trạng thái ghi đúng số và tên nhóm |
| V-5.2 | Chip All | 4 card theo thứ tự FR-1; mỗi card có tiêu đề, tagline, một câu impact, 2–3 con số, stack rút gọn và link "Read case study" tới đúng slug; bấm link vào đúng trang |
| V-5.3 | Mục `#more-work` | Có heading "More work", có Events Platform kèm "48" và "270K+"; không có link tới `/projects/events`; mục này không bị lọc theo chip |
| V-5.4 (sai) | `/projects` khi không JS | Thấy đủ 4 card và mục More work; không có Face Verification |

## AC-6 — Chất lượng giao

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-6.1 | `npm run test:e2e` | Xanh; test v1 đổi theo L2-BR-4 được liệt kê ở mục Báo cáo |
| V-6.2 | axe-core wcag2a + wcag2aa trên `/projects` và mọi `CS` × 2 theme × (360, 1440) | 0 violation |
| V-6.3 | `npx tsc --noEmit`, `npm run build` | Sạch; First Load JS của `/projects/[slug]` tăng ≤ 5 kB so với baseline T0 |
| V-6.4 | **Kiểm tay:** ảnh chụp `/projects` + 4 `CS` × 4 độ rộng × 2 theme | Không tràn ngang, không chồng chữ, sơ đồ đọc được ở 360 |

## Báo cáo

### T2 + T3 — 2026-12-14, cloud
- Test mới ở `e2e/tests/v2-l2-case-studies.spec.ts`: V-1.2, V-1.3, V-1.4, V-5.1, V-3.5/V-5.4 (Face Verification). Lần chạy trước khi code: **4 đỏ, 1 xanh**. V-1.4 xanh sẵn vì là ca chặn hồi quy. Sau khi code: **5/5 xanh**.
- Test v1 cập nhật theo L2-BR-4:
  - `helpers.ts`: ROUTES và SLUGS bỏ `events`, `face-verification`.
  - `ac4-nav.spec.ts`, `v2-l1-shell.spec.ts`: bỏ hai route đó khỏi bảng `aria-current`.
  - `motion-a11y.spec.ts`: danh sách tiêu đề `/projects` khi không JS.
  - `pages.spec.ts`: test AC-9 chip và khối Concept thay bằng test nội dung card (kiểm chip đã chuyển sang V-5.1); map link card còn 3 slug; bỏ ngoại lệ `face-verification` ở metrics; danh sách route kiểm link ngoài.
- `npx tsc --noEmit`: sạch. `npm run test:e2e` (cloud): **186 pass, 1 fail**. Ca fail là AC-12, do cloud chặn linkedin.com như đã ghi ở L1. Code liên quan (link Contact) không đổi trong T2–T3.

### T4 + T5 — 2026-12-14, cloud
- Test mới: V-1.1 (4 slug trả 200, đúng tiêu đề), V-2.1/V-2.5/V-3.2 (thứ tự phần, Role/Period/Stack, nhãn FIG., key results khớp bảng nguồn, 2–4 decision có đủ Choice/Why/Trade-off), V-3.3/V-3.4 (HRM SQL Server và không MySQL; myU có Edge.js và Flutter; stack event platform theo X3; không route nào có MSSQL). Trước khi code: **3 đỏ**. Sau khi code: xanh.
- Test v1 cập nhật theo L2-BR-4:
  - `helpers.ts`: thêm `event-platform` vào ROUTES và SLUGS.
  - `pages.spec.ts` AC-10: mục lục 6 → 5 mục, id `my-role`, scroll-spy theo id mới, "By the numbers" → "Key results" (bắt buộc cho cả 4); AC-9: tiêu đề card và map link 4 slug.
  - `motion-a11y.spec.ts`: tiêu đề `/projects` khi không JS.
  - `content.spec.ts` D6 → D6/D3: HRM SQL Server, không MySQL.
- `npx tsc --noEmit`: sạch. `npm run test:e2e` (cloud): **205 pass, 1 fail** (AC-12, cloud chặn linkedin.com; không liên quan).
- Xem bằng mắt `/projects/event-platform` ở 1440 light và 360 dark: bố cục đúng FR-2, không tràn ngang, mục lục ngang cuộn được ở 360.

### T6 — 2026-12-14, cloud
- Test mới V-4.1 → V-4.4 (mỗi case study có 1 figure `role="img"` với `aria-label` ≥ 40 ký tự và nhãn "FIG. 0n —"; draw-in chạy một lần rồi xong, không animation vô hạn; reduced-motion không có animation > 10 ms; không JS vẫn thấy figure; không tràn ở 360). Trước khi code: **4 đỏ**. Sau khi code: xanh.
- Sửa sau khi xem bằng mắt: đường nối lệch tâm khi có nhãn; hàng 3 hộp gãy thành 2 + 1; nhãn "one refresh at a time" tràn khung ở 360 (V-4.4 bắt được). Đã sửa, V-4.4 xanh.
- `v2-l2` + `ac2-axe`: xanh, axe 0 violation trên 4 case study × 2 theme × (360, 1440).
- `ac15-layout`: 48 đỏ, cùng một lỗi console `favicon.ico 404`. Chạy lại trên code L1 `81d21e0` cho kết quả như nhau, nên đây là lỗi môi trường có từ trước (xem tasks.md › Phát hiện ngoài phạm vi). Phần kiểm tràn ngang trong các test này không có lỗi.

### T7 + T8 — 2026-12-14, cloud (hồi quy cuối lát)
- Test mới: V-5.2 (4 card đúng thứ tự, tiêu đề, tagline + impact, kết quả trên card khớp key results, có stack, link "Read case study" đúng slug), V-5.3 (`#more-work` có Events Platform, "48", "270K+", không link chi tiết, không bị chip lọc), V-1.3 phần trình duyệt (`/projects/events` → `/projects#more-work`, heading không bị header che). Trước khi code: **3 đỏ**. Sau khi code: xanh.
- Test v1 cập nhật: `pages.spec.ts` AC-9 dùng nhãn link "Read case study".
- **`npm run test:e2e` (cloud): 212 pass, 1 fail.** Ca fail là AC-12: cloud chặn linkedin.com, code liên quan không đổi từ L1, và ca này đã đạt trên MacBook ở L1. `ac15-layout` (favicon) xanh ở lần chạy này.
- **`npx tsc --noEmit`:** sạch. **`npm run build`:** thành công. First Load JS chung **87,1 kB**, `/projects/[slug]` **95,6 kB**, `/projects` **96,4 kB**: bằng baseline T0, tăng 0 kB (V-6.3 đạt, ngân sách ≤ 5 kB).
- **V-6.2 axe:** 0 violation trên `/projects` và 4 case study × 2 theme × (360, 1440), nằm trong `ac2-axe`.
- **V-6.4 kiểm tay:** 40 ảnh (`/projects` + 4 case study × 4 độ rộng × 2 theme) ở `e2e/shots/v2-l2/` (không commit). Đã xem 1440 light, 360 dark và 768/1024 ở cả hai theme: không tràn ngang, không chồng chữ, sơ đồ đọc được ở 360.
- **Trạng thái các AC:** AC-1 → AC-6 đạt trên cloud. Còn mở lúc này: AC-12 cần chạy lại trên máy có mạng ra LinkedIn; favicon chờ user quyết định. **Cả hai đã đóng** (xem CHG-icon và AC-12 trên MacBook bên dưới).

### CHG-icon — 2026-12-14, cloud (user duyệt)
- Thay đổi: thêm `app/icon.svg`, monogram LHT kiểu Engineering Blueprint (giấy kẻ ô, khung mực, ô nhấn cam ở góc). Có bản tối qua `prefers-color-scheme`. Next.js tự chèn `<link rel="icon" type="image/svg+xml" href="/icon.svg?…">` vào mọi route. Không thêm dependency.
- Test mới `CHG-icon` (trong `v2-l2-case-studies.spec.ts`): 5 route có link icon SVG; `/icon.svg` trả 200 `image/svg+xml`, nội dung có "LHT"; không có request favicon nào trả 4xx. Trước khi code: **đỏ**. Sau khi code: xanh.
- Xem bằng mắt ở 16/32/256 px, sáng và tối: đọc được chữ LHT ở 16 px.
- `npx tsc --noEmit`: sạch. **`npm run test:e2e` (cloud): 213 pass, 1 fail** (AC-12, cloud chặn linkedin.com). Build trong webServer thành công.
- AC-12: chạy lại trên MacBook (xem mục dưới).

### AC-12 trên MacBook — 2026-12-14
- Worktree tạm `../portfolio-check` tại commit `ef2ecfa`, user duyệt sau khi xem id và hai bản diff. `npm ci` rồi `npx playwright test --config e2e/playwright.config.ts -g "AC-12"`: **1 passed**. PDF tải được từ Nav, Hero và Contact; link LinkedIn mở tab mới tới đúng hồ sơ.
- Worktree đã gỡ. Thư mục Portfolio của user không bị đụng tới.
- **Tổng hợp lần giao L2: 214/214 pass** (213 trên cloud + AC-12 trên MacBook). tsc sạch, build thành công. AC-1 → AC-6 đạt; favicon đã xử lý qua CHG-icon. Lát L2 sẵn sàng để user duyệt merge.

