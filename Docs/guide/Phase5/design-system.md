# Phase 5 — Design System Foundation

## 1) Color System (Semantic)
### Neutral (core)
- background
- surface
- text-primary
- text-secondary
- border

### Brand Accent
- accent-primary
- accent-secondary (chỉ dùng cho highlight phụ)

### Feedback
- success
- warning
- error
- info

## 2) Theme Tokens
> Cập nhật 2026-12 cho Portfolio v2 (hướng "Engineering Blueprint", xem `Docs/features/portfolio-v2/visual-shell/`). Mọi cặp chữ/nền đã kiểm WCAG AA.

### Light "paper"
- background: #F4F1EA (lưới giấy kẻ ô 32px = text-primary ở 5%)
- surface: #FBFAF6
- surface-2: #E9E4D8
- text-primary (ink): #1C1B19
- text-secondary: #45433E
- text-subtle (chú thích): #5F5C55
- line (viền mạnh): = text-primary
- accent-primary: #B23A0B · accent-soft: #FFF1E6 · on-accent: #FFFFFF

### Dark "blueprint"
- background: #0E1A2B (lưới = text-primary ở 6%)
- surface: #13233A
- surface-2: #1A2E4A
- text-primary: #E9EEF5
- text-secondary: #B4C0D1
- text-subtle: #93A1B6
- line: text-primary ở 60% (#9199A4)
- accent-primary: #FF9A5C · accent-soft: #2A2420 · on-accent: #0E1A2B

## 3) Typography
- Heading font: Space Grotesk
- Body font: Inter
- Mono/supporting data: JetBrains Mono (nhãn kiểu bản vẽ, số liệu, chú thích)

Scale recommendation:
- Display: 56/64
- H1: 44/52
- H2: 34/42
- H3: 28/36
- H4: 22/30
- Body L: 18/30
- Body M: 16/28
- Body S: 14/24
- Caption: 12/18

## 4) Spacing & Sizing
- Base unit: 4px
- Common spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96
- Section vertical spacing desktop: 96-128
- Section vertical spacing mobile: 56-80

## 5) Radius & Elevation
- Radius: **0** cho button, card, chip (ngoại lệ: chấm trạng thái và ảnh chân dung tròn).
- Shadow: **không dùng**. Phân lớp bằng viền 1–1,5px và nền giấy/surface.
- Hover: đổi màu viền/nền (accent), không nâng khối.

## 6) Component Baseline
- Buttons: Primary, Secondary, Ghost
- Inputs: default, focus, error, disabled
- Cards: ProjectCard, MetricCard, TimelineItem
- Navigation: sticky top bar + mobile drawer
- Figure: khung sơ đồ có nhãn "FIG. 0n —" và chú thích mono
- DrawIn: đường nối/khung vẽ dần một lần khi vào viewport

## 7) Accessibility Baseline
- Contrast: WCAG AA tối thiểu cho text/body.
- Focus ring phải luôn nhìn thấy.
- Touch targets >= 44px cho mobile.
- Viền dùng để phân biệt vùng phải đạt ≥ 3:1 với nền.
