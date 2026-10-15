import { cx } from './cx';

// Khoảng cách dọc: mobile 56, tablet 80, desktop 112 (Phase 5: 56–80 / 96–128).
export default function Section({
  children,
  id,
  className,
  tone = 'default',
  'aria-labelledby': labelledBy,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  tone?: 'default' | 'muted';
  'aria-labelledby'?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        'py-14 md:py-20 lg:py-28',
        tone === 'muted' && 'border-y border-line bg-surface',
        className,
      )}
    >
      {children}
    </section>
  );
}
