import './globals.css';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Manrope, Sora } from 'next/font/google';
import Footer from './components/Footer';
import NavBar from './components/NavBar';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: 'Le Hoang Thien | Fullstack Developer',
  description:
    'Fullstack Developer with 4 years of experience designing reliable systems at scale — React, Next.js, Node.js and Flutter.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F7F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1116' },
  ],
};

// Chạy trước khi paint: áp lựa chọn theme đã lưu để không nhấp nháy.
// Không có lựa chọn => CSS tự theo prefers-color-scheme.
const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only z-[60] rounded-lg bg-accent px-4 py-2 text-body-s font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
