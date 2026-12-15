# Tasks — L4 `experience-and-how-i-work`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-15). Triển khai trên nhánh `feat/v2-experience-and-how-i-work`.
- **Spec:** [spec.md](spec.md), đã duyệt 2026-12-15 cùng L4-D1…D6 và [content-draft.md](content-draft.md) (Y1–Y3).
- **Nhánh:** `feat/v2-experience-and-how-i-work`, tạo từ L3 (`7097630`). Merge vào `main` theo thứ tự L3 rồi L4, cùng một đợt (cổng merge của L3).
- **Vòng tự kiểm chứng (SPDD):** mỗi task đi theo các bước:
  1. viết hoặc cập nhật test cho các ca của nó trong `validation.md`;
  2. chạy thấy **đỏ**;
  3. code;
  4. chạy thấy **xanh**;
  5. `npx tsc --noEmit`;
  6. chạy lại toàn bộ `npm run test:e2e`.

  Task chỉ "xong" khi các ca của nó xanh.
- **Cổng duyệt nội dung:** copy đã duyệt trong content-draft.md. Câu chữ nào phải đổi khi dựng (dài quá ở 360, vướng test chữ nội bộ…) sẽ ghi vào mục Tiến độ và báo user trước khi merge.
- **Thực thi:** tuần tự, tôi tự làm. Các task dùng chung `app/timeline/page.tsx` và `app/lib/cv.ts`, nên không giao subagent song song.
- **Test mới:** `e2e/tests/v2-l4-experience.spec.ts`.

| # | Task | FR / AC | File chính | Ca kiểm thử | Test v1/L3 cập nhật (L4-BR-3) |
|---|------|---------|------------|-------------|-------------------------------|
| T0 | **Baseline** trên nhánh (= L3 `7097630`): `npm run build`, ghi First Load JS chung và của `/timeline`. e2e lấy số giao của L3 (228/228). Ghi vào validation.md. | AC-7 | — | V-7.3 (baseline) | — |
| T1 | **Dữ liệu:**<br>• `cv.ts`: `experience` mới (vị trí, scope, stack, các mảng `{ id, title, body, caseStudy? }`), `skillGroups` 7 nhóm, `education` mới, `certifications`;<br>• bỏ bullets của CV cũ;<br>• `app/lib/howIWork.ts`: 5 cách làm `{ id, title, body, short?, evidence: { text, href } }`; `short` là câu ngắn của Home (L3), chỉ 4 ý có;<br>• `home.ts` đọc How I work từ đó;<br>• `timeline.ts` đọc từ `cv.ts`, thôi đọc `phase2_content.json`. | FR-2, FR-3, FR-4, FR-5, FR-6 · L4-BR-1 | `app/lib/{cv,howIWork,home,timeline}.ts` | V-2.4 (số khớp L2), V-3.3 (tên ý khớp Home) | — |
| T2 | **Trang `/timeline`:**<br>• đầu trang và mục lục 4 anchor (tái dùng `SectionNav`);<br>• Experience: 2 vị trí, các mảng, link FIG.;<br>• bỏ mốc "Now";<br>• metadata mới. | FR-1, FR-2, FR-7 · AC-1, AC-2 | `app/timeline/page.tsx`, `app/components/experience/*.tsx` | V-1.1 → V-1.4, V-2.1 → V-2.4 | `pages.spec.ts` AC-11: bỏ "NOW", thứ tự Oct 2024 → Feb 2022 → Education, hình học 2 mục |
| T3 | **How I work** (`#how-i-work`): 5 cách làm, mỗi cách có Evidence; Home thêm link "How I work →". | FR-3 · AC-3 | `app/components/experience/HowIWorkFull.tsx`, `app/components/home/HowIWork.tsx` | V-3.1 → V-3.4 | `v2-l3-first-impression.spec.ts` V-6.2: cho phép đúng 1 link `/timeline#how-i-work` |
| T4 | **Skills và Education & certifications.** | FR-4, FR-5 · AC-4, AC-5 | `app/components/experience/{Skills,Education}.tsx` | V-4.1, V-4.2, V-5.1 | `content.spec.ts` AC-7: thêm lại phần Skills, kiểm ở `/timeline` (7 nhóm mới); chuỗi học vấn và cổng thanh toán theo CV mới |
| T5 | **Hồi quy:**<br>• e2e, axe, tsc, build, ngân sách JS;<br>• chụp `/timeline` × 4 độ rộng × 2 theme rồi xem bằng mắt;<br>• cập nhật validation.md;<br>• AC-12 chạy lại trên MacBook theo quy trình git. | AC-6, AC-7 | — | V-6.1 → V-6.5, V-7.1 → V-7.4 + toàn bộ | — |

## Ghi chú thực thi

- **Thứ tự trên trang sau T2:** chưa có How I work, Skills mới và Education mới; trang tạm thời thiếu khối. Trạng thái này chỉ có trên nhánh. Test thứ tự khối (V-1.1) chỉ xanh từ T4.
- **`phase2_content.json`:** không sửa. Sau L4, khối `timeline` của file này không còn code nào đọc.
- **Không đụng:** case study, `/projects`, `/contact`, CV PDF (L5).

## Tiến độ

- **T0** xong 2026-12-15: baseline trên nhánh (= L3 `7097630`), xem validation.md › Baseline.
- **T1 → T4** xong 2026-12-15 trên cloud:
  - `cv.ts` viết lại theo CV mới; `howIWork.ts` là nguồn chung cho Home và `/timeline`; `timeline.ts` đọc từ `cv.ts` (hàm `getExperience()` thay `getTimeline()`).
  - **Lệch nhỏ so với tasks:** Home giữ thứ tự 4 ý đã duyệt ở L3 (Spec → AI → Async → Measured) bằng danh sách id riêng, vì trang đầy đủ xếp Measured trước Async theo content-draft. Câu chữ hai nơi lấy từ cùng nguồn nên không lệch.
  - **Cách cho thấy đỏ:** code dữ liệu (T1) làm trang cũ không còn build được, nên lần chạy đỏ dùng một worktree tạm ở HEAD (code trước khi sửa) cộng file test mới: **14/14 đỏ**. Sau khi code: **14/14 xanh**.
  - Sửa test sau lần chạy đầu: tiêu đề nhóm skills viết hoa bằng CSS nên `innerText` trả chữ hoa; test đổi sang `textContent`. Không đổi code.
  - Component mới trong `app/components/experience/` (ExperienceList, HowIWorkFull, SkillGroups, EducationList); trang dùng lại `SectionNav` của case study.
- **T5** xong 2026-12-15: cloud 241 pass + AC-12 xanh trên MacBook tại `2b02032`, tổng 242/242 (validation.md › Báo cáo, AC-12 trên MacBook). L3 + L4 chờ user duyệt merge.
