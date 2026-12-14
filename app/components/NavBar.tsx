'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '../lib/cv';
import { DownloadIcon } from './icons';
import MobileMenu from './MobileMenu';
import { isActivePath, navLinks, remoteTag } from './navigation';
import ThemeToggle from './ThemeToggle';
import Button from './ui/Button';
import Container from './ui/Container';
import { cx } from './ui/cx';

// Lưu ý: lớp blur nằm ở phần tử con, không phải <header>, vì backdrop-filter
// biến phần tử thành containing block của drawer `position: fixed`.
// `projectSlugs` do layout (server) truyền xuống để không kéo dữ liệu case study vào bundle client.
export default function NavBar({ projectSlugs }: { projectSlugs: readonly string[] }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-line bg-bg/90 backdrop-blur-md">
        <Container>
          <nav aria-label="Primary" className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-3 text-fg">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center border-[1.5px] border-fg font-mono text-body-s font-medium"
              >
                LHT
              </span>
              <span className="sr-only font-heading text-body font-semibold tracking-tight lg:not-sr-only">{profile.name}</span>
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href, projectSlugs);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cx(
                        'relative inline-flex min-h-[44px] items-center px-3 text-body-s font-medium transition-colors duration-fast ease-primary',
                        active
                          ? 'text-fg after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:bg-accent'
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
              <span className="border border-dashed border-line px-2.5 py-1.5 font-mono text-caption uppercase tracking-[0.08em] text-muted">
                {remoteTag}
              </span>
              <ThemeToggle />
              <Button href={profile.resume} download variant="secondary">
                <DownloadIcon size={16} />
                Resume
              </Button>
            </div>

            <MobileMenu projectSlugs={projectSlugs} />
          </nav>
        </Container>
      </div>
    </header>
  );
}
