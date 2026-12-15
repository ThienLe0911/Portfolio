# Dọn `phase2_content.json` (việc nhỏ sau v2)

- **Trạng thái:** CHỜ DUYỆT (2026-12-15). Chưa sửa code.
- **Nguồn:** phần "Out Of Scope" của L3 và L4 ("Dọn `phase2_content.json` … dọn ở lát sau"), L5 spec.
- **Nhánh:** `chore/v2-retire-phase2-content`, tạo từ `main` (`b7a3174`, đã có L1–L5). Merge riêng; rollback bằng revert merge.
- Việc nhỏ, một lần giao: spec, tasks và validation gộp trong file này.

## Hiện trạng (đã kiểm trên `main` `b7a3174`)

- `Docs/guide/Phase2/phase2_content.json` (6 KB) có 8 khối: `meta`, `hero`, `about`, `metrics`, `timeline`, `learning`, `contact`, `assets`. Tất cả là dữ liệu **v1** (CV cũ, timeline 3 mốc có "Now", avatar cartoon).
- Nơi duy nhất trong code đọc file: `app/lib/portfolio.ts` › `export const portfolioContent`. **Không file nào dùng `portfolioContent`** (grep `app/`, `e2e/`). Sau L3 (Home) và L4 (`timeline.ts`), nội dung nằm ở `app/lib/{cv,home,howIWork,contact,timeline,caseStudies}.ts`.
- `AGENTS.md` (mục Stack) vẫn ghi file này là nguồn dữ liệu nội dung, nên agent hay người đọc sau dễ sửa nhầm vào file chết.
- Tài liệu lịch sử nhắc tới file: `Docs/guide/Phase2/phase2-handoff.md`, `Docs/guide/Phase4/plan.md`, `Docs/guide/Phase6/content-integration-checklist.md`, `Docs/features/portfolio-redesign/*` (v1), và các spec v2 L3/L4/L5.

## Goal

Không còn dữ liệu nội dung chết, lệch CV, có thể bị sửa nhầm. Nguồn sự thật cho nội dung là `app/lib/*.ts` (và `phase3_case_studies.json` cho danh sách case study), ghi rõ trong `AGENTS.md`.

## Thay đổi đề xuất

1. **Xoá** `Docs/guide/Phase2/phase2_content.json`. Nội dung vẫn còn trong git history.
2. `app/lib/portfolio.ts`: bỏ import và export `portfolioContent`; giữ `caseStudyContent` (đang dùng ở `projects.ts`).
3. `AGENTS.md` mục Stack: dữ liệu nội dung là `app/lib/*.ts` và `Docs/guide/Phase3/phase3_case_studies.json`; bỏ `phase2_content.json`.
4. `Docs/guide/Phase2/phase2-handoff.md`: thêm một dòng ghi chú "Retired 2026-12-15 (v2): bundle đã gỡ, nội dung chuyển vào `app/lib/*.ts`; xem git history." Không sửa phần còn lại.
5. **Không sửa** tài liệu lịch sử khác (Phase4, Phase6, portfolio-redesign, spec v2): đó là bản ghi quyết định tại thời điểm viết.
6. **Không đụng** các file nguồn khác trong `Docs/guide/Phase2/` (`hero.en.md`, `timeline.json`, `metrics.json`…): đó là tài liệu soạn thảo Phase 2, không có code nào import.

## Ràng buộc

- Không đổi giao diện hay nội dung trang nào (BR-7: e2e xanh, không cập nhật test).
- Không thêm dependency.
- `AGENTS.md` nằm trong nhóm đường dẫn nhạy cảm của quy trình kiểm trên Mac: diff nhạy cảm lần sau sẽ **không trống** (chỉ có file này). Không cần chạy AC-12 trên Mac vì không đổi trang và CV.

## Quyết định cần user chốt

| # | Vấn đề | Đề xuất |
|---|--------|---------|
| **C-D1** | Xoá hẳn hay giữ file với nhãn "archived" | **Xoá.** Giữ lại vẫn có thể bị đọc hay sửa nhầm; git history đã giữ bản gốc. |
| **C-D2** | Sửa `AGENTS.md` | **Sửa một dòng Stack** như mục 3. Đây là file hướng dẫn agent, nên chỉ đổi khi bạn duyệt. |

## Tasks

| # | Task | Kiểm |
|---|------|------|
| T1 | Ghi baseline: `npm run build` (First Load JS chung và từng route). | V-3 |
| T2 | Thay đổi 1–4 ở trên. | V-1, V-2 |
| T3 | `npx tsc --noEmit`; `npm run build`; toàn bộ `npm run test:e2e` trên cloud. Ghi kết quả vào mục Báo cáo. | V-3, V-4 |

## Validation

| Mã | Kiểm | Mong đợi |
|---|---|---|
| V-1 | `grep -rn "phase2_content" app e2e AGENTS.md next.config.js tailwind.config.ts` | Không còn kết quả |
| V-2 | `test -e Docs/guide/Phase2/phase2_content.json` | Không tồn tại; `caseStudyContent` vẫn export và `/projects` vẫn có 4 case study (e2e hiện có) |
| V-3 | `npm run build` | Thành công; First Load JS mỗi route **không tăng** so với T1 |
| V-4 | `npm run test:e2e` (cloud) | Mọi test xanh, trừ AC-12 do proxy chặn linkedin.com (đã xanh trên Mac ở L5, không đổi gì liên quan) |

## Báo cáo

_(chưa chạy)_
