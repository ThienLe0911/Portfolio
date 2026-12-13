import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import { getAllProjectSlugs } from './lib/projects';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

// URL công khai của site để tạo link tuyệt đối cho Open Graph (spec L1 FR-8).
// Chưa có domain: đặt NEXT_PUBLIC_SITE_URL khi triển khai; mặc định là máy cục bộ.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
const description =
  'Full-stack developer (4+ years) building payment, identity and event systems that stay correct under concurrency — Node.js, React/Next.js and Flutter. Based in Ho Chi Minh City, open to remote full-time (GMT+7).';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Le Hoang Thien — Full-stack Developer (Remote, GMT+7)',
    template: '%s | Le Hoang Thien',
  },
  description,
  openGraph: {
    type: 'website',
    siteName: 'Le Hoang Thien',
    title: 'Le Hoang Thien — Full-stack Developer (Remote, GMT+7)',
    description,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F1EA' },
    { media: '(prefers-color-scheme: dark)', color: '#0E1A2B' },
  ],
};

// Chạy trước khi paint: áp lựa chọn theme đã lưu để không nhấp nháy.
// Không có lựa chọn => CSS tự theo prefers-color-scheme.
const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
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
        <NavBar projectSlugs={getAllProjectSlugs()} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
