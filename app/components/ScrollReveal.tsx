'use client';

import { useEffect, useRef } from 'react';

// Fade + slide-up ngắn khi section vào viewport (Phase 5 motion-spec).
// Nội dung mặc định LUÔN hiển thị: chỉ khi JS xác nhận phần tử nằm dưới màn hình
// (và người dùng không bật reduced-motion) mới ẩn tạm rồi hiện lại.
// Không JS / không IntersectionObserver / reduced-motion => không có hiệu ứng.
export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  /** Trễ (ms) để stagger rất ngắn; nên ≤ 120. */
  delay?: number;
  /** @deprecated Chỉ còn slide-up; tham số giữ để code cũ biên dịch, sẽ gỡ ở T19. */
  direction?: 'up' | 'left' | 'right' | 'none';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    // Đã nằm trong màn hình khi tải trang => không cần hiệu ứng.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.reveal = 'hidden';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.transitionDelay = `${delay}ms`;
        el.dataset.reveal = 'shown';
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
