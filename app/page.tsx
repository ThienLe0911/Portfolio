import ContactCta from './components/home/ContactCta';
import FeaturedProjects from './components/home/FeaturedProjects';
import Hero from './components/home/Hero';
import HowIWork from './components/home/HowIWork';
import Proof from './components/home/Proof';
import type { Metadata } from 'next';
import { homeMetadata } from './lib/home';

// FR-8 (v2 L3): title/description riêng cho Home; ảnh OG dùng ảnh chung của L1.
export const metadata: Metadata = {
  title: { absolute: homeMetadata.title },
  description: homeMetadata.description,
  // openGraph của page thay hẳn object của layout (Next merge nông) nên khai báo lại đủ trường.
  openGraph: { type: 'website', siteName: 'Le Hoang Thien', locale: 'en_US', title: homeMetadata.title, description: homeMetadata.description },
};

// v2 L3 FR-1: định vị + tín hiệu remote → bằng chứng → case study → cách làm việc → liên hệ.
export default function Home() {
  return (
    <main>
      <Hero />
      <Proof />
      <FeaturedProjects />
      <HowIWork />
      <ContactCta />
    </main>
  );
}
