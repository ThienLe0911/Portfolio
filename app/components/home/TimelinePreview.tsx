import { getTimeline } from '../../lib/timeline';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Xem nhanh các mốc gần nhất; chi tiết ở /timeline.
export default function TimelinePreview() {
  const items = getTimeline().slice(0, 3);

  return (
    <Section aria-labelledby="journey-title">
      <Container>
        <SectionHeader
          id="journey-title"
          eyebrow="Journey"
          title="How I got here"
          action={
            <Button href="/timeline" variant="ghost">
              Full timeline
              <ArrowRightIcon size={16} />
            </Button>
          }
        />
        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.id}>
              <ScrollReveal delay={i * 60} className="h-full">
                <Card className="h-full p-6">
                  <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{item.period}</p>
                  <h3 className="mt-3 text-h4">{item.title}</h3>
                  {item.org ? <p className="mt-2 text-body-s text-muted">{item.org.company}</p> : null}
                </Card>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
