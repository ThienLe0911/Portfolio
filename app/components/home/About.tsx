import { portfolioContent } from '../../lib/portfolio';
import ScrollReveal from '../ScrollReveal';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Narrative-driven, không liệt kê công nghệ (File 2).
export default function About() {
  const { about } = portfolioContent;

  return (
    <Section id="about" aria-labelledby="about-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader id="about-title" eyebrow="About" title="Growing from front end to the whole system" className="self-start" />
          <ScrollReveal>
            <div className="max-w-[68ch] space-y-5 text-body-l text-muted">
              {about.extended_story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
