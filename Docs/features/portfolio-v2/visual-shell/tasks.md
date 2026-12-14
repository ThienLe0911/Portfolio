# Tasks — L1 `visual-shell`

- **Trạng thái:** ĐÃ DUYỆT (2026-12-13). Đang triển khai. Nhánh desktop `feat/v2-visual-shell`; từ 2026-12-13 tiếp tục trên cloud ở nhánh `feat/v2-visual-shell-lxdt3t`.
- **Tiến độ (2026-12-13):** T0–T8 xong (code T1–T7 ở commit `feat(v2): L1 visual shell…`; T8 ở commit `docs(v2): apply L1 design-doc updates…`). T9 đang làm: e2e, tsc, build, First Load JS đã chạy (xem validation.md › Báo cáo); ảnh chụp và kiểm bằng mắt xong 2026-12-14 (đạt); AC-12 chạy lại trên MacBook đạt 2026-12-14 (e2e 214/214). Chỉ còn V-5.5, cần URL công khai.
- **Spec:** [spec.md](spec.md) (đã duyệt 2026-12-13).
- **Nhánh:** `feat/v2-visual-shell` tạo từ `main`; merge riêng khi lát đạt (rollback = revert merge).
- **Vòng tự kiểm chứng (SPDD):** mỗi task viết hoặc cập nhật test cho các ca của nó trong `validation.md` → chạy thấy **đỏ** → code → chạy **xanh** → `npx tsc --noEmit` → chạy lại toàn bộ `npm run test:e2e`. Task chỉ "xong" khi các ca của nó xanh. Test v1 đổi vì spec đổi được liệt kê ở cột "Test v1 cập nhật".
- **Thực thi:** tuần tự, tôi tự làm; các task chung file (`globals.css`, `components/*`) nên không đủ điều kiện giao subagent song song.

| # | Task | FR / AC | File chính | Ca kiểm thử | Test v1 cập nhật |
|---|------|---------|------------|-------------|------------------|
| T0 | Ghi baseline: `npm run test:e2e` (kỳ vọng 200 pass, 1 skip), `npm run build` (First Load JS chung), lưu vào validation.md mục Baseline | AC-7 | — | V-7.3 (baseline) | — |
| T1 | Token màu light "paper" / dark "blueprint" theo bảng FR-1; giữ cơ chế theme v1 | FR-1 · AC-1 | `app/globals.css`, `tailwind.config.ts` | V-1.1 → V-1.5 | `helpers.ts` (nhận diện theme qua màu nền), `ac1-theme.spec.ts`, `motion-a11y.spec.ts` (màu nền dark) |
| T2 | Font Space Grotesk / Inter / JetBrains Mono qua `next/font`; tracking tiêu đề | FR-2 · AC-2 | `app/layout.tsx`, `tailwind.config.ts` | V-2.1 | `ac3-fonts.spec.ts` |
| T3 | Ngôn ngữ thị giác: nền kẻ ô, radius 0, viền `line`; restyle `Button`, `Card`, `Chip`, `Section`, `SectionHeader` (giữ API); utility nhãn "FIG." | FR-3 · AC-2 | `app/globals.css`, `app/components/ui/*` | V-2.2 → V-2.4 | — |
| T4 | Header + nav (Work / Experience / Contact, brand về `/`, nhãn Remote · GMT+7, toggle, CV), drawer, footer; sửa m-1 (404 không active) | FR-4, FR-5, FR-6 · AC-3 | `app/components/{navigation.ts,NavBar,MobileMenu,Footer}.tsx` | V-3.1 → V-3.6 | `ac4-nav.spec.ts` (nhãn, bỏ `test.fixme` m-1) |
| T5 | Trang 404 chung `app/not-found.tsx`; restyle 404 của case study; khung "FIG. 404" dùng draw-in | FR-7 · AC-4 | `app/not-found.tsx`, `app/projects/[slug]/not-found.tsx` | V-4.1 → V-4.3 | `pages.spec.ts` (văn bản 404 nếu đổi) |
| T6 | Metadata: title template, description theo CV mới, `metadataBase` từ biến môi trường; ảnh OG/Twitter 1200×630 bằng `next/og` | FR-8 · AC-5 | `app/layout.tsx`, `app/opengraph-image.tsx`, metadata các route | V-5.1 → V-5.5 | `pages.spec.ts` / `content.spec.ts` (chuỗi `<title>` nếu có) |
| T7 | Utility draw-in (CSS, chạy một lần, tắt khi reduced-motion, hiện đủ khi không JS); áp vào khung 404 (T5) làm nơi dùng đầu tiên | FR-9 · AC-6 | `app/globals.css`, `app/components/DrawIn.tsx` | V-6.1 → V-6.4 | — |
| T8 | Áp dụng diff tài liệu thiết kế **sau khi user duyệt** `design-docs-proposal.md` | FR-10 · AC-7 | `Docs/guide/Phase5/*`, `Docs/guide/File 2…` | V-7.4 | — |
| T9 | Hồi quy toàn bộ: e2e, axe, tsc, build, đo First Load JS so với T0; chụp ảnh 5 route × 4 độ rộng × 2 theme; cập nhật validation.md | AC-1 → AC-7 | — | V-7.1 → V-7.3 + toàn bộ | — |

## Thứ tự và phụ thuộc
T0 → T1 → T2 → T3 → T4 → T5 → T7 (T5 và T7 cùng hoàn tất khung 404) → T6 → T8 → T9. T8 chỉ chạy khi diff được duyệt; nếu chưa duyệt thì AC-7 chưa đạt và lát chưa được báo xong.

## Ngoài task (ghi lại để không quên)
- Ảnh chân dung thật (D7): khi user gửi, T6 thêm ảnh vào OG trong cùng lát nếu lát chưa merge; nếu đã merge thì là một CHG nhỏ.
- Kiểm tay ảnh xem trước trên Slack/LinkedIn cần URL công khai (chưa triển khai); ca V-5.5 ghi "kiểm tay" và chưa được coi là đạt cho tới khi có URL.
