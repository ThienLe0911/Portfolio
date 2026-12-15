import Link from 'next/link';
import { howIWork } from '../../lib/home';
import { ArrowRightIcon } from '../icons';
import ScrollReveal from '../ScrollReveal';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// How I work remotely (v2 L3 FR-5): 4 ý ngắn; L4 thêm link tới mục đầy đủ ở /timeline#how-i-work.
export default function HowIWork() {
  return (
    <Section tone="muted" aria-labelledby="how-title">
      <Container>
        <SectionHeader id="how-title" eyebrow={howIWork.eyebrow} title={howIWork.title} />
        <ol className="mt-10 grid gap-x-10 md:grid-cols-2">
          {howIWork.items.map((item, i) => (
            <li key={item.title} className="border-t border-line py-5">
              <ScrollReveal delay={(i % 2) * 50}>
                <p className="font-mono text-caption text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 text-body font-semibold text-fg">{item.title}</h3>
                <p className="mt-1 text-body-s text-muted">{item.body}</p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
        <Link
          href={howIWork.more.href}
          className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-body-s font-semibold text-accent underline-offset-4 hover:underline"
        >
          {howIWork.more.label}
          <ArrowRightIcon size={16} />
        </Link>
      </Container>
    </Section>
  );
}
