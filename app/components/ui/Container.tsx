import { cx } from './cx';

// Phase 5 responsive-rules: mobile padding 16–20, tablet 24–32, desktop 32–40,
// max-width 1200 (wide 1280). `narrow` dùng cho trang đọc dài.
export default function Container({
  children,
  className,
  size = 'default',
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow';
  as?: 'div' | 'header' | 'footer' | 'nav';
}) {
  return (
    <Tag
      className={cx(
        'mx-auto w-full px-5 md:px-8 lg:px-10',
        size === 'narrow' ? 'max-w-[760px]' : 'max-w-[1200px] min-[1440px]:max-w-[1280px]',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
