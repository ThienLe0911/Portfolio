import { cx } from './cx';

// v2 (L1 FR-3): card phẳng, góc vuông, viền mảnh, không bóng. `interactive`: hover đổi viền sang accent.
export default function Card({
  children,
  className,
  interactive = false,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  as?: 'div' | 'article' | 'li' | 'section';
}) {
  return (
    <Tag
      data-ui="card"
      className={cx(
        'rounded-none border border-line bg-surface',
        interactive && 'transition-[border-color,background-color] duration-std ease-primary hover:border-accent hover:bg-accent-soft/40',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
