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
      className={cx(
        'inline-flex items-center rounded-full border px-3 py-1 text-caption',
        mono && 'font-mono',
        tone === 'accent'
          ? 'border-accent/30 bg-accent/10 text-accent'
          : 'border-line bg-surface text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
