# Lát L2 — `case-studies`: bộ case study theo CV mới

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14), kèm kết quả L2-D1…D5 ở cuối mục "Quyết định". tasks.md và validation.md đã duyệt cùng ngày.
- **Spec mẹ:** [../spec.md](../spec.md). Lát này dẫn chiếu BR-1…BR-8 và D1–D7, không chép lại.
- **Phụ thuộc:** L1 `visual-shell` (token, primitive, draw-in, 404). D3 (SQL Server), D4 (bộ case study).
- **Nguồn dữ kiện:** Phụ lục A của spec mẹ (CV mới) và `Docs/guide/Phase3/phase3_case_studies.json`, nguồn của các số liệu sản phẩm đã có.

## Goal

Hiring manager mở một case study và trong khoảng 2 phút thấy được bốn điều: vấn đề kỹ thuật thật, quyết định anh Thiện đã đưa ra và lý do, đánh đổi phải chấp nhận, kết quả đo được.

Bộ case study đổi theo D4 thành 4 case study, viết theo một cấu trúc chung:
- **Payments** (myU)
- **Event platform và hiệu năng** (mới)
- **Identity** (MyU ID)
- **HRM** (Ngôi Nhà Hùng Hậu)

## Business Context

- Case study v1 viết chung chung kiểu "stable transaction flows, strong incident visibility". Chúng không có quyết định cụ thể, không có số đo kỹ thuật và không nói rõ phần việc của chủ site. Với người tuyển remote, đây là phần dễ mất điểm nhất: họ không phỏng vấn trực tiếp được nên đọc case study để đánh giá cách suy nghĩ.
- CV mới có sẵn bằng chứng mạnh mà site chưa dùng:
  - 1 handler idempotent thay 3 đường settlement trùng, kèm 260+ kiểm thử.
  - 0 lỗi trên 20.100 lượt ghi khi 3.000 user dùng cùng lúc.
  - 6.500 lượt poll chỉ sinh 8 query.
  - p95 1,3 s → 0,23 s.
  - Fallback ZNS → SMS.
  - 100 đăng ký đồng thời mà không trùng, không mất bản ghi.
- Dữ liệu v1 lệch CV ở ba chỗ: Ngôi Nhà Hùng Hậu ghi MySQL (D3 chốt SQL Server); site còn Face Verification (D4 gỡ); site chưa có event & minigame platform.

## User Stories

- **US-1** Là tech lead, tôi đọc một case study theo đúng thứ tự: bối cảnh → vấn đề → quyết định → đánh đổi → kết quả, và biết phần nào do ứng viên làm.
- **US-2** Là hiring manager lướt nhanh, tôi thấy ngay 3–4 con số kết quả ở đầu trang mà không phải đọc hết.
- **US-3** Là người xem trang Work, tôi lọc được case study theo mảng (payments, identity, real-time & performance, internal tools) và thấy các dự án phụ ở mục "More work" gọn.
- **US-4** Là người xem trên điện thoại, tôi nhảy giữa các phần bằng mục lục như v1.

## Functional Requirements

**FR-1 Bộ case study (D4).**

| Slug | Tiêu đề hiển thị | Thay cho |
|---|---|---|
| `myu` | myU — Payments & checkout | Case study myU v1, viết lại quanh payment correctness và luật checkout |
| `event-platform` | Campus event platform | Mới: event & minigame platform, gồm phần hiệu năng |
| `myu-id` | MyU ID — Identity | Case study MyU ID v1, viết lại quanh device verification, OTP qua ZNS và fallback SMS |
| `hung-hau-house` | Ngôi Nhà Hùng Hậu — Internal HRM | Case study Hung Hau House v1, viết lại quanh HRM, SSO, real-time và SQL Server |

- Giữ slug cũ để link đã chia sẻ không gãy. Thêm một slug mới là `event-platform`.
- Tiêu đề và tagline ở bảng trên là bản nháp; chốt câu chữ ở bước viết nội dung (T-nội dung trong tasks.md), user duyệt nội dung trước khi merge.

**FR-2 Cấu trúc chung của một case study.** Mỗi trang có các phần sau, theo đúng thứ tự:
1. **Đầu trang:** nhãn "CASE STUDY · FIG. 0n", tiêu đề, một câu tóm tắt, vai trò của chủ site (theo CV), thời gian, stack.
2. **Key results:** 2–4 con số kết quả kèm nhãn ngắn. Số lấy từ CV hoặc Phase 3 (BR-1).
3. **Context:** sản phẩm là gì, ai dùng, quy mô.
4. **Problem:** rủi ro hoặc giới hạn kỹ thuật cụ thể.
5. **Decisions:** 2–4 quyết định. Mỗi quyết định có ba ý: chọn gì, vì sao, đánh đổi.
6. **Results:** kết quả đo được, cách đo (load test, kiểm thử sandbox…) và việc còn để lại.
7. **My role:** phần việc của chủ site, phân biệt rõ với việc của nhóm.

Mục lục "On this page" giữ hành vi v1 (anchor, scroll-spy, không JS vẫn nhảy được), nay có 5 mục: Context, Problem, Decisions, Results, My role. "Key results" và "Related" giữ vị trí như v1.

**FR-3 Sơ đồ kiểu bản vẽ.** Mỗi case study có một sơ đồ kiến trúc hoặc luồng nhỏ (SVG viết tay trong code, không ảnh, không thư viện), gắn nhãn "FIG. n", dùng draw-in của L1.
- Ví dụ: luồng settlement trước và sau khi gộp; cache single-flight cho leaderboard; OTP qua ZNS rồi fallback SMS; chuỗi middleware trace và audit của HRM.
- Sơ đồ có `role="img"` và `aria-label` mô tả đủ nội dung; ở màn hình 360 px vẫn đọc được (xếp dọc hoặc cuộn ngang nội bộ có nhãn).
- Đây là phần "sáng tạo" chính của lát. Nếu user chọn bỏ (L2-D2), FR-3 rơi khỏi phạm vi.

**FR-4 Trang Work (`/projects`).**
- Chip lọc đổi thành: **All**, **Payments**, **Identity**, **Real-time & performance**, **Internal tools**. Mỗi case study có thể thuộc nhiều nhóm. Giữ hành vi chip của v1 (aria-pressed, dòng trạng thái, không JS vẫn thấy đủ).
- Card case study: tiêu đề, tagline, một câu impact, 2–3 con số, stack rút gọn và link "Read case study".
- Thêm mục **More work** dưới lưới case study, gồm các dự án không có trang chi tiết. Hiện tại là Events Platform cũ: 1–2 dòng mô tả kèm số đo đã có (48 events, 270K+ responses).

**FR-5 Gỡ và chuyển hướng (D4).**
- Gỡ Face Verification khỏi dữ liệu, trang Work và trang chi tiết.
- `/projects/face-verification` chuyển hướng 308 về `/projects`.
- `/projects/events` chuyển hướng 308 về `/projects#more-work`.
- Chuyển hướng khai báo ở `next.config` (không thêm dependency). Lý do giữ chuyển hướng thay vì để 404 nằm ở L2-D3.

**FR-6 Dữ liệu.**
- Nội dung kể chuyện mới nằm trong `app/lib/caseStudies.ts`, viết lại theo kiểu FR-2: các trường `context`, `problem`, `decisions[]`, `results`, `role`, `keyResults[]`, `period`, `figure`.
- Số liệu sản phẩm cũ (orders, users, OTP…) giữ trong Phase 3 JSON. Số đo kỹ thuật từ CV ghi trong `keyResults`, mỗi số có chú thích nguồn trong code (`// CV 2026-12`).
- Thêm `event-platform` vào Phase 3 JSON (metrics rỗng, vì số liệu nằm ở `keyResults`). Gỡ `face-verification`. `events` chuyển sang trạng thái "more-work".
- **D3:** stack của Ngôi Nhà Hùng Hậu ghi **SQL Server**, ở cả case study và mục Ngôi Nhà Hùng Hậu trong `app/lib/cv.ts`, để không trang nào còn ghi MySQL cho dự án này. Phần còn lại của `cv.ts` (nhóm kỹ năng, kinh nghiệm) để L4 làm.
- **Edge.js** ở stack myU: **giữ** (L2-D1). Đây là ngoại lệ có chủ đích so với BR-1: user xác nhận myU dùng Edge.js dù CV mới không nhắc.

**FR-7 Metadata.** Mỗi case study có title và description riêng. Ảnh OG dùng ảnh chung của L1; ảnh OG riêng cho từng case study nằm ngoài phạm vi.

## Business Rules

Dẫn chiếu spec mẹ: BR-1 (không bịa số), BR-2 (không SĐT), BR-3 (tiếng Anh, không chữ nội bộ), BR-4 (mỗi trang một CTA chính), BR-5 (không thêm dependency), BR-6 (AA, reduced motion, không JS), BR-7 (e2e xanh). Riêng lát này:

- **L2-BR-1** Mỗi con số trên trang phải truy được về CV mới hoặc Phase 3 JSON. Không làm tròn theo hướng có lợi: viết "260+", "~6,500" đúng như CV.
- **L2-BR-2** Không nêu tên khách hàng, đối tác hay dữ liệu nội bộ ngoài những gì CV đã công khai. Tên cổng thanh toán và Zalo ZNS, Azure AD đã có trong CV nên được nêu.
- **L2-BR-3** "My role" chỉ nhận những việc CV ghi là của chủ site ("led", "built", "added"…). Việc của nhóm viết là việc của nhóm.
- **L2-BR-4** Test v1 khẳng định dữ liệu cũ (Face Verification, 6 mục mục lục, MySQL cho Hung Hau, chip lọc v1) được cập nhật theo spec này. Đây là thay đổi do spec đổi, không phải sửa test cho xanh. Danh sách cụ thể nằm ở tasks.md và validation.md.

## Permissions

Site tĩnh công khai, không đăng nhập.

## Integrations

Không có dịch vụ ngoài mới. Chuyển hướng dùng `redirects()` của Next.js.

## Non Functional Requirements

- AA ở cả hai theme. Sơ đồ SVG dùng token màu, chữ trong sơ đồ đạt tương phản ≥ 4,5:1.
- Không cuộn ngang ở 4 độ rộng, trừ vùng cuộn nội bộ có nhãn của sơ đồ.
- First Load JS của `/projects/[slug]` tăng ≤ 5 kB so với L1. Sơ đồ render phía server, không cần JS.
- Mỗi case study đọc trong khoảng 2–4 phút (~500–900 từ).

## Acceptance Criteria

- **AC-1 Bộ case study.** `/projects/{myu,event-platform,myu-id,hung-hau-house}` trả 200 với nội dung mới. `/projects/face-verification` chuyển hướng 308 về `/projects`; `/projects/events` chuyển hướng 308 về `/projects#more-work`. Slug sai vẫn ra 404 của L1.
- **AC-2 Cấu trúc.** Mỗi case study có đủ 7 phần FR-2 theo đúng thứ tự, đúng một `h1`, và mục lục 5 mục chạy được (anchor không bị header che, scroll-spy, không JS vẫn nhảy được).
- **AC-3 Số liệu.** Mỗi case study có 2–4 key results (nới từ 3–4 sau X5 ngày 2026-12-14: HRM chỉ có 2 số đo); mọi con số có trong bảng đối chiếu nguồn của validation.md. Không trang nào ghi MySQL cho Ngôi Nhà Hùng Hậu; Ngôi Nhà Hùng Hậu ghi SQL Server.
- **AC-4 Sơ đồ** (nếu giữ FR-3). Mỗi case study có 1 sơ đồ `role="img"` với `aria-label` khác rỗng. Draw-in chạy một lần; tắt khi reduced-motion; tắt JS vẫn hiện đủ. Không tràn ngang ở 360.
- **AC-5 Trang Work.** Có 5 chip FR-4 với hành vi như v1. Card đúng nội dung FR-4. Mục `#more-work` có Events Platform. Không còn Face Verification ở bất kỳ route nào.
- **AC-6 Chất lượng giao.** `npm run test:e2e` xanh (test v1 cập nhật theo L2-BR-4); axe 0 violation trên mọi case study × 2 theme × (360, 1440); `tsc --noEmit` và `npm run build` sạch; ngân sách JS theo NFR.

## Out Of Scope

- Home mới, gồm dải số liệu 223K / 317K / 270K và mục Featured projects. Đây là việc của L3. Mục Featured trên Home vẫn lấy từ `getFeaturedProjects()` nên sẽ tự hiện 4 case study mới.
- Nhóm kỹ năng, kinh nghiệm, học vấn và mục How I work (L4). Riêng một dòng stack Ngôi Nhà Hùng Hậu trong `cv.ts` sửa ở lát này vì D3.
- Ảnh OG riêng cho từng case study; ảnh chụp màn hình sản phẩm.
- Case study cho DXC (Angular): hiện chỉ có ở Experience. Có thể bổ sung sau nếu user muốn.

## Quyết định cần user chốt

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **L2-D1** | **Edge.js** ở stack myU. Năm 2026-10 user yêu cầu thêm vào; CV mới không còn nhắc. | **Bỏ**, theo BR-1 (CV là nguồn sự thật). Nếu muốn giữ, user bổ sung vào CV. |
| **L2-D2** | Sơ đồ kiểu bản vẽ cho mỗi case study (FR-3). Đây là điểm sáng tạo nhưng tốn công nhất. | **Làm**: 4 sơ đồ SVG đơn giản, mỗi sơ đồ 5–8 khối. |
| **L2-D3** | Slug bị gỡ (`face-verification`, `events`): chuyển hướng hay 404. | **Chuyển hướng 308**: gần như không tốn gì và không làm gãy link đã gửi trong hồ sơ cũ (nếu có). |
| **L2-D4** | Tên hiển thị của HRM: "Hung Hau House" (v1) hay "Ngôi Nhà Hùng Hậu" (CV mới, có dấu). | **"Ngôi Nhà Hùng Hậu"** khớp CV; tagline tiếng Anh "Internal HRM & content platform". Slug giữ `hung-hau-house`. |
| **L2-D5** | Link live và deeplink của HRM (`hrm.hexagon.xyz`) dẫn tới trang đăng nhập nội bộ. | **Giữ** như v1, đã được user chấp nhận ở v1. Nếu đây là hệ thống chỉ dành cho nhân viên, cân nhắc gỡ. |

**Kết quả duyệt (2026-12-14):**
- **L2-D1:** **giữ Edge.js** ở stack myU (user chọn, khác đề xuất). Ghi là ngoại lệ so với BR-1.
- **L2-D2:** làm 4 sơ đồ kiểu bản vẽ (FR-3 trong phạm vi).
- **L2-D3:** chuyển hướng 308 cho `face-verification` và `events`.
- **L2-D4:** tên hiển thị "Ngôi Nhà Hùng Hậu", slug giữ `hung-hau-house`.
- **L2-D5:** giữ link live và deeplink của HRM.

## Phạm vi ảnh hưởng dự kiến

- **Sửa:** `app/lib/caseStudies.ts`, `app/lib/projects.ts`, `app/lib/cv.ts` (một dòng, D3), `Docs/guide/Phase3/phase3_case_studies.json`, `app/projects/page.tsx`, `app/components/projects/ProjectsExplorer.tsx`, `app/projects/[slug]/page.tsx`, `app/components/project/SectionNav.tsx` (nếu cần), `next.config.*` (redirects).
- **Thêm:** component sơ đồ (vd. `app/components/project/figures/*.tsx`), mục More work.
- **Test bị ảnh hưởng:**
  - `helpers.ts`: ROUTES và SLUGS.
  - `pages.spec.ts`: AC-9 chip và Face Verification, AC-10 mục lục 6 mục.
  - `content.spec.ts`: D6 stack (MySQL → SQL Server; Edge.js giữ nguyên), MSSQL.
  - `motion-a11y.spec.ts`: danh sách tiêu đề `/projects` khi không JS.
  - `ac4-nav.spec.ts`, `v2-l1-shell.spec.ts`: route `face-verification`.
- **Không đụng:** Home (L3), Timeline/Experience ngoài một dòng D3 (L4), Contact (L5), `package.json`.
