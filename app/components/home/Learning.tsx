import { portfolioContent } from '../../lib/portfolio';
import ScrollReveal from '../ScrollReveal';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Học gì tiếp theo — trình bày như hành trình đang diễn ra, không phải tuyên bố chuyên gia (File 1).
export default function Learning() {
  const items = portfolioContent.learning.items;

  return (
    <Section tone="muted" aria-labelledby="learning-title">
      <Container>
        <SectionHeader id="learning-title" eyebrow="Currently learning" title="What I am working on next" />
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.title} className="border-t border-line py-5">
              <ScrollReveal delay={(i % 2) * 50}>
                <h3 className="text-body font-semibold text-fg">{item.title}</h3>
                <p className="mt-1 text-body-s text-muted">{item.description}</p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
