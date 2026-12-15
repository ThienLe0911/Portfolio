# AGENTS.md — Portfolio (Le Hoang Thien)

Bổ sung cho quy trình SPDD chung của chủ repo. Khi xung đột về đường dẫn hoặc quy ước kỹ thuật, file này thắng.

## Layout tài liệu
- Tài liệu nằm trong `Docs/` (chữ D hoa; trên macOS `docs/` trỏ cùng thư mục).
- Vision / yêu cầu gốc: `Docs/guide/File 1…`, `Docs/guide/File 2…`, `Docs/guide/MasterPlan.md`.
- Thiết kế nền: `Docs/guide/Phase4/*` (IA), `Docs/guide/Phase5/*` (visual, design system, motion, responsive).
- Feature: `Docs/features/<tên>/` (nhỏ) hoặc `Docs/features/<tên>/<lát>/` (lớn, có spec mẹ).

## Stack
Next.js 14 App Router · TypeScript · Tailwind CSS 3 · không có backend/DB. Dữ liệu nội dung: `app/lib/*.ts` (nguồn sự thật cho copy và dữ kiện CV) và `Docs/guide/Phase3/phase3_case_studies.json` (danh sách case study). Bundle JSON của Phase 2 đã gỡ (2026-12-15).

## Kiểm chứng (vòng tự kiểm chứng của SPDD)
- Test end-to-end: **Playwright** trong `e2e/` — chạy `npm run test:e2e` (tự build và chạy `next start` ở cổng 3100; dùng server có sẵn bằng `E2E_BASE_URL`). Có axe-core cho a11y.
- Kiểu: `npx tsc --noEmit` phải sạch (gồm cả file test).
- Build: `npm run build` phải thành công.
- Dự án chưa có ESLint và unit-test framework; thêm mới cần ADR/duyệt.
- Không chạy `npm run build` khi dev server đang chạy (dùng chung `.next`, làm hỏng CSS của dev server).

## Ràng buộc
- Không thêm dependency khi chưa được chủ repo duyệt.
- Không hiển thị số điện thoại trên giao diện web; CV PDF là nguồn sự thật cho dữ kiện nghề nghiệp.
- Copy công khai bằng tiếng Anh.
