'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { profile } from '../lib/cv';
import { CloseIcon, DownloadIcon, MenuIcon } from './icons';
import { isActivePath, navLinks, remoteTag } from './navigation';
import ThemeToggle from './ThemeToggle';
import Button from './ui/Button';
import { cx } from './ui/cx';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Drawer toàn chiều cao cho mobile (< md). Đóng bằng nút, Esc, đổi route
// hoặc khi viewport phóng lên desktop. Khoá cuộn nền, bẫy focus, trả focus về nút mở.
export default function MobileMenu({ projectSlugs }: { projectSlugs: readonly string[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!open) return;
    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const media = window.matchMedia('(min-width: 768px)');
    const onViewport = () => {
      if (media.matches) close();
    };

    document.addEventListener('keydown', onKeyDown);
    media.addEventListener('change', onViewport);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', onViewport);
      opener?.focus();
    };
  }, [open, close]);

  return (
    <div className="md:hidden">
      <button
        ref={openerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-line bg-surface text-fg transition-colors duration-fast ease-primary hover:bg-surface-2"
      >
        <MenuIcon />
      </button>

      {open
        ? createPortal(
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex animate-drawer-in flex-col bg-bg md:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
            <span className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center border-[1.5px] border-fg font-mono text-body-s font-medium">
                LHT
              </span>
              <span className="font-heading text-body font-semibold tracking-tight">{profile.name}</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-none border border-line bg-surface text-fg transition-colors duration-fast ease-primary hover:bg-surface-2"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href, projectSlugs);
                return (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={close}
                      className={cx(
                        'flex min-h-[56px] items-center justify-between font-heading text-h4 transition-colors duration-fast ease-primary',
                        active ? 'text-accent' : 'text-fg',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-4 border-t border-line px-5 py-5">
            <p className="font-mono text-caption uppercase tracking-[0.08em] text-muted">{remoteTag}</p>
            <Button href={profile.resume} download variant="primary" size="lg" className="w-full">
              <DownloadIcon size={18} />
              Download Resume
            </Button>
            <div className="flex items-center justify-between">
              <span className="text-body-s text-muted">Appearance</span>
              <ThemeToggle />
            </div>
          </div>
        </div>,
        document.body,
      )
        : null}
    </div>
  );
}
