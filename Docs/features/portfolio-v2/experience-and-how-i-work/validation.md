# Validation — L4 `experience-and-how-i-work`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15). Triển khai trên nhánh `feat/v2-experience-and-how-i-work`.
- **Công cụ:** Playwright + axe-core trong `e2e/` (theo AGENTS.md). Test mới viết ở `e2e/tests/v2-l4-experience.spec.ts`. Mã ca `V-<AC>.<n>`. Ca không tự động hoá được ghi **kiểm tay** kèm bước làm.
- **Môi trường chuẩn:** `next start` (production) ở cổng 3100; viewport 360×800, 768×1024, 1024×768, 1440×900; theme light và dark.
- **Bảng đối chiếu nguồn:** ở [content-draft.md](content-draft.md) › Đối chiếu nguồn (C1–C16). Test so chuỗi với copy đã duyệt. Riêng các số trùng case study thì so trực tiếp với `projectStories` của L2.

## Baseline (T0) — 2026-12-15, nhánh tại `7097630` (= L3)
- `npm run build`: thành công. First Load JS chung **87,1 kB**; `/timeline` **94,5 kB** (581 B riêng trang).
- `npm run test:e2e`: lấy số giao của L3, **228/228** (227 cloud + AC-12 trên MacBook).

## AC-1 — Cấu trúc trang

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-1.1 | `/timeline` ở 1440 | HTTP 200. Đúng 1 `h1` = "From front-end foundations to owning payment, identity and event systems". Các `h2` theo thứ tự: "Experience" → "How I work" → "Skills" → "Education & certifications" → "Want to see how I'd fit your team?" |
| V-1.2 | Mục lục "On this page" ở 360 và 1440 | Đúng 4 link: Experience, How I work, Skills, Education, trỏ tới `#experience`, `#how-i-work`, `#skills`, `#education`. Bấm từng link: hash đúng, tiêu đề không bị header hay mục lục dính che |
| V-1.3 (biên) | `javaScriptEnabled: false` | Link mục lục nhảy được (hash đổi); đọc được đủ chữ của 6 khối |
| V-1.4 (sai) | `/timeline`, toàn bộ chữ | Không có "NOW", "Growing toward system design", "MoMo, ZaloPay, VNPay and GHN", "(UIT)", "Milestones from", "slug". Không có số điện thoại |

## AC-2 — Experience

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-2.1 | Section `#experience` | Đúng 2 vị trí theo thứ tự: "HungHau Holdings" (Full-stack Developer · Oct 2024 – Present), "DXC Technology Vietnam" (Front-end Developer · Feb 2022 – Oct 2024). Mỗi vị trí có dòng Stack khớp content-draft. Stack HungHau không có "Edge.js" (L4-D6) |
| V-2.2 | Các mảng | HungHau có 8 tiêu đề mảng, DXC có 3, đúng thứ tự và chữ của content-draft |
| V-2.3 | Link case study trong Experience | Payment correctness và Checkout → `/projects/myu`; Identity → `/projects/myu-id`; Event platform và Performance → `/projects/event-platform`; Internal HRM → `/projects/hung-hau-house`. Nhãn dạng "FIG. 0n · <tên case study>". GET mỗi link trả 200 |
| V-2.4 | Số liệu | Có "260+", "3,000", "20,100", "~6,500", "1.3 s to 0.23 s", "100 concurrent registrations", "50%", "about a week to a few hours". "260+" khớp `projectStories.myu.keyResults[1].value` |

## AC-3 — How I work

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-3.1 | Section `#how-i-work` | Đúng 5 `h3` theo thứ tự: "Spec before code", "AI agents, with review", "Safe rollouts", "Measured, not guessed", "Async by default". Mỗi ý có đoạn "what I do" và một dòng "Evidence" |
| V-3.2 | Link Evidence | Mỗi ý có đúng 1 link nội bộ: `/projects/myu`, `#experience`, `/projects/myu`, `/projects/event-platform`, `/projects/event-platform`. GET hoặc anchor tồn tại (đích có `id` trên trang) |
| V-3.3 | Home `/` › "How I work remotely" | 4 tiêu đề ý khớp tiêu đề tương ứng ở `/timeline` (cùng nguồn `howIWork.ts`). Có đúng 1 link "How I work" tới `/timeline#how-i-work`. Bấm vào: tới `/timeline#how-i-work`, tiêu đề "How I work" nằm trong khung nhìn, không bị header che |
| V-3.4 (sai) | Section `#how-i-work` | Không có link ra ngoài, không có link tới route không tồn tại |

## AC-4 — Skills

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-4.1 | Section `#skills` | Đúng 7 nhóm theo thứ tự: Languages, Backend, Frontend, Mobile, Data, Integrations, DevOps & QA. Mỗi nhóm có đủ mục như content-draft › Skills (so từng chuỗi) |
| V-4.2 (sai) | Section `#skills` | Không có nhóm "UI & Styling", "Tools & Platforms", "Frameworks & Libraries". Không có "Bootstrap", "Postman" (mục của CV cũ) |

## AC-5 — Education & certifications

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-5.1 | Section `#education` | 3 mục theo thứ tự: "Master of Computer Science" + "In progress"; "Bachelor of Software Engineering" + "University of Information Technology, VNU-HCM" + "2018 – 2023"; "AWS Certified Cloud Practitioner". Không có link ngoài (L4-D4) |

## AC-6 — Chuyển động và a11y

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-6.1 | Mặc định, cuộn hết trang | Draw-in chạy một lần (iteration 1) rồi xong. Không animation vô hạn |
| V-6.2 | `reducedMotion: reduce` | Không animation hay transition dài hơn 10 ms |
| V-6.3 | `javaScriptEnabled: false` | Không phần tử nào trong `#content` bị ẩn (opacity < 0,99). Đọc được đủ chữ (nằm trong `motion-a11y` cho `/timeline`, thêm danh sách chữ L4) |
| V-6.4 | axe-core wcag2a + wcag2aa trên `/timeline` × 2 theme × (360, 1440) | 0 violation (nằm trong `ac2-axe`) |
| V-6.5 | `/timeline` ở 360, 768, 1024, 1440 | Không cuộn ngang (nằm trong `ac15-layout`). Ở 360 hai vị trí xếp một cột, cùng lề trái |

## AC-7 — Chất lượng giao

| Mã | Input / điều kiện | Kết quả mong đợi |
|---|---|---|
| V-7.1 | `npm run test:e2e` | Xanh. Test đổi theo L4-BR-3 được liệt kê ở mục dưới |
| V-7.2 | `npx tsc --noEmit` | Sạch |
| V-7.3 | `npm run build` | Thành công. First Load JS của `/timeline` tăng ≤ 2 kB so với baseline T0 |
| V-7.4 | **Kiểm tay:** chụp `/timeline` × (360, 768, 1024, 1440) × 2 theme; AC-12 trên MacBook | Không tràn ngang, không chồng chữ, mục lục dùng được ở 360. AC-12 xanh |

## Test v1 và L3 cập nhật theo L4-BR-3

| File | Test | Thay đổi | Task |
|---|---|---|---|
| `pages.spec.ts` | AC-11 timeline order | Bỏ "NOW". Thứ tự: OCT 2024 → FEB 2022 → EDUCATION. Hình học ở 360/768: 2 mục cùng lề trái, top tăng dần. Link case study có thêm `myu-id`, `event-platform` | T2 |
| `v2-l3-first-impression.spec.ts` | V-6.1 V-6.2 how I work | "0 link" → đúng 1 link `/timeline#how-i-work` | T3 |
| `content.spec.ts` | AC-7 Timeline entries, Education | Thêm lại phần Skills (7 nhóm, kiểm ở `/timeline`); "University of Information Technology (UIT)" → "University of Information Technology, VNU-HCM"; "MoMo, ZaloPay, VNPay and GHN" → "MoMo, ZaloPay, VNPay, Sacombank Pay"; thêm "Master of Computer Science", "AWS Certified Cloud Practitioner". Tên test đổi thành "AC-7 Experience, Skills, Education" | T4 |
| `motion-a11y.spec.ts` | Không JS | Thêm danh sách chữ cho `/timeline` (h1, 2 công ty, 5 ý How I work, 7 nhóm skills) | T5 |

## Báo cáo

### T1 → T5 — 2026-12-15, cloud
- Test mới `v2-l4-experience.spec.ts`, 14 test phủ V-1.1 → V-6.5 (axe và tràn ngang nằm trong `ac2-axe`, `ac15-layout`). Chạy trên code trước khi sửa (worktree tạm ở HEAD): **14/14 đỏ**. Sau khi code: **14/14 xanh**.
- Test v1 và L3 cập nhật theo L4-BR-3, đúng bảng ở trên:
  - `pages.spec.ts` AC-11: không mốc Now, thứ tự mới, 2 vị trí, link case study có thêm `myu-id`, `event-platform`.
  - `content.spec.ts`: AC-7 thành "AC-7 Experience, Skills, Education" (Skills 7 nhóm ở `/timeline`).
  - `motion-a11y.spec.ts`: danh sách chữ `/timeline` khi tắt JS.
  - `v2-l3-first-impression.spec.ts` V-6.2: đúng 1 link `/timeline#how-i-work`.
- `npx tsc --noEmit`: sạch. `npm run build`: thành công. `/timeline` **95,6 kB** (+1,1 kB so với baseline, do `SectionNav` chạy phía client; trong ngân sách 2 kB). V-7.3 đạt.
- **`npm run test:e2e` (cloud): 241 pass, 1 fail.** Ca fail là AC-12: cloud chặn linkedin.com, như mọi lần.
- **V-7.4 kiểm tay:** 8 ảnh toàn trang `/timeline` × (360, 768, 1024, 1440) × 2 theme, cộng 2 khung 360 (đầu trang, sau khi nhảy `#how-i-work`), ở `e2e/shots/v2-l4/` (không commit). Không cuộn ngang ở cả 8 khung (scrollWidth = viewport). Mục lục ở 360 là thanh ngang cuộn được; tiêu đề không bị che sau khi nhảy anchor.
- AC-12: chạy lại trên MacBook (xem mục dưới).

### AC-12 trên MacBook — 2026-12-15
- Worktree tạm `../portfolio-check` tại commit `2b02032`, user duyệt sau khi xem id và hai bản diff. `npm ci` rồi `npx playwright test --config e2e/playwright.config.ts -g "AC-12"`: **1 passed**. PDF tải được từ Nav và Hero (Home), Nav và trang Contact; link LinkedIn mở tab mới tới đúng hồ sơ.
- Worktree đã gỡ. Thư mục Portfolio của user (nhánh `feat/v2-visual-shell`) không bị đụng tới.
- **Tổng hợp lát L4: 242/242 pass** (241 trên cloud + AC-12 trên MacBook). tsc sạch, build thành công, `/timeline` 95,6 kB (+1,1 kB).
- **AC-1 → AC-7 đạt.** Cổng merge của L3 đã thoả (kỹ năng có ở `/timeline`). L3 và L4 sẵn sàng merge vào `main` theo thứ tự L3 rồi L4, khi user đồng ý.
