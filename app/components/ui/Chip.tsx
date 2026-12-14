import { cx } from './cx';

// Nhãn nhỏ: tag công nghệ / phân loại. `mono` cho dữ liệu kỹ thuật.
export default function Chip({
  children,
  tone = 'default',
  mono = false,
  className,
}: {
  children: React.ReactNode;
  tone?: 'default' | 'accent';
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      data-ui="chip"
      className={cx(
        'inline-flex items-center rounded-none border px-2.5 py-1 text-caption',
        mono && 'font-mono',
        tone === 'accent'
          ? 'border-accent/50 bg-accent-soft text-accent'
          : 'border-line/40 bg-surface text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
