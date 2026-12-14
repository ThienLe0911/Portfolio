'use client';

import { useEffect, useState } from 'react';

// Chuyển route nhẹ: chỉ fade (opacity) 240ms bằng CSS animation — không dùng
// transform (không ảnh hưởng position: sticky/fixed của trang con) và không phụ
// thuộc JS/rAF nên nội dung không thể bị kẹt ở opacity 0.
// Lần tải đầu (SSR + hydrate) KHÔNG animate; chỉ animate khi điều hướng client.
// prefers-reduced-motion: rule toàn cục trong globals.css đã rút animation về ~0ms.
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <div id="content" className={animate ? 'animate-page-in' : undefined}>
      {children}
    </div>
  );
}
