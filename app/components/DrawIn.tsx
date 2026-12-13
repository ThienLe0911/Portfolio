import { cx } from './ui/cx';

// Hiệu ứng "draw-in" của hướng Engineering Blueprint (spec L1 FR-9):
// bốn cạnh khung vẽ dần một lần (tổng ~600 ms) rồi đứng yên.
// - CSS thuần: không phụ thuộc JS/rAF; tắt JS vẫn chạy và kết thúc ở trạng thái đầy đủ.
// - Nằm trong ScrollReveal còn ẩn ([data-reveal='hidden']) thì tạm dừng → chạy khi vào viewport.
// - prefers-reduced-motion: tắt hẳn, khung hiện đầy đủ ngay (xem globals.css).
export default function DrawIn({
  children,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'figure' | 'section';
}) {
  return (
    <Tag data-draw-in className={cx('relative', className)}>
      <span aria-hidden="true" className="draw-edge draw-edge-top" />
      <span aria-hidden="true" className="draw-edge draw-edge-right" />
      <span aria-hidden="true" className="draw-edge draw-edge-bottom" />
      <span aria-hidden="true" className="draw-edge draw-edge-left" />
      {children}
    </Tag>
  );
}

/** Đường nối của sơ đồ, vẽ dần theo chiều `direction`. Dùng cho sơ đồ hero (lát L3). */
export function DrawLine({
  direction = 'y',
  delay = 0,
  className,
}: {
  direction?: 'x' | 'y';
  /** Trễ (ms) để vẽ nối tiếp các đoạn. */
  delay?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      data-draw-in
      style={{ animationDelay: `${delay}ms` }}
      className={cx('draw-line block', direction === 'x' ? 'draw-line-x' : 'draw-line-y', className)}
    />
  );
}
