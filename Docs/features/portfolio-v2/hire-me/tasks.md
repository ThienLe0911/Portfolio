# Tasks — L5 `hire-me`

- **Trạng thái:** CHỜ DUYỆT (2026-12-15).
- **Spec:** [spec.md](spec.md), đã duyệt 2026-12-15 cùng L5-D1…D6.
- **Nhánh:** `feat/v2-hire-me`, tạo từ `main` (`e39a0ec`). Merge riêng. **Cổng merge (L5-D1):** có PDF mới và AC-6 đạt.
- **Vòng tự kiểm chứng (SPDD):** mỗi task đi theo các bước:
  1. viết hoặc cập nhật test cho các ca của nó trong `validation.md`;
  2. chạy thấy **đỏ**;
  3. code;
  4. chạy thấy **xanh**;
  5. `npx tsc --noEmit`;
  6. chạy lại toàn bộ `npm run test:e2e`.

  Task chỉ "xong" khi các ca của nó xanh.
- **Cổng duyệt nội dung:** copy đã duyệt ở spec FR-4 và FR-6. Câu chữ nào phải đổi khi dựng sẽ ghi vào mục Tiến độ và báo user trước khi merge.
- **Thực thi:** tuần tự, tôi tự làm. Các task dùng chung `app/contact/page.tsx`, nên không giao subagent song song.
- **Test mới:** `e2e/tests/v2-l5-hire-me.spec.ts`.

| # | Task | FR / AC | File chính | Ca kiểm thử | Test cũ cập nhật (L5-BR-3) |
|---|------|---------|------------|-------------|-----------------------------|
| T0 | **Baseline** trên nhánh (= `main` `e39a0ec`): `npm run build`, ghi First Load JS chung và của `/contact`. e2e lấy số giao của L4 (242/242). Ghi checksum PDF cũ. | AC-8 | — | V-8.3 (baseline) | — |
| T1 | **Dữ liệu và copy:**<br>• `app/lib/contact.ts`: copy đầu trang, 5 dòng "Working with me" (đọc `profile.remote`), 3 ý "What to include", metadata;<br>• `cv.ts`: `resumeMeta { pages, updated }`, nhãn trạng thái "Open to remote full-time roles". `pages` tạm theo file hiện có, cập nhật ở T4. | FR-2, FR-3, FR-4, FR-6 · L5-BR-1 | `app/lib/{contact,cv}.ts` | V-2.2 (giá trị trùng Home) | — |
| T2 | **Trang `/contact`:**<br>• viết lại theo FR-1: đầu trang, bảng "Working with me" (draw-in, link How I work), kênh liên hệ + CTA, "What to include";<br>• gỡ avatar cartoon và `next/image`;<br>• giữ dòng tên + nhãn vai trò "Full-stack Developer · 4+ yrs" (AC-6 của content.spec);<br>• metadata mới. Tách `TitleBlock` của Home thành dùng chung nếu không đổi giao diện Home. | FR-1 → FR-4, FR-6, FR-7 · AC-1 → AC-5 | `app/contact/page.tsx`, `app/components/contact/*.tsx` | V-1.1 → V-1.3, V-2.1 → V-2.3, V-3.1 → V-3.4, V-4.1, V-5.1, V-5.2 | Không dự kiến test nào phải đổi; nếu có sẽ ghi ở Tiến độ |
| T3 | **Hồi quy phần trang:** e2e, axe, tsc, build, ngân sách JS; chụp `/contact` × 4 độ rộng × 2 theme rồi xem bằng mắt; cập nhật validation.md. | AC-7, AC-8 | — | V-7.1 → V-7.5, V-8.1, V-8.3 | — |
| T4 | **CV PDF mới** (**chờ file của user**):<br>• đối chiếu PDF với Phụ lục A (V-6.3, kiểm tay);<br>• thay `public/resume/Le-Hoang-Thien-Fullstack-Developer.pdf`;<br>• cập nhật `resumeMeta.pages`;<br>• bật ca V-6.1, V-6.2 (đang `skip` với lý do "chờ PDF mới"). | FR-5 · AC-6 | `public/resume/…pdf`, `app/lib/cv.ts` | V-6.1 → V-6.3 | — |
| T5 | **Giao:** toàn bộ e2e trên cloud; AC-12 chạy lại trên MacBook với PDF mới theo quy trình git; cập nhật validation.md; báo user, chờ duyệt merge. | AC-8 | — | V-8.1 → V-8.4 | — |

## Ghi chú thực thi

- **Trước khi có PDF:** làm T0 → T3, push lên nhánh. Ca V-6.1, V-6.2 viết sẵn nhưng `test.skip` có ghi lý do, để bộ e2e vẫn xanh. Nhánh không merge cho tới khi T4 xong.
- **`Docs/assets/profile/avatar.png`:** không xoá, chỉ gỡ import.
- **Không đụng:** Home, `/timeline`, case study, `package.json`.

## Tiến độ

_(chưa bắt đầu)_
