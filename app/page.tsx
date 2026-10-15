import About from './components/home/About';
import ContactCta from './components/home/ContactCta';
import FeaturedProjects from './components/home/FeaturedProjects';
import Hero from './components/home/Hero';
import Learning from './components/home/Learning';
import Metrics from './components/home/Metrics';
import Skills from './components/home/Skills';
import TimelinePreview from './components/home/TimelinePreview';

// Thứ tự theo Phase 4 content-hierarchy: định vị → bằng chứng → dự án → chuyển đổi.
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Metrics />
      <FeaturedProjects />
      <Skills />
      <TimelinePreview />
      <Learning />
      <ContactCta />
    </main>
  );
}
