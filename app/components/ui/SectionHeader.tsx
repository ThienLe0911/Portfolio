import { cx } from './cx';

// Tiêu đề section: eyebrow (mono) → heading → mô tả, có slot hành động bên phải.
export default function SectionHeader({
  eyebrow,
  title,
  description,
  id,
  as: Heading = 'h2',
  action,
  className,
}: {
  eyebrow?: string;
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
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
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
