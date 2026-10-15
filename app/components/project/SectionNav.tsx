'use client';

import { useEffect, useRef, useState } from 'react';
import { cx } from '../ui/cx';

export interface SectionNavItem {
  id: string;
  label: string;
}

// Anchor nav của trang chi tiết dự án.
// - lg+: cột dọc sticky bên trái nội dung.
// - dưới lg: thanh ngang cuộn được, sticky ngay dưới navbar (cao 64px => top-16).
// Href là anchor thuần nên vẫn nhảy được khi JS lỗi; scroll-spy chỉ làm rõ mục đang xem.
export default function SectionNav({ items }: { items: SectionNavItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  const listRef = useRef<HTMLUListElement>(null);
  const key = items.map((item) => item.id).join('|');

  useEffect(() => {
    const ids = key.split('|').filter(Boolean);

    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash && ids.includes(hash)) setActiveId(hash);

    if (!('IntersectionObserver' in window)) return;

    // Dải theo dõi: từ dưới thanh sticky tới ~45% chiều cao viewport.
    // Mục active = mục cuối cùng (theo thứ tự) đang giao với dải này.
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = ids.filter((id) => visible.has(id)).pop();
        if (current) setActiveId(current);
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  // Thanh ngang: đưa mục đang xem vào giữa vùng nhìn thấy.
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const el = list.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [activeId]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 z-30 -mx-5 border-b border-line bg-bg px-5 md:-mx-8 md:px-8 lg:top-24 lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:px-0"
    >
      <p
        aria-hidden="true"
        className="mb-3 hidden font-mono text-caption uppercase tracking-[0.14em] text-muted lg:block"
      >
        On this page
      </p>
      <ul
        ref={listRef}
        className="relative flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:py-0"
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => setActiveId(item.id)}
                className={cx(
                  'inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 text-body-s transition-colors duration-fast ease-primary',
                  'lg:-ml-px lg:w-full lg:rounded-none lg:border-l-2',
                  active
                    ? 'bg-accent/10 font-semibold text-accent lg:border-accent lg:bg-transparent'
                    : 'text-muted hover:text-fg lg:border-transparent',
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
