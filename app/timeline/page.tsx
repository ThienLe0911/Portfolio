import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollReveal from '../components/ScrollReveal';
import { ArrowRightIcon } from '../components/icons';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Container from '../components/ui/Container';
import { cx } from '../components/ui/cx';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import { education } from '../lib/cv';
import { getTimeline } from '../lib/timeline';

export const metadata: Metadata = {
  title: 'Timeline | Le Hoang Thien',
  description: 'How Le Hoang Thien grew from front-end foundations to owning products end to end.',
};

export default function TimelinePage() {
  const items = getTimeline();

  return (
    <main>
      <Section>
        <Container>
          <SectionHeader
            as="h1"
            eyebrow="Timeline"
            title="From front-end foundations to systems thinking"
            description="The path so far: what I built at each stage and what it taught me."
          />

          <ol className="mt-12 md:mt-16">
            {items.map((item, index) => (
              <li
                key={item.id}
                className={cx(
                  'relative border-l border-line pb-12 pl-6 md:pl-10',
                  index === items.length - 1 && 'pb-0',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    'absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2',
                    item.isCurrent ? 'border-accent bg-accent' : 'border-line bg-bg',
                  )}
                />
                <ScrollReveal delay={index * 60}>
                  <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{item.period}</p>
                  <h2 className="mt-2 text-h3">{item.title}</h2>
                  {item.org ? (
                    <p className="mt-1 text-body-s font-medium text-fg">
                      {item.org.company} <span className="text-muted">· {item.org.role}</span>
                    </p>
                  ) : null}
                  <p className="mt-3 max-w-[68ch] text-body text-muted">{item.description}</p>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-5 max-w-[68ch] space-y-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-body-s text-fg">
                          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.caseStudies.length > 0 ? (
                    <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-body-s">
                      <span className="w-full text-muted sm:w-auto">Case studies:</span>
                      {item.caseStudies.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/projects/${c.slug}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent hover:underline"
                        >
                          {c.title}
                          <ArrowRightIcon size={16} />
                        </Link>
                      ))}
                    </p>
                  ) : null}
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="muted" aria-labelledby="education-title">
        <Container>
          <SectionHeader id="education-title" eyebrow="Education" title="Where I studied" />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <li key={e.school}>
                <Card className="p-6">
                  <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{e.period}</p>
                  <h3 className="mt-2 text-h4">{e.degree}</h3>
                  <p className="mt-1 text-body-s text-muted">{e.school}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="text-center">
          <h2 className="text-h2">Want to talk about what I could build with you?</h2>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" size="lg">
              Get in touch
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
