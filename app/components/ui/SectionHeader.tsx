import { cx } from './cx';

// Tiêu đề section: eyebrow (mono) → heading → mô tả, có slot hành động bên phải.
export default function SectionHeader({
  eyebrow,
  fig,
  title,
  description,
  id,
  as: Heading = 'h2',
  action,
  className,
}: {
  eyebrow?: string;
  /** Nhãn kiểu bản vẽ (v2 L1 FR-3), vd. "01" → "FIG. 01 — <eyebrow>". */
  fig?: string;
  title: string;
  description?: string;
  id?: string;
  as?: 'h1' | 'h2';
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-x-8 gap-y-4', className)}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">
            {fig ? `FIG. ${fig} — ` : null}
            {eyebrow}
          </p>
        ) : null}
        <Heading id={id} className={cx(Heading === 'h1' ? 'text-h1' : 'text-h2', eyebrow && 'mt-3')}>
          {title}
        </Heading>
        {description ? <p className="mt-4 text-body-l text-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
