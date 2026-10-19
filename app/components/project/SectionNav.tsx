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
  const lockUntil = useRef(0);
  const key = items.map((item) => item.id).join('|');

  useEffect(() => {
    const ids = key.split('|').filter(Boolean);

    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash && ids.includes(hash)) setActiveId(hash);

    // Mục active = mục cuối cùng có đỉnh đã đi qua đường mốc (ngay dưới các thanh sticky).
    // Chạm đáy trang thì mục cuối cùng active. Sau khi bấm anchor, bỏ qua scroll-spy một lúc
    // để mục vừa bấm không bị ghi đè trong lúc trang đang cuộn / khi không cuộn tới đỉnh được.
    const LINE = 160;
    const update = () => {
      if (Date.now() < lockUntil.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINE) current = id;
      }
      if (atBottom) current = ids[ids.length - 1];
      setActiveId(current);
    };

    if (!hash) update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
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
                onClick={() => {
                  lockUntil.current = Date.now() + 1000;
                  setActiveId(item.id);
                }}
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
