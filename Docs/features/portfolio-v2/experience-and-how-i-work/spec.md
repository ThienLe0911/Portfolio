# Lát L4 — `experience-and-how-i-work`: Experience, kỹ năng, học vấn và How I work

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15) theo đề xuất, gồm L4-D1…D6 và [content-draft.md](content-draft.md) (Y1–Y3). Xem cuối mục "Quyết định".
- **Spec mẹ:** [../spec.md](../spec.md). Lát này dẫn chiếu BR-1…BR-8 và D1–D7, không chép lại.
- **Phụ thuộc:** L1 `visual-shell`. L3 `first-impression`: cổng merge của L3 đòi L4 đưa kỹ năng lên trang Experience, và mục How I work trên Home cần link tới mục đầy đủ ở đây.
- **Nhánh:** `feat/v2-experience-and-how-i-work`, tạo từ L3 (`feat/v2-first-impression`, `7097630`). Thứ tự merge vào `main`: L3 rồi L4, cùng một đợt. Rollback bằng revert từng merge.
- **Nguồn dữ kiện:** Phụ lục A của spec mẹ (CV mới 2026-12, bản tóm tắt tiếng Việt). Copy tiếng Anh viết lại từ đó, theo cách L2 đã làm, và cần user duyệt ([content-draft.md](content-draft.md)).
  - Nguyên văn tiếng Anh của CV mới không có trong repo.
  - `public/resume/…pdf` hiện vẫn là **CV cũ**: "Fullstack Developer", "4 years", không có event platform, Sacombank Pay hay Master's. File này do L5 thay (D5), không thuộc L4.

## Goal

Trên trang Experience (`/timeline`, nav "Experience"), người tuyển remote kiểm tra được độ phù hợp trong khoảng 2 phút. Họ thấy:
- đã làm ở đâu, vai trò gì, sở hữu mảng nào, kèm kết quả đo được;
- kỹ năng nhóm theo CV mới;
- học vấn và chứng chỉ;
- **cách anh Thiện làm việc**: spec-first, AI agent có review, rollout an toàn, đo đạc, giao tiếp viết. Mỗi ý có bằng chứng dẫn tới case study.

## Business Context

- Trang Experience hiện là timeline v1:
  - 3 mốc: "Now — Growing toward system design", HungHau, DXC.
  - Highlight chép theo CV cũ: "MoMo, ZaloPay, VNPay and GHN", chưa có Sacombank Pay, event platform hay các số đo kỹ thuật.
  - Phần học vấn chỉ có bằng cử nhân.
- Dữ liệu chi tiết trong `app/lib/cv.ts` (`experience[].projects[].bullets`, `skillGroups`) theo CV cũ, và **không trang nào render** phần bullets.
- Sau L3, khối Skills rời Home. Cổng merge của L3 bắt L4 phải đưa kỹ năng lên lại trước khi L3 vào `main`.
- Spec mẹ coi **How I work** là điểm khác biệt khi ứng tuyển remote. L3 chỉ có bản tóm tắt 4 ý; L4 làm bản đầy đủ có bằng chứng.

## User Stories

- **US-1** Là hiring manager, tôi thấy hai vị trí (HungHau, DXC) với thời gian, vai trò, stack và các việc chính theo mảng. Việc nào có case study thì có link.
- **US-2** Là tech lead, tôi đọc mục How I work và thấy mỗi cách làm đi kèm bằng chứng cụ thể, không phải khẩu hiệu.
- **US-3** Là recruiter, tôi quét kỹ năng theo 7 nhóm của CV, và thấy học vấn, chứng chỉ.
- **US-4** Là người xem trên điện thoại hoặc tắt JS, tôi vẫn đọc đủ theo đúng thứ tự.
- **US-5** Là người xem Home, tôi bấm "How I work →" và tới đúng mục How I work đầy đủ.

## Functional Requirements

**FR-1 Cấu trúc trang `/timeline`.** Có 6 khối theo thứ tự:

| # | Khối | id | Thay cho (v1) |
|---|------|----|---------------|
| 1 | Đầu trang: eyebrow, `h1`, một câu tóm tắt | — | Đầu trang timeline |
| 2 | **Experience**: 2 vị trí, mới → cũ | `experience` | Timeline 3 mốc |
| 3 | **How I work**: 5 cách làm, mỗi cách có bằng chứng | `how-i-work` | (mới) |
| 4 | **Skills**: 7 nhóm theo CV | `skills` | Skills trên Home (v1, đã gỡ ở L3) |
| 5 | **Education & certifications** | `education` | Education (chỉ có cử nhân) |
| 6 | CTA cuối trang → `/contact` | — | CTA cuối trang |

- Có mục lục nhỏ "On this page" với 4 anchor (Experience, How I work, Skills, Education). Tái dùng `SectionNav` của case study nếu hợp; không thì dùng danh sách link thường. Tắt JS vẫn nhảy được.
- Bỏ mốc "Now — Growing toward system design" (L4-D2).

**FR-2 Experience.** Mỗi vị trí gồm:
- Đầu mục: công ty, vai trò, thời gian, và dòng stack theo CV.
- Một câu giới thiệu phạm vi. Với HungHau: ba dòng sản phẩm.
- Các việc chính **nhóm theo mảng**, mỗi mảng một tiêu đề ngắn và 1–3 câu:
  - HungHau có 8 mảng: Payment correctness, Checkout & order rules, Identity, Event platform, Internal HRM, Performance, Mobile delivery, Engineering practice.
  - DXC có 3 mảng.
- Mảng nào có case study thì có link "FIG. 0n · <tên case study> →".
- Kiểu bản vẽ: vạch dọc nối hai vị trí (giữ ý timeline v1), nhãn mono cho thời gian. Draw-in một lần. Không animation vô hạn.

**FR-3 How I work (bản đầy đủ).** 5 cách làm. Mỗi cách có:
- tiêu đề;
- 1–2 câu "what I do";
- dòng **Evidence** dẫn tới case study hoặc mảng Experience chứa bằng chứng.

Copy ở content-draft.md. Bốn ý của Home (L3) là tập con, cùng tên ý:
1. Spec before code
2. AI agents, with review
3. Safe rollouts *(mới)*
4. Measured, not guessed
5. Async by default

Home (L3 FR-5) thêm link "How I work →" tới `/timeline#how-i-work`. Ca V-6.2 của L3 đổi theo: cho phép đúng link đó.

**FR-4 Skills.** 7 nhóm, đúng thứ tự và nội dung Phụ lục A: Languages, Backend, Frontend, Mobile, Data, Integrations, DevOps & QA. Hiện dạng nhãn nhóm (mono) và chip. Tĩnh, không ticker.

**FR-5 Education & certifications.**
- Master of Computer Science — in progress (L4-D3).
- Bachelor of Software Engineering — University of Information Technology, VNU-HCM · 2018–2023.
- AWS Certified Cloud Practitioner (L4-D4).

**FR-6 Dữ liệu.**
- `app/lib/cv.ts` viết lại theo CV mới:
  - `experience`: vị trí, stack, các mảng `{ title, body, caseStudy? }`;
  - `skillGroups`: 7 nhóm;
  - `education`;
  - `certifications`: mới;
  - `howIWork`: bản đầy đủ, hoặc đặt ở file riêng `app/lib/howIWork.ts` dùng chung với Home.
- Bỏ `experience[].projects[].bullets` của CV cũ (không trang nào dùng).
- `app/lib/timeline.ts` thôi đọc khối `timeline` của `phase2_content.json`. File JSON không sửa; dọn ở lát sau.
- Home How I work (L3) đọc tiêu đề và câu ngắn từ cùng nguồn, để hai nơi không lệch.
- **Edge.js:** theo L4-D6.

**FR-7 Metadata.** title "Experience", description mới theo CV. Ảnh OG dùng chung.

## Business Rules

Dẫn chiếu spec mẹ: BR-1 (không bịa số), BR-2 (không SĐT), BR-3 (tiếng Anh, không chữ nội bộ), BR-4 (một CTA chính), BR-5 (không thêm dependency), BR-6 (AA, reduced motion, không JS), BR-7 (e2e xanh). Riêng lát này:

- **L4-BR-1** Mọi con số và dữ kiện trên trang truy được về Phụ lục A, hoặc về case study L2 đã duyệt. Bảng đối chiếu nằm ở content-draft.md. Số trùng với case study (260+, 3,000, 20,100, 1.3 s → 0.23 s…) phải ghi giống hệt L2.
- **L4-BR-2** Bằng chứng trong How I work chỉ trỏ tới nội dung đã có trên site (case study, mảng Experience). Không nhận việc CV không ghi (giống L2-BR-3).
- **L4-BR-3** Test v1 khẳng định timeline và dữ liệu cũ được cập nhật theo spec này. Đây là thay đổi do spec đổi, không phải sửa test cho xanh:
  - AC-7: "MoMo, ZaloPay, VNPay and GHN", "University of Information Technology (UIT)", phần Skills chuyển từ L3;
  - AC-11: mốc "Now", thứ tự 3 mốc;
  - V-6.2 của L3.

  Danh sách cụ thể ghi ở tasks.md.

## Permissions

Site tĩnh công khai, không đăng nhập.

## Integrations

Không có dịch vụ ngoài mới.

## Non Functional Requirements

- AA ở cả hai theme. Không cuộn ngang ở 360 / 768 / 1024 / 1440.
- First Load JS của `/timeline` tăng ≤ 2 kB so với baseline. Mọi khối render phía server.
- Anchor `#how-i-work` không bị header che (giống mục lục case study).
- Trang đọc trong khoảng 2–3 phút.

## Acceptance Criteria

- **AC-1 Cấu trúc.** `/timeline` trả 200, đúng 1 `h1`, 6 khối theo thứ tự FR-1, có đủ 4 anchor. Mục lục nhảy được khi tắt JS, tiêu đề không bị header che. Không còn mốc "Now".
- **AC-2 Experience.**
  - 2 vị trí, mới → cũ, đúng công ty, vai trò, thời gian.
  - HungHau có 8 mảng, DXC có 3 mảng, tiêu đề đúng content-draft.
  - Link case study đúng slug và trả 200.
  - Mọi con số có trong bảng đối chiếu.
- **AC-3 How I work.**
  - 5 cách làm đúng thứ tự, mỗi cách có dòng Evidence với link nội bộ hợp lệ.
  - Home có link "How I work →" tới `/timeline#how-i-work`; bấm vào thì tới đúng mục.
  - Tên 4 ý của Home khớp 4 ý tương ứng ở đây.
- **AC-4 Skills.** 7 nhóm đúng thứ tự, đủ mục theo Phụ lục A. Không còn nhóm v1 ("UI & Styling", "Tools & Platforms").
- **AC-5 Education & certifications.** Có Master of Computer Science (in progress), Bachelor of Software Engineering (UIT, VNU-HCM, 2018–2023) và AWS Certified Cloud Practitioner.
- **AC-6 Chuyển động và a11y.**
  - Draw-in chạy một lần.
  - Reduced-motion: không animation dài hơn 10 ms.
  - Tắt JS: đọc đủ.
  - axe: 0 violation ở 2 theme × (360, 1440).
  - Không tràn ngang ở 4 độ rộng.
- **AC-7 Chất lượng giao.** `npm run test:e2e` xanh (test v1 cập nhật theo L4-BR-3). `tsc --noEmit` và `npm run build` sạch. Ngân sách JS theo NFR. AC-12 chạy lại trên MacBook.

## Out Of Scope

- Trang Contact cho remote và **thay CV PDF mới** (L5, D5). Để làm L5, user cần gửi file PDF của CV mới.
- Ảnh chân dung (D7). Ảnh OG riêng cho Experience.
- Case study cho DXC (Angular).
- Dọn `phase2_content.json` (khối `timeline`, `hero`, `metrics`, `about`, `learning` không còn được dùng).

## Quyết định cần user chốt

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **L4-D1** | URL trang: giữ `/timeline` hay đổi sang `/experience` | **Giữ `/timeline`.** Nav đã ghi "Experience", nên người xem không thấy chữ timeline. Đổi URL kéo theo redirect 308, sửa nav và nhiều test mà không thêm giá trị cho người tuyển. |
| **L4-D2** | Mốc "Now — Growing toward system design" | **Bỏ.** Master of Computer Science (in progress) và mục How I work đã nói điều đó bằng dữ kiện thay vì tuyên bố. |
| **L4-D3** | Master of Computer Science: Phụ lục A không ghi trường và năm dự kiến | **Ghi "Master of Computer Science · In progress"**, không ghi trường. Nếu bạn cho tên trường và năm dự kiến, tôi thêm vào. |
| **L4-D4** | AWS Certified Cloud Practitioner: có ghi năm hay link xác thực (Credly) không | **Chỉ ghi tên chứng chỉ.** Nếu bạn gửi năm và link xác thực, tôi thêm link (mở tab mới). Link xác thực là bằng chứng mạnh với người tuyển remote. |
| **L4-D5** | Mức chi tiết của HungHau: 8 mảng như CV, hay rút còn 4–5 | **Giữ 8 mảng, mỗi mảng 1–3 câu.** Đây là trang để kiểm tra độ phù hợp, người đọc chủ động vào. Tiêu đề mảng giúp quét nhanh. |
| **L4-D6** | Edge.js: dòng stack HungHau trong CV mới không có Edge.js; L2-D1 giữ Edge.js ở case study myU | **Dòng stack trên Experience theo đúng CV (không Edge.js).** Case study myU vẫn giữ Edge.js theo L2-D1. Nếu bạn muốn thống nhất, tôi thêm Edge.js vào dòng stack HungHau. |

**Kết quả duyệt (2026-12-15):** user duyệt toàn bộ theo đề xuất.
- **L4-D1:** giữ URL `/timeline`.
- **L4-D2:** bỏ mốc "Now — Growing toward system design".
- **L4-D3:** "Master of Computer Science · In progress", không ghi trường.
- **L4-D4:** AWS Certified Cloud Practitioner chỉ ghi tên.
- **L4-D5:** HungHau giữ 8 mảng.
- **L4-D6:** dòng stack HungHau theo CV (không Edge.js); case study myU giữ Edge.js.

## Phạm vi ảnh hưởng dự kiến

- **Sửa:**
  - `app/timeline/page.tsx` (viết lại);
  - `app/lib/cv.ts`, `app/lib/timeline.ts`;
  - `app/lib/home.ts` và `app/components/home/HowIWork.tsx` (dùng nguồn How I work chung, thêm link).
- **Thêm:**
  - `app/lib/howIWork.ts` (nếu tách);
  - component cho các khối, ví dụ `app/components/experience/*.tsx`.
- **Test bị ảnh hưởng:**
  - `content.spec.ts`: AC-7 (Skills quay lại, kiểm ở `/timeline`; chuỗi UIT và cổng thanh toán theo CV mới), AC-6 (`/timeline` vẫn có nhãn vai trò ở footer, không đổi);
  - `pages.spec.ts`: AC-11 (thứ tự, cột đơn ở 360, không mốc Now);
  - `v2-l3-first-impression.spec.ts`: V-6.2 (link How I work).
- **Test mới:** `e2e/tests/v2-l4-experience.spec.ts`.
- **Không đụng:** case study, `/projects` (L2), `/contact` và CV PDF (L5), `package.json`.
