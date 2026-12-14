import { portfolioContent } from '../../lib/portfolio';
import ScrollReveal from '../ScrollReveal';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Tối đa 4 metrics (File 2). Số lấy từ dữ liệu, không làm tròn lại trong UI.
export default function Metrics() {
  const metrics = portfolioContent.metrics.slice(0, 4);

  return (
    <Section tone="muted" aria-labelledby="metrics-title">
      <Container>
        <SectionHeader id="metrics-title" eyebrow="Impact" title="Work that runs in production" />
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <li key={m.id}>
              <ScrollReveal delay={i * 50}>
                <div className="border-t border-line pt-5">
                  <p className="font-mono text-h2 text-fg">{m.display}</p>
                  <p className="mt-2 text-body-s font-semibold text-fg">{m.label}</p>
                  <p className="mt-1 text-caption text-muted">{m.description}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
