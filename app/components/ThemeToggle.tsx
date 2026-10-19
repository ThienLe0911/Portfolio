'use client';

import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from './icons';

const STORAGE_KEY = 'theme';

// Công tắc light/dark. Theme mặc định do CSS theo hệ điều hành;
// script inline ở layout đặt data-theme trước khi paint nếu đã có lựa chọn lưu.
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      const explicit = root.getAttribute('data-theme');
      setIsDark(explicit ? explicit === 'dark' : media.matches);
    };
    sync();
    // Chưa có lựa chọn thủ công => theo dõi thay đổi của hệ điều hành.
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const toggle = () => {
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage bị chặn: vẫn đổi theme cho phiên hiện tại */
    }
    setIsDark(next === 'dark');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={toggle}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors duration-fast ease-primary hover:bg-surface-2 ${className}`}
    >
      <SunIcon className="theme-icon-sun" />
      <MoonIcon className="theme-icon-moon" />
    </button>
  );
}
