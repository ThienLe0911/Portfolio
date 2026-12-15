# Lát L5 — `hire-me`: trang Contact cho người tuyển remote và CV PDF mới

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15) theo đề xuất, gồm L5-D1…D6. Xem cuối mục "Quyết định".
- **Spec mẹ:** [../spec.md](../spec.md). Lát này dẫn chiếu BR-1…BR-8 và D2, D5, D7, không chép lại.
- **Phụ thuộc:** L1 `visual-shell` (đã ở `main`). Dữ liệu remote `profile.remote` có từ L3. Mục How I work (`/timeline#how-i-work`) có từ L4.
- **Nhánh:** `feat/v2-hire-me`, tạo từ `main` (`e39a0ec`, đã có L1–L4). Merge riêng; rollback bằng revert merge.
- **Chặn:** thay CV PDF (FR-5) cần **file PDF của CV mới** do user gửi. Các phần khác làm được ngay (L5-D1).

## Goal

Người tuyển remote mở `/contact` và trong khoảng 30 giây biết:
- **có hợp tác được không**: đang ở đâu, múi giờ, mở cho hình thức nào, làm việc bất đồng bộ ra sao;
- **liên hệ bằng gì** và nên gửi gì;
- tải được **CV đúng với nội dung site** (CV 2026-12), không phải CV cũ.

## Business Context

- Trang `/contact` hiện vẫn là v1:
  - h1 "Let's build something reliable", câu mời chung chung, không có thông tin remote (múi giờ, hình thức hợp tác).
  - Còn **avatar cartoon** (`Docs/assets/profile/avatar.png`), trái D7 ("chưa có ảnh thật thì không dùng ảnh"). Home đã gỡ từ L3; Contact chưa.
  - Badge "Available for work" chung chung; caption "PDF · 2 pages" ứng với CV cũ.
- `public/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` là **CV cũ** (135 KB): "Fullstack Developer", "4 years", không có event platform, Sacombank Pay, Master's, AWS. Mọi nút "Download Resume" trên site (Nav, Hero, Contact) đang tải file này, nên nội dung site và CV người tuyển tải về **lệch nhau**. Đây là rủi ro lớn nhất còn lại của v2.

## User Stories

- **US-1** Là hiring manager, ở đầu trang tôi thấy ngay địa điểm, múi giờ (kèm cách ghi UTC), hình thức hợp tác và cách làm việc async.
- **US-2** Là recruiter, tôi bấm một nút để gửi email; LinkedIn và GitHub ở ngay cạnh.
- **US-3** Là người tuyển, tôi biết nên gửi gì trong email đầu tiên để được trả lời nhanh và đúng.
- **US-4** Là người tuyển, CV tôi tải về khớp với site: cùng vai trò, số năm, dự án và số liệu.
- **US-5** Là người xem trên điện thoại hoặc tắt JS, tôi vẫn đọc đủ và bấm được mọi kênh.

## Functional Requirements

**FR-1 Cấu trúc `/contact`.** Thứ tự khối:

| # | Khối | Ghi chú |
|---|------|---------|
| 1 | Đầu trang: eyebrow "Contact", `h1`, một câu dẫn | Copy ở FR-6 |
| 2 | **Bảng "Working with me"**: `dl` kiểu title-block (giống Home) | FR-2 |
| 3 | **Kênh liên hệ**: Email, LinkedIn, GitHub + CTA | FR-3 |
| 4 | **"What to include"**: 3 gợi ý ngắn cho email đầu tiên | FR-4 |

Desktop (≥ lg): hai cột. Trái: khối 1 + 2. Phải: khối 3 + 4. Mobile: một cột theo đúng thứ tự trên.

**FR-2 Bảng "Working with me".** Đọc từ `profile.remote` (cùng nguồn với Home), không chép tay:

| Nhãn | Giá trị |
|------|---------|
| Based in | Ho Chi Minh City, Vietnam |
| Timezone | GMT+7 (UTC+7) |
| Open to | Remote · full-time |
| Working style | Async-first, written specs and updates → link "How I work" tới `/timeline#how-i-work` |
| Resume | Updated Dec 2026 · PDF |

- Không ghi giờ chồng lấp hay khu vực (D2, BR-8).
- Có draw-in một lần như title-block Home (DrawIn sẵn có); reduced-motion thì tắt.

**FR-3 Kênh liên hệ và CTA.**
- 3 kênh giữ nguyên dữ liệu: Email (`mailto:`), LinkedIn, GitHub. Link ngoài mở tab mới, `rel="noreferrer noopener"`.
- **CTA chính duy nhất** (BR-4): "Send an email". CTA phụ: "Download Resume" (`download`). Dưới nút ghi meta CV: "PDF · {n} pages · Updated Dec 2026". `{n}` lấy theo file mới.
- Badge "Available for work" thay bằng dòng trạng thái theo D2: "Open to remote full-time roles". Vẫn tắt được bằng `profile.availability.open`.
- Không có form, không có backend (ngoài phạm vi cả feature).

**FR-4 "What to include".** Danh sách 3 ý, giúp người tuyển viết email đầu tiên và cho thấy cách làm việc bằng văn bản:
1. The role and the team: stack, size, and who I would work with.
2. Your timezone and how the team communicates (async, meetings, overlap you expect).
3. The next step you have in mind: a call, a take-home, or a written exchange.

**FR-5 CV PDF mới (D5).**
- Thay nội dung `public/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` bằng **CV mới nguyên bản** do user gửi. Giữ đường dẫn và tên file (L5-D2), nên các nút Nav, Hero, Contact không đổi.
- Trước khi thay, đối chiếu nhanh PDF với Phụ lục A (vai trò, số năm, 2 công ty, các số đo). Lệch thì báo user, không tự sửa PDF.
- CV vẫn có số điện thoại theo D5. BR-2 chỉ áp cho giao diện web; không trích số điện thoại từ PDF ra trang.

**FR-6 Copy và metadata (đề xuất, cần duyệt).**
- eyebrow: `Contact`
- h1: **"Hiring for a remote team? Let's talk."** (nối tiếp CTA cuối Home "Hiring for a remote team?")
- Câu dẫn: "I'm a full-stack developer in Ho Chi Minh City (GMT+7), open to remote full-time roles. Email is the fastest way to reach me; I reply in writing with what I need to move forward."
- Tiêu đề khối: "Working with me", "Get in touch", "What to include".
- metadata: title "Contact"; description: "Contact Le Hoang Thien, a full-stack developer in Ho Chi Minh City (GMT+7) open to remote full-time roles. Email, LinkedIn, GitHub and resume." Ảnh OG dùng chung.

**FR-7 Ảnh (D7).** Gỡ avatar cartoon khỏi Contact. Có ảnh chân dung thật thì đặt nhỏ cạnh tên, nhưng việc đó tách thành thay đổi riêng khi user gửi ảnh (L5-D3). Trong lát này Contact không có ảnh.

## Business Rules

Dẫn chiếu spec mẹ: BR-1, BR-2, BR-3, BR-4, BR-5, BR-6, BR-7, BR-8. Riêng lát này:

- **L5-BR-1** Thông tin remote chỉ đọc từ `profile.remote`, nên Home và Contact không thể lệch nhau. Không thêm dữ kiện remote mới nếu user chưa xác nhận.
- **L5-BR-2** Mọi link email trên site vẫn là đúng `mailto:lehollo09112000@gmail.com`, không thêm subject hay body (AC-12 giữ nguyên).
- **L5-BR-3** Test cũ khẳng định avatar hay copy v1 của Contact được cập nhật theo spec này. Đây là thay đổi do spec, không phải sửa test cho xanh. Danh sách cụ thể ghi ở tasks.md.

## Permissions

Site tĩnh công khai, không đăng nhập.

## Integrations

Không có dịch vụ ngoài mới.

## Non Functional Requirements

- AA ở cả hai theme. Không cuộn ngang ở 360 / 768 / 1024 / 1440.
- First Load JS của `/contact` không tăng quá 1 kB so với baseline (gỡ `next/image` có thể làm giảm).
- Nút và link cao ≥ 44 px.
- Kích thước PDF mới ≤ 1 MB (để tải nhanh khi người tuyển bấm).

## Acceptance Criteria

- **AC-1 Cấu trúc.** `/contact` trả 200, đúng 1 `h1` với copy FR-6, 4 khối đúng thứ tự FR-1 ở 1440 và 360.
- **AC-2 Working with me.** Có `dl` với 5 dòng đúng nhãn và giá trị FR-2; giá trị trùng Home title-block (Based in, Timezone, Open to); link "How I work" tới `/timeline#how-i-work` và tới đúng mục. Không có chữ "overlap", "hours" hay giờ cụ thể.
- **AC-3 Kênh và CTA.** Đúng 1 nút chính (`data-variant="primary"`) là "Send an email" → `mailto:`; "Download Resume" là nút phụ có `download`; 3 kênh có href đúng, link ngoài mở tab mới. Meta CV hiện đúng số trang của file.
- **AC-4 What to include.** Có danh sách đúng 3 ý theo FR-4.
- **AC-5 Không avatar.** Không có `img` nào trỏ tới avatar cartoon; mọi `img` (nếu có) có `alt` và tải được. Không có số điện thoại trong HTML của mọi trang.
- **AC-6 CV mới.** File tại `/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` trả 200 `application/pdf`, ≤ 1 MB, và chứa chuỗi của CV mới (vd "Full-stack Developer", "Sacombank Pay", "AWS Certified Cloud Practitioner"); không còn là file cũ (khác checksum file cũ). Kiểm bằng đọc text PDF trong test hoặc trong bước validation (L5-D4).
- **AC-7 Chuyển động và a11y.** Draw-in một lần; reduced-motion không animation > 10 ms; tắt JS đọc đủ; axe 0 violation ở 2 theme × (360, 1440); không tràn ngang ở 4 độ rộng.
- **AC-8 Chất lượng giao.** `npm run test:e2e` xanh (test cũ cập nhật theo L5-BR-3); `tsc --noEmit` và `npm run build` sạch; ngân sách JS theo NFR; AC-12 chạy lại trên MacBook với PDF mới.

## Out Of Scope

- Ảnh chân dung thật ở Hero, Contact, Open Graph (D7): làm khi user gửi ảnh, thành thay đổi nhỏ riêng.
- Form liên hệ, lịch hẹn (Calendly…), đồng hồ giờ địa phương chạy bằng JS.
- Sửa nội dung bên trong PDF.
- Dọn `phase2_content.json`.

## Quyết định cần user chốt

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **L5-D1** | PDF chưa có; làm lát theo thứ tự nào | **Làm T0–T4 (trang Contact) ngay. Thay PDF là task riêng, chờ file.** Cổng merge của L5: chỉ merge khi đã có PDF mới và AC-6 đạt, vì CV lệch site là lý do chính của lát này. |
| **L5-D2** | Tên file PDF: giữ `Le-Hoang-Thien-Fullstack-Developer.pdf` hay đổi sang `…-Full-stack-Developer.pdf` cho khớp nhãn mới | **Giữ tên cũ.** Link đã gửi cho nhà tuyển dụng không bị hỏng, không cần redirect, AC-12 giữ nguyên. Tên file người tải nhận được khác nhãn đúng một dấu gạch, chấp nhận được. |
| **L5-D3** | Avatar cartoon trên Contact | **Gỡ ngay** theo D7. Ảnh thật làm riêng khi bạn gửi. |
| **L5-D4** | AC-6 kiểm nội dung PDF thế nào khi không được thêm dependency | **Kiểm trong bước validation** bằng công cụ đọc PDF có sẵn trên máy chạy (vd `pdftotext` hoặc `strings`), ghi kết quả vào validation.md. Test e2e chỉ kiểm 200, `application/pdf`, ≤ 1 MB và checksum khác file cũ. |
| **L5-D5** | Hình thức hợp tác: chỉ "Remote · full-time" hay thêm "contract" | **Chỉ full-time** như D2 đã chốt. Nếu bạn nhận cả contract, tôi sửa một chỗ trong `profile.remote` và Home đổi theo. |
| **L5-D6** | Copy FR-4 và FR-6 | Duyệt như đề xuất, hoặc sửa trực tiếp trong spec. |

**Kết quả duyệt (2026-12-15):** user duyệt toàn bộ theo đề xuất.
- **L5-D1:** làm trang Contact ngay; thay PDF là task riêng chờ file. L5 chỉ merge khi có PDF mới và AC-6 đạt.
- **L5-D2:** giữ tên file `Le-Hoang-Thien-Fullstack-Developer.pdf`.
- **L5-D3:** gỡ avatar cartoon ngay; ảnh thật làm riêng.
- **L5-D4:** nội dung PDF kiểm trong validation bằng công cụ có sẵn; e2e kiểm 200, kiểu, kích thước, checksum.
- **L5-D5:** chỉ "Remote · full-time".
- **L5-D6:** copy FR-4, FR-6 như đề xuất.

## Phạm vi ảnh hưởng dự kiến

- **Sửa:** `app/contact/page.tsx` (viết lại); `app/lib/cv.ts` (thêm `resumeMeta` và nhãn trạng thái mới, nếu cần); `public/resume/Le-Hoang-Thien-Fullstack-Developer.pdf` (thay file, FR-5).
- **Thêm:** `app/lib/contact.ts` (copy và dữ liệu khối); có thể `app/components/contact/*.tsx`. Có thể tách `TitleBlock` của Home thành component dùng chung nếu hợp, không đổi giao diện Home.
- **Xoá:** `Docs/assets/profile/avatar.png` **không xoá** (tài sản gốc); chỉ gỡ import.
- **Test bị ảnh hưởng:** `pages.spec.ts` AC-12 (giữ nguyên, chạy lại trên Mac); `content.spec.ts` AC-6 (Contact vẫn có nhãn vai trò "Full-stack Developer · 4+ yrs"; nếu bỏ dòng tên/nhãn cùng avatar thì giữ nhãn ở nơi khác trên trang).
- **Test mới:** `e2e/tests/v2-l5-hire-me.spec.ts`.
- **Không đụng:** Home, `/timeline`, case study, `package.json`.
