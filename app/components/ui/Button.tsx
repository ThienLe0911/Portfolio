import Link from 'next/link';
import { cx } from './cx';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,box-shadow,color] duration-fast ease-primary disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent shadow-card hover:bg-accent/90 hover:shadow-card-hover',
  secondary: 'border border-line bg-surface text-fg hover:border-accent/50 hover:bg-surface-2',
  ghost: 'text-fg hover:bg-surface-2',
};

// Chiều cao tối thiểu 44px (touch target, Phase 5).
const sizes: Record<Size, string> = {
  md: 'min-h-[44px] px-5 text-body-s',
  lg: 'min-h-[48px] px-6 text-body',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type LinkProps = CommonProps & {
  href: string;
  /** Link ra ngoài: mở tab mới với rel an toàn. */
  external?: boolean;
  /** Tải file thay vì điều hướng (vd. CV PDF). */
  download?: boolean | string;
};

type NativeButtonProps = CommonProps & {
  href?: undefined;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type ButtonProps = LinkProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cx(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, external, download } = props;
    const isInternal = href.startsWith('/') && !download && !external;
    if (isInternal) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
