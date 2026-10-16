'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '../lib/cv';
import { DownloadIcon } from './icons';
import MobileMenu from './MobileMenu';
import { isActivePath, navLinks } from './navigation';
import ThemeToggle from './ThemeToggle';
import Button from './ui/Button';
import Container from './ui/Container';
import { cx } from './ui/cx';

// Lưu ý: lớp blur nằm ở phần tử con, không phải <header>, vì backdrop-filter
// biến phần tử thành containing block của drawer `position: fixed`.
export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-line bg-bg/85 backdrop-blur-md">
        <Container>
          <nav aria-label="Primary" className="flex h-16 items-center justify-between gap-6">
            <Link href="/" className="inline-flex min-h-[44px] items-center font-heading text-body font-semibold tracking-tight text-fg">
              {profile.name}
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cx(
                        'relative inline-flex min-h-[44px] items-center px-3 text-body-s font-medium transition-colors duration-fast ease-primary',
                        active
                          ? 'text-fg after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent'
                          : 'text-muted hover:text-fg',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden items-center gap-2 md:flex">
              <ThemeToggle />
              <Button href={profile.resume} download variant="secondary">
                <DownloadIcon size={16} />
                Resume
              </Button>
            </div>

            <MobileMenu />
          </nav>
        </Container>
      </div>
    </header>
  );
}
