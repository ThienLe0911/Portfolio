# Tasks — L2 `case-studies`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14). Triển khai trên nhánh `feat/v2-case-studies` (tạo từ L1).
- **Spec:** [spec.md](spec.md) (đã duyệt 2026-12-14, gồm L2-D1…D5).
- **Nhánh:** `feat/v2-case-studies`, tạo từ L1 (`feat/v2-visual-shell-lxdt3t`) theo đề xuất (b) đã duyệt 2026-12-14. Merge riêng sau khi L1 đã merge; rollback = revert merge.
- **Vòng tự kiểm chứng (SPDD):** mỗi task viết hoặc cập nhật test cho các ca của nó trong `validation.md` → chạy thấy **đỏ** → code → chạy **xanh** → `npx tsc --noEmit` → chạy lại toàn bộ `npm run test:e2e`. Task chỉ "xong" khi các ca của nó xanh.
- **Cổng duyệt nội dung:** T1 cho ra bản nháp copy tiếng Anh của 4 case study, kèm bảng đối chiếu nguồn số liệu. **User duyệt T1 trước khi T4 đưa copy vào code.**
- **Thực thi:** tuần tự, tôi tự làm. Các task dùng chung `caseStudies.ts`, `projects.ts` và trang chi tiết, nên không đủ điều kiện giao subagent song song. Ngoại lệ là T6 (4 sơ đồ độc lập): có thể giao subagent nếu user muốn.

| # | Task | FR / AC | File chính | Ca kiểm thử | Test v1 cập nhật |
|---|------|---------|------------|-------------|------------------|
| T0 | Baseline: `npm run test:e2e` (kỳ vọng 214 pass trên máy có mạng ra LinkedIn), `npm run build` (First Load JS chung và của `/projects/[slug]`), ghi vào validation.md | AC-6 | — | V-6.3 (baseline) | — |
| T1 | **Nháp nội dung** cho 4 case study theo FR-2 (tóm tắt, key results, context, problem, decisions, results, my role, tagline, impact cho card) và mục More work, kèm bảng đối chiếu nguồn mọi con số. Lưu ở `content-draft.md`. **Chờ user duyệt.** (Nháp xong 2026-12-14, chờ duyệt.) | FR-1, FR-2, FR-4 · L2-BR-1…3 | `Docs/features/portfolio-v2/case-studies/content-draft.md` | V-3.1 (bảng nguồn) | — |
| T2 | Kiểu dữ liệu mới cho `ProjectStory` (`period`, `keyResults[]`, `context`, `problem`, `decisions[]`, `results`, `role`, `figure`, `categories` mới); cập nhật Phase 3 JSON (thêm `event-platform`, gỡ `face-verification`, `events` chuyển trạng thái "more-work"); `projects.ts`: `getCaseStudies()`, `getMoreWork()`, bộ lọc mới. Bỏ nhánh `isConcept`. | FR-1, FR-5, FR-6 | `app/lib/{caseStudies,projects}.ts`, `phase3_case_studies.json` | V-1.1, V-5.4 | `helpers.ts` (SLUGS, ROUTES) |
| T3 | Chuyển hướng 308 trong `next.config.js`: `/projects/face-verification` → `/projects`, `/projects/events` → `/projects#more-work` | FR-5 · AC-1 | `next.config.js` | V-1.2, V-1.3 | `ac4-nav.spec.ts`, `v2-l1-shell.spec.ts` (bỏ route `face-verification`) |
| T4 | Trang chi tiết theo FR-2: đầu trang (nhãn FIG., role, period, stack), Key results, 5 phần có mục lục (Context, Problem, Decisions, Results, My role), Related. Đưa copy đã duyệt ở T1 vào `caseStudies.ts`. | FR-2, FR-6, FR-7 · AC-2, AC-3 | `app/projects/[slug]/page.tsx`, `SectionNav.tsx`, `caseStudies.ts` | V-2.1 → V-2.5, V-3.2 → V-3.4 | `pages.spec.ts` (AC-10: 6 mục → 5 mục, scroll-spy theo id mới) |
| T5 | D3 và stack: Ngôi Nhà Hùng Hậu ghi SQL Server ở case study và ở dòng Ngôi Nhà Hùng Hậu trong `cv.ts`; tên hiển thị "Ngôi Nhà Hùng Hậu" (L2-D4); giữ Edge.js ở myU (L2-D1) | FR-6 · AC-3 | `app/lib/{caseStudies,cv}.ts` | V-3.3, V-3.4 | `content.spec.ts` (D6: MySQL → SQL Server cho HH; Edge.js giữ) |
| T6 | 4 sơ đồ SVG kiểu bản vẽ (settlement gộp; cache single-flight cho leaderboard; OTP ZNS → SMS; chuỗi middleware trace/audit của HRM), dùng `DrawIn` của L1, `role="img"` và `aria-label` | FR-3 · AC-4 | `app/components/project/figures/*.tsx` | V-4.1 → V-4.4 | — |
| T7 | Trang Work: 5 chip mới, card mới (impact, 2–3 số, stack rút gọn), mục `#more-work`, gỡ khối Face Verification | FR-4 · AC-5 | `app/projects/page.tsx`, `ProjectsExplorer.tsx` | V-5.1 → V-5.4 | `pages.spec.ts` (AC-9: chip, thứ tự card, khối concept); `motion-a11y.spec.ts` (danh sách tiêu đề khi không JS) |
| T8 | Hồi quy: e2e, axe, tsc, build, ngân sách JS; chụp ảnh 4 case study + Work × 4 độ rộng × 2 theme và xem bằng mắt; cập nhật validation.md | AC-1 → AC-6 | — | V-6.1 → V-6.4 + toàn bộ | — |

## Tiến độ

- **T0** xong 2026-12-14 (baseline dùng lại số đo L1, code không đổi).
- **T1** xong: nội dung được duyệt 2026-12-14 (X3, X4, X5 có sửa; xem đầu `content-draft.md`).
- **T2 + T3** xong 2026-12-14, chung một commit `L2 T2+T3`. Lệch so với bảng trên:
  - Danh sách chip lọc nằm trong dữ liệu (`projectFilters`), nên chip mới (All, Payments, Identity, Real-time & performance, Internal tools) đã hiện ngay từ T2. V-5.1 vì thế chuyển từ T7 sang T2. T7 còn lại: card mới và mục More work.
  - Trạng thái tạm thời của nhánh: `/projects` và Home hiện 3 case study (myU, MyU ID, Hung Hau House). Events Platform tạm không hiện cho tới khi T7 dựng mục More work. Campus event platform có trong JSON nhưng chưa có nội dung nên chưa có trang; T4 thêm.
  - Khối Concept (Face Verification) đã gỡ khỏi `/projects` và trang chi tiết; bỏ trường `isConcept`, thay bằng `kind: 'case-study' | 'more-work'`.
- **T4 + T5** xong 2026-12-14, chung một commit `L2 T4+T5`:
  - Trang chi tiết theo FR-2: nhãn "CASE STUDY · FIG. 0n"; Role, Period, Stack; Key results thay "By the numbers"; 5 phần có mục lục; mỗi Decision có Choice, Why, Trade-off.
  - Copy đã duyệt nằm trong `caseStudies.ts` (gỡ `sections`, `skills` của v1); tiêu đề mới trong Phase 3 JSON.
  - D3: HRM và dòng HRM trong `cv.ts` ghi SQL Server. Edge.js giữ (L2-D1).
  - Trạng thái tạm thời: card ở `/projects` vẫn dùng số Phase 3 (event platform chưa có số trên card) cho tới T7. Vị trí sơ đồ để T6.
- **T6** xong 2026-12-14, commit `L2 T6`:
  - 4 sơ đồ dựng bằng HTML/CSS thay vì SVG tọa độ cố định, để xếp dọc gọn ở 360px mà không phải cuộn ngang. V-4.1 vẫn đạt vì cho phép "svg (hoặc phần tử) có `role="img"`".
  - Component `app/components/project/figures/CaseFigure.tsx`, đặt đầu phần Decisions. Khung hộp và đường nối dùng `DrawIn`/`DrawLine` của L1.
- **T7** xong 2026-12-14: card dùng `cardResults` (giá trị lấy từ key results, nhãn rút ngắn ghi rõ trong dữ liệu), link đổi thành "Read case study", mục `#more-work` cho Events Platform (không bị chip lọc, không có link chi tiết).
- **T8** xong 2026-12-14 trên cloud, xem validation.md › Báo cáo T7 + T8. AC-12 đã chạy lại trên MacBook tại `ef2ecfa`: xanh (validation.md › AC-12 trên MacBook).
- **Phát hiện ngoài phạm vi (2026-12-14):** test `ac15-layout` báo lỗi console `GET /favicon.ico 404` trên các route. Code L1 (`81d21e0`) chạy lại cũng đỏ y hệt, nên lỗi có từ trước, không do L2. Nguyên nhân: site chưa có favicon, và Chromium trên cloud đôi khi tự xin `/favicon.ico`. Lỗi chập chờn: lần chạy full ở T7 lại xanh. Đề xuất một CHG nhỏ: thêm `app/icon.svg` (monogram LHT). **User đã duyệt 2026-12-14 → CHG-icon, xong** (xem validation.md › CHG-icon).

## Thứ tự và phụ thuộc

T0 → T1 (**chờ duyệt nội dung**) → T2 → T3 → T4 → T5 → T6 → T7 → T8.

T2 và T3 không cần nội dung nên có thể làm trong lúc user đọc T1. T4 chỉ bắt đầu khi T1 đã được duyệt.

## Ngoài task (ghi lại để không quên)

- Home (L3) tự hiện 4 case study mới qua `getFeaturedProjects()`; dải số 270K trên Home vẫn nhắc Events Platform cho tới khi L3 làm lại Home.
- L2-D1 giữ Edge.js là ngoại lệ so với BR-1. Nếu sau này CV thêm lại Edge.js thì ngoại lệ tự hết.
