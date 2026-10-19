import { cx } from './cx';

// Card phẳng, viền mảnh, bóng rất nhẹ. `interactive` thêm hover nâng 1 mức.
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
      className={cx(
        'rounded-2xl border border-line bg-surface shadow-card',
        interactive &&
          'transition-[transform,box-shadow,border-color] duration-std ease-primary hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card-hover',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
