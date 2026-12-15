# Tasks — L3 `first-impression`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-14). Triển khai trên nhánh `feat/v2-first-impression`.
- **Spec:** [spec.md](spec.md), đã duyệt 2026-12-14 cùng L3-D1…D5 theo đề xuất.
- **Nhánh:** `feat/v2-first-impression`, tạo từ `main` (`dde3fac`, đã có L1 + L2). Merge riêng; rollback bằng revert merge.
- **Vòng tự kiểm chứng (SPDD):** mỗi task đi theo các bước:
  1. viết hoặc cập nhật test cho các ca của nó trong `validation.md`;
  2. chạy thấy **đỏ**;
  3. code;
  4. chạy thấy **xanh**;
  5. `npx tsc --noEmit`;
  6. chạy lại toàn bộ `npm run test:e2e`.

  Task chỉ "xong" khi các ca của nó xanh.
- **Cổng duyệt nội dung:** không có task nháp nội dung riêng như L2. Copy tiếng Anh đã duyệt cùng spec (mục "Copy nháp"). Câu chữ nào phải đổi khi dựng (vì dài quá ở 360, vướng test chữ nội bộ…) sẽ ghi vào mục Tiến độ và báo user trước khi merge.
- **Thực thi:** tuần tự, tôi tự làm. Các task dùng chung `app/page.tsx` và `app/lib/home.ts`, nên không giao subagent song song.
- **Test mới:** `e2e/tests/v2-l3-first-impression.spec.ts`.

| # | Task | FR / AC | File chính | Ca kiểm thử | Test v1 cập nhật (L3-BR-3) |
|---|------|---------|------------|-------------|----------------------------|
| T0 | **Baseline** trên `main` hiện tại (`dde3fac`). Đo bằng `npm run build` (First Load JS chung và của `/`). e2e lấy số giao của L2 (214/214), vì code không đổi. Ghi vào validation.md. | AC-9 | — | V-9.3 (baseline) | — |
| T1 | **Dữ liệu:**<br>• thêm `profile.remote` (`location`, `timezone`, `openTo`) vào `cv.ts`;<br>• tạo `app/lib/home.ts` gồm copy đã duyệt (nhãn, h1, câu phụ, title block, how-I-work, CTA cuối);<br>• proof dạng `{ slug, keyResultIndex, label, method }`;<br>• hàm `getProof()` đọc `value` từ `keyResults` của L2;<br>• `getScale()` đọc 223K+ và 317K+ từ dữ liệu L2. | FR-7 · L3-BR-1 | `app/lib/{cv,home}.ts` | V-4.2 (proof khớp L2) | — |
| T2 | **Hero kiểu title block:**<br>• component `TitleBlock` (`<dl>` 7 ô, viền DrawIn);<br>• Hero mới: nhãn, h1, câu phụ, CTA chính "View case studies", CTA phụ "Download Resume";<br>• gỡ avatar cartoon khỏi Home;<br>• metadata riêng của `/` (FR-8). | FR-2, FR-8 · AC-2, AC-3, AC-7 | `app/components/home/{Hero,TitleBlock}.tsx`, `app/page.tsx` | V-2.1 → V-2.4, V-3.1 → V-3.3, V-7.1, V-7.2 | `content.spec.ts` AC-5: phần màn hình đầu đổi chữ "Fullstack Developer" → nhãn "Full-stack Developer", "View Projects" → "View case studies" |
| T3 | **Proof:**<br>• component `Proof`: 4 ô, mỗi ô có số, nhãn, cách đo và link "FIG. 0n →";<br>• gạch kích thước DrawLine;<br>• dòng quy mô;<br>• bỏ `Metrics`. | FR-3 · AC-4 | `app/components/home/Proof.tsx` | V-4.1 → V-4.5 | `content.spec.ts` AC-8: dải 223K+ / 317K+ / 270K+ / 4+ → 4 số proof + dòng quy mô, không còn 270K+ |
| T4 | **Các khối còn lại:**<br>• Selected work (dữ liệu L2, nhãn FIG., `cardResults`, "All work");<br>• `HowIWork` (4 ý);<br>• Contact CTA cho remote;<br>• `app/page.tsx` theo thứ tự FR-1;<br>• xoá `About`, `Metrics`, `Skills`, `Learning`, `TimelinePreview`. | FR-1, FR-4, FR-5, FR-6 · AC-1, AC-5, AC-6 | `app/components/home/{FeaturedProjects,HowIWork,ContactCta}.tsx`, `app/page.tsx` | V-1.1 → V-1.3, V-5.1 → V-5.3, V-6.1, V-6.2 | `content.spec.ts` AC-5: thứ tự 8 khối v1 → 5 khối L3; `motion-a11y.spec.ts`: danh sách chữ Home khi tắt JS |
| T5 | **Hồi quy:**<br>• e2e, axe, tsc, build, ngân sách JS;<br>• chụp Home × 4 độ rộng × 2 theme rồi xem bằng mắt;<br>• cập nhật validation.md;<br>• AC-12 chạy lại trên MacBook theo quy trình git (fetch → id + 2 diff → user duyệt → worktree tạm). | AC-8, AC-9 | — | V-8.1 → V-8.5, V-9.1 → V-9.4 + toàn bộ | — |

## Ghi chú thực thi

- **Thứ tự T2 → T4:** sau T2 và T3, Home còn trộn khối mới với khối v1, ví dụ About vẫn nằm sau Hero. Trạng thái tạm này chỉ có trên nhánh, không merge. Test thứ tự khối (V-1.1) chỉ xanh từ T4.
- **Avatar:** `Docs/assets/profile/avatar.png` vẫn được Contact dùng (L5). T2 chỉ gỡ import ở Hero, không xoá file.
- **`phase2_content.json`:** không sửa. Sau L3 không còn code nào đọc các khối `hero`, `metrics`, `about`, `learning`. `timeline` vẫn được `/timeline` dùng qua `app/lib/timeline.ts`.
- **Link "How I work →":** L4 chưa giao nên T4 không thêm link. Khi L4 có mục đó, L4 thêm link (ghi vào tasks của L4).

## Tiến độ

- **T0** xong 2026-12-14: baseline trên `main` `dde3fac`, xem validation.md › Baseline.
- **T1 → T4** xong 2026-12-14 trên cloud, test L3 14/14 xanh (validation.md › Báo cáo).
  - **Lệch so với validation (V-2.3):** FR-6 yêu cầu "một nút chính Get in touch" ở khối Contact cuối trang, trong khi V-2.3 ghi "không link nào khác dùng kiểu nút chính". Test hiện cho phép đúng 2 nút chính: "View case studies" ở Hero và "Get in touch" ở khối Contact, giống v1 (BR-4 hiểu là một CTA chính mỗi khối, CTA cuối trang lặp lại mục tiêu chuyển đổi). V-2.3 đã sửa câu chữ cho khớp FR-6.
  - **Sửa sau khi xem ảnh:** "1.3 s → 0.23 s" xuống dòng hoặc đè ô bên cạnh ở 360, 1024 và 1440. Đã sửa: số không xuống dòng; Proof 4 cột chỉ từ 1280 px (dưới đó 2 cột); số trong card 1 cột ở khoảng md. Đo lại: chữ không tràn ô ở 360/390/768/1024/1280/1440, còn dư ≥ 25 px.
- **T5** gặp 2 test v1 mà validation chưa lường trước. User đã quyết 2026-12-14 (đồng ý cả hai đề xuất); chi tiết ở các ý dưới:
  - **AC-6 (nhãn vai trò thống nhất):** Hero ghi "Full-stack Developer · 4+ yrs" (copy đã duyệt, theo CV mới), còn footer mọi trang và Contact ghi "Fullstack Developer · 4 yrs" (`profile.title`, `profile.yearsLabel`). Trên cùng một Home có hai cách ghi.
  - **AC-7 (Skills):** Home bỏ khối Skills theo FR-1, mà chưa trang nào khác hiện kỹ năng (L4 mới đưa sang Experience). Merge L3 trước L4 thì site không có mục kỹ năng.
  - **Quyết định AC-6 → CHG-label:** `profile.title` = "Full-stack Developer", `profile.yearsLabel` = "4+ yrs" theo CV mới; footer mọi trang, Contact (nhãn, mô tả meta, alt ảnh) đổi theo. AC-6 kiểm nhãn mới trên mọi route và không còn "Fullstack Developer" / "· 4 yrs" trong chữ hiển thị. Test đỏ trước, xanh sau khi sửa.
  - **Quyết định AC-7 → cổng merge:** L3 **không merge vào `main` trước L4**. L4 đưa kỹ năng lên Experience; khi đó merge L3 và L4 cùng đợt (L4 trước hoặc cùng lúc). Phần kiểm kỹ năng của AC-7 rời khỏi `content.spec.ts` và **L4 phải thêm lại** ở test của trang Experience (ghi vào tasks của L4). Phần Timeline và Education của AC-7 giữ nguyên.
- **T5** xong 2026-12-15: AC-12 xanh trên MacBook tại `52dbae1`; tổng 228/228 (validation.md › AC-12 trên MacBook). Lát L3 chờ merge cùng L4.
