# Lát L3 — `first-impression`: Home cho hiring manager remote

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14), cả 5 quyết định L3-D1…D5 theo đề xuất (xem cuối mục "Quyết định"). Copy nháp duyệt cùng spec.
- **Spec mẹ:** [../spec.md](../spec.md). Lát này dẫn chiếu BR-1…BR-8 và D1–D7, không chép lại.
- **Phụ thuộc:** L1 `visual-shell` (token, primitive, DrawIn/DrawLine, ScrollReveal). L2 `case-studies` (danh sách case study, `cardResults`). D2 (tín hiệu remote). D7 (ảnh chân dung).
- **Nhánh:** `feat/v2-first-impression`, tạo từ `main` sau khi L1 và L2 đã merge (`dde3fac`).
- **Nguồn dữ kiện:** Phụ lục A của spec mẹ (CV mới), `app/lib/caseStudies.ts` (key results đã duyệt ở L2), `Docs/guide/Phase3/phase3_case_studies.json` (số liệu sản phẩm).

## Goal

Trong khoảng 30 giây trên Home, hiring manager hoặc tech lead remote trả lời được bốn câu hỏi:
1. Người này làm gì và ở mức nào?
2. Có làm remote được với múi giờ của tôi không?
3. Có bằng chứng định lượng nào không?
4. Tôi nên đọc gì tiếp?

Mỗi câu hỏi có một khối trả lời, xếp theo thứ tự trên trang.

## Business Context

- Home hiện tại vẫn là bản v1 khoác giao diện L1:
  - Tiêu đề chung chung: "Fullstack Developer designing reliable systems at scale".
  - Avatar cartoon lớn, trái với D7.
  - Dải số 223K / 317K / 270K / 4+ chỉ nói quy mô sản phẩm, không nói năng lực kỹ thuật. Số 270K thuộc Events Platform cũ, nay chỉ còn ở mục More work.
  - Có thêm 4 khối About, Skills, Journey, Currently learning. Chúng làm trang dài mà không trả lời câu hỏi của người tuyển remote.
- CV mới có sẵn bằng chứng kỹ thuật mạnh mà L2 đã đưa vào case study, nhưng Home chưa dùng: 0 lỗi / 20.100 lượt ghi, p95 1,3 s → 0,23 s, 6.500 poll → 8 query, 260+ kiểm thử.
- Người tuyển remote cần thấy rõ múi giờ và hình thức hợp tác (D2) ngay ở màn hình đầu. Hiện Home chỉ có badge "Available for work".

## User Stories

- **US-1** Là hiring manager lướt nhanh, tôi thấy ngay ở màn hình đầu: vai trò, số năm kinh nghiệm, mảng sở hữu (payments, identity, event systems), vị trí, múi giờ, hình thức làm việc.
- **US-2** Là tech lead, tôi thấy 3–4 con số kỹ thuật đo được, mỗi số dẫn tới đúng case study chứa nó.
- **US-3** Là người xem muốn đào sâu, tôi thấy 4 case study kèm 1–2 kết quả mỗi cái và vào được trang chi tiết bằng một click.
- **US-4** Là người tuyển remote, tôi thấy tóm tắt cách anh Thiện làm việc (spec-first, review, giao tiếp viết) mà không phải đọc CV.
- **US-5** Là người xem trên điện thoại hoặc tắt JS, tôi vẫn đọc được mọi khối theo đúng thứ tự.

## Functional Requirements

**FR-1 Cấu trúc Home mới.** Có 5 khối theo đúng thứ tự:

| # | Khối | Thay cho (v1) |
|---|------|---------------|
| 1 | **Hero kiểu "title block"** | Hero v1 (avatar cartoon lớn) |
| 2 | **Proof** — dải số liệu kỹ thuật | Metrics v1 (223K / 317K / 270K / 4+) |
| 3 | **Selected work** — 4 case study | Featured projects v1 |
| 4 | **How I work remotely** — 3–4 ý ngắn | About, Skills, Currently learning (bỏ khỏi Home) |
| 5 | **Contact CTA** (copy cho remote) | Contact CTA v1 |

- Khối Journey (TimelinePreview) bỏ khỏi Home theo L3-D3. Lịch sử nghề nghiệp ở trang Experience (`/timeline`, L4).
- Component Home v1 không còn dùng thì xoá: `About`, `Metrics`, `Skills`, `Learning`, `TimelinePreview` (nếu L3-D3 = bỏ).

**FR-2 Hero kiểu "title block" (điểm sáng tạo chính của lát).** Hero mô phỏng khung tên (title block) ở góc một bản vẽ kỹ thuật, theo hướng A · Engineering Blueprint của L1.

- **Bên trái:**
  - Nhãn mono "Full-stack Developer · 4+ yrs".
  - `h1` định vị.
  - Một câu phụ.
  - CTA chính "View case studies". BR-4: chỉ đây là CTA chính.
  - CTA phụ "Download Resume" (variant secondary, giữ nhãn để AC-12 không đổi).
- **Bên phải: bảng "title block".** Là một `<dl>` có viền mảnh, các ô đánh nhãn mono:

  | Nhãn | Giá trị (nháp) |
  |------|----------------|
  | NAME | Le Hoang Thien |
  | ROLE | Full-stack Developer |
  | BASED IN | Ho Chi Minh City, Vietnam |
  | TIMEZONE | GMT+7 |
  | OPEN TO | Remote · full-time |
  | OWNS | Payments · Identity · Event systems |
  | REV. | Dec 2026 (tháng cập nhật nội dung, lấy từ một hằng số) |

- **Ô ảnh (D7):**
  - Nếu có ảnh chân dung thật, ô ảnh nhỏ (khoảng 96–128 px) nằm trong title block cạnh NAME.
  - Nếu chưa có ảnh, title block không có ô ảnh, không placeholder.
  - Avatar cartoon bị gỡ khỏi Home trong lát này. File `Docs/assets/profile/avatar.png` giữ lại cho đến L5, nếu Contact còn dùng.
- **Hành vi:**
  - Viền title block vẽ bằng DrawIn của L1, chạy một lần.
  - Khi reduced-motion: hiện ngay.
  - Khi tắt JS: hiện đủ.
- **Ở 360 px:** title block xếp xuống dưới CTA, các ô thành 1 cột hai nhãn–giá trị, không cuộn ngang.

**FR-3 Proof — dải số liệu kỹ thuật.**
- 4 ô số. Mỗi ô có:
  - con số lớn (mono);
  - nhãn ngắn;
  - một dòng cách đo;
  - link "FIG. 0n →" tới case study chứa số đó.
- Proof **không chép số**: mỗi ô trỏ tới một mục `keyResults` đã duyệt ở L2 (slug + vị trí) và lấy `value` từ đó. Nhãn ngắn và dòng cách đo của Home viết riêng cho gọn (BR-1, L2-BR-1).
- Bộ số theo L3-D1. Đề xuất:

| Số | Nhãn | Cách đo | Dẫn tới |
|----|------|---------|---------|
| 0 errors | across 20,100 writes | load test, 3,000 users | `event-platform` |
| 1.3 s → 0.23 s | check-in p95 | at 3,000 requests/min | `event-platform` |
| 260+ | sandbox & concurrency tests | before the payment rollout | `myu` |
| 3 → 1 | settlement paths merged into one idempotent handler | row lock + conditional update | `myu` |

- Quy mô sản phẩm (223K+ users trên MyU ID, 317K+ transactions trên myU) giữ thành một dòng chú thích dưới dải: "In production: 223K+ users · 317K+ transactions". Số 270K+ bỏ khỏi Home vì thuộc dự án ở mục More work.
- Khi số xuất hiện, gạch kích thước (DrawLine) chạy một lần. Không đếm số chạy (count-up), vì đếm số làm screen reader đọc sai và không có giá trị bằng chứng.

**FR-4 Selected work.**
- Hiện 4 case study theo đúng thứ tự `getCaseStudies()` của L2. Mỗi mục có:
  - nhãn "FIG. 0n";
  - tiêu đề;
  - tagline;
  - 1–2 `cardResults`;
  - stack rút gọn (tối đa 4 + "+n");
  - link "Read case study".
- Bố cục: 2 cột ≥ 768 px, 1 cột ở 360. Cả mục là link (giữ cách làm của card v1).
- Link phụ "All work" → `/projects`.
- Dùng lại dữ liệu L2, không chép số vào Home.

**FR-5 How I work remotely.**
- 3–4 ý, mỗi ý một tiêu đề ngắn và 1–2 câu, tất cả lấy từ CV:
  - **Spec before code.** Written spec, ADR and impact analysis before implementation; independent review and QA before shipping.
  - **AI agents, with review.** Spec-driven workflow with AI coding agents (Claude Code); every change is reviewed and tested before it ships.
  - **Async by default.** Decisions and trade-offs written down so a team in another timezone can pick them up. *(Ý này suy ra từ cách làm spec/ADR, CV không ghi nguyên văn. Cần user xác nhận, xem L3-D4.)*
  - **Measured, not guessed.** Load tests, p95/p99 profiling and Grafana dashboards before and after a change.
- Nếu L4 đã có mục How I work, khối này thêm link "How I work →" tới đó. Nếu L4 chưa giao, không có link (tránh link chết).

**FR-6 Contact CTA cho remote.**
- Tiêu đề và câu phụ nói rõ: remote full-time, GMT+7, phản hồi qua email.
- Một nút chính "Get in touch" → `/contact`.
- Không lặp số điện thoại (BR-2).

**FR-7 Dữ liệu.**
- Nội dung Home mới (headline, câu phụ, title block, how-I-work, CTA, và danh sách proof dạng `{ slug, keyResultIndex, label, method }`) nằm trong file mới `app/lib/home.ts`. Copy lấy từ CV có chú thích `// CV 2026-12`.
- Thông tin remote (D2) thêm vào `profile` trong `app/lib/cv.ts` thành trường `remote: { location, timezone, openTo }`, để L5 dùng lại.
- `Docs/guide/Phase2/phase2_content.json` không sửa. Các khối Home v1 (`hero`, `about`, `metrics`, `learning`) thôi được Home dùng. Contact vẫn dùng phần `contact`. Dọn JSON để lát sau.

**FR-8 Metadata.**
- Home có title và description riêng cho remote, ví dụ: "Le Hoang Thien — Full-stack Developer (Remote, GMT+7)" / "Full-stack developer owning payment, identity and event systems. Node.js, React/Next.js. Open to remote full-time."
- Ảnh OG dùng ảnh chung của L1.

## Copy nháp (tiếng Anh, chờ duyệt cùng spec)

- **Nhãn:** Full-stack Developer · 4+ yrs
- **h1:** I build payment, identity and event systems that stay correct under load.
- **Câu phụ:** Full-stack developer, Node.js and React/Next.js, with production Flutter and Angular. I own systems end to end, from the spec to the dashboard that proves they work.
- **Tiêu đề Proof:** Measured in production *(eyebrow: "Proof")*
- **Tiêu đề Selected work:** Case studies *(eyebrow: "Selected work")*
- **Tiêu đề How I work:** How I work remotely *(eyebrow: "Process")*
- **CTA cuối:** "Hiring for a remote team?" / "I'm based in Ho Chi Minh City (GMT+7) and open to remote full-time roles. Email is the fastest way to reach me." / nút "Get in touch"

## Business Rules

Dẫn chiếu spec mẹ: BR-1 (không bịa số), BR-2 (không SĐT), BR-3 (tiếng Anh, không chữ nội bộ), BR-4 (một CTA chính), BR-5 (không thêm dependency), BR-6 (AA, reduced motion, không JS), BR-7 (e2e xanh), BR-8 (remote chỉ ghi điều user xác nhận). Riêng lát này:

- **L3-BR-1** Home không tự giữ con số kỹ thuật riêng. Proof và Selected work đọc `value` từ `keyResults` / `cardResults` của L2, nên một số đổi ở L2 thì Home đổi theo. Hai số quy mô (223K+, 317K+) cũng lấy từ dữ liệu L2 / Phase 3, không gõ tay.
- **L3-BR-2** Không ghi giờ chồng lấp hay khu vực múi giờ cụ thể (D2). Chỉ ghi "GMT+7" và "Remote · full-time".
- **L3-BR-3** Test v1 khẳng định Home cũ được cập nhật theo spec này. Đây là thay đổi do spec đổi, không phải sửa test cho xanh. Các test đó là: AC-5 thứ tự khối và nút "View Projects"; AC-8 dải 223K / 317K / 270K / 4+; danh sách chữ Home khi tắt JS trong `motion-a11y`. Danh sách cụ thể ghi ở tasks.md.

## Permissions

Site tĩnh công khai, không đăng nhập.

## Integrations

Không có dịch vụ ngoài mới.

## Non Functional Requirements

- AA ở cả hai theme. Chữ trong title block và proof đạt tương phản ≥ 4,5:1.
- Không cuộn ngang ở 360 / 768 / 1024 / 1440.
- LCP của Home không tệ hơn v1: bỏ ảnh avatar lớn nên kỳ vọng tốt hơn. First Load JS của `/` không tăng quá 2 kB so với `main` hiện tại. Mọi khối render phía server.
- Màn hình đầu ở 1440×900 chứa đủ: h1, CTA chính, title block (TIMEZONE, OPEN TO). Ở 390×844 chứa h1 và CTA chính.
- Chuyển động chỉ là draw-in một lần; không animation vô hạn (giữ test AC-5 v1).

## Acceptance Criteria

- **AC-1 Cấu trúc.** Home có đúng một `h1` và 5 khối theo thứ tự FR-1. Không còn các khối About, Skills, Currently learning (và Journey nếu L3-D3 = bỏ). Khối cuối trước footer là Contact CTA.
- **AC-2 Màn hình đầu.**
  - Ở 1440×900 thấy được h1, CTA chính "View case studies" và title block có "GMT+7", "Remote".
  - Ở 390×844 thấy được h1 và CTA chính.
  - Chỉ một CTA chính (BR-4). "Download Resume" vẫn tải PDF (AC-12 v1 giữ nguyên).
- **AC-3 Tín hiệu remote.** Title block là `<dl>` có đủ các nhãn FR-2. Giá trị đúng D2. Không có chữ "overlap" hay giờ làm việc cụ thể. Không có số điện thoại.
- **AC-4 Proof.**
  - 4 ô số đúng bảng L3-D1 đã duyệt. Mỗi ô có link tới đúng slug case study.
  - Mỗi số có trong bảng đối chiếu nguồn của validation.md.
  - Dòng quy mô có 223K+ và 317K+.
  - Không còn 270K+ trên Home.
- **AC-5 Selected work.** 4 mục, đúng thứ tự, tiêu đề và `cardResults` khớp dữ liệu L2, link "Read case study" đúng slug. Link "All work" tới `/projects`.
- **AC-6 How I work.** 3–4 ý đúng copy đã duyệt. Không có link chết.
- **AC-7 Ảnh.** Không còn avatar cartoon trên Home. Nếu có ảnh thật (D7): ảnh có `alt` và tải thành công. Nếu không có ảnh: không có `<img>` chân dung nào.
- **AC-8 Chuyển động và a11y.**
  - Draw-in chạy một lần.
  - Reduced-motion: không animation dài hơn 10 ms.
  - Tắt JS: đọc được đủ chữ của 5 khối.
  - axe: 0 violation ở 2 theme × (360, 1440).
  - Không tràn ngang ở 4 độ rộng.
- **AC-9 Chất lượng giao.** `npm run test:e2e` xanh (test v1 cập nhật theo L3-BR-3). `tsc --noEmit` và `npm run build` sạch. Ngân sách JS theo NFR.

## Out Of Scope

- Trang Experience, nhóm kỹ năng, học vấn và chứng chỉ, mục How I work đầy đủ: thuộc L4.
- Trang Contact cho remote, CV PDF mới: thuộc L5.
- Ảnh chân dung thật: user chưa gửi. Khi có ảnh, thêm bằng một CHG nhỏ (ô ảnh trong title block, Contact, OG) mà không cần sửa spec.
- Dọn `phase2_content.json`. Ảnh OG riêng cho Home.

## Quyết định cần user chốt

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **L3-D1** | Bộ 4 số proof trên Home | Bảng FR-3: 0 errors / 20,100 writes · p95 1.3 s → 0.23 s · 260+ tests · 3 → 1 settlement paths. Quy mô 223K+ / 317K+ thành một dòng chú thích. Bốn số chỉ đến từ 2 case study (event platform, myU) vì đây là hai nơi có số kỹ thuật mạnh nhất. Identity và HRM vẫn hiện ở Selected work. Phương án khác: thay "3 → 1" bằng "~6,500 polls → 8 queries", hoặc thay một số bằng "100 concurrent registrations, 0 lost" (HRM) để mỗi ô một case study. |
| **L3-D2** | Định vị trong `h1` | "I build payment, identity and event systems that stay correct under load." Bám câu summary của CV: "owning payment, identity and event systems", "correctness under concurrency". |
| **L3-D3** | Khối Journey (3 mốc kinh nghiệm) trên Home | **Bỏ.** Nav đã có Experience, và Home ngắn thì đọc nhanh hơn. Phương án giữ: một dòng gọn "HungHau Holdings · DXC Technology → Experience". |
| **L3-D4** | Ý "Async by default" trong How I work | CV không ghi nguyên văn; đây là suy ra từ spec/ADR. **Giữ** nếu user xác nhận đúng cách làm việc thật; không thì bỏ, còn 3 ý. |
| **L3-D5** | Nhãn CTA chính: "View case studies" (mới) hay "View Projects" (v1) | **"View case studies"**: khớp nội dung L2 và cách gọi của người tuyển. Test AC-5 v1 cập nhật theo L3-BR-3. |

**Kết quả duyệt (2026-12-14):** user duyệt toàn bộ theo đề xuất.
- **L3-D1:** proof = 0 errors / 20,100 writes · p95 1.3 s → 0.23 s · 260+ tests · 3 → 1 settlement paths; dòng quy mô 223K+ / 317K+.
- **L3-D2:** h1 "I build payment, identity and event systems that stay correct under load."
- **L3-D3:** bỏ khối Journey khỏi Home; xoá `TimelinePreview.tsx`.
- **L3-D4:** giữ ý "Async by default" (How I work có 4 ý).
- **L3-D5:** CTA chính "View case studies".

## Phạm vi ảnh hưởng dự kiến

- **Sửa:** `app/page.tsx`, `app/components/home/Hero.tsx`, `app/components/home/FeaturedProjects.tsx`, `app/components/home/ContactCta.tsx`, `app/lib/cv.ts` (thêm `profile.remote`), `app/layout.tsx` hoặc metadata của `/` (FR-8).
- **Thêm:** `app/lib/home.ts`, `app/components/home/Proof.tsx`, `app/components/home/HowIWork.tsx`, `app/components/home/TitleBlock.tsx`.
- **Xoá:** `app/components/home/{About,Metrics,Skills,Learning,TimelinePreview}.tsx` (TimelinePreview tuỳ L3-D3).
- **Test bị ảnh hưởng:**
  - `content.spec.ts`: AC-5 thứ tự khối, chữ "Fullstack Developer", "View Projects"; AC-8 dải 4 số.
  - `motion-a11y.spec.ts`: danh sách chữ Home khi tắt JS.
  - `pages.spec.ts` AC-12: giữ nguyên, vì nhãn "Download Resume" không đổi.
- **Test mới:** `e2e/tests/v2-l3-first-impression.spec.ts`.
- **Không đụng:** case study và `/projects` (L2), `/timeline` (L4), `/contact` (L5), `package.json`.
