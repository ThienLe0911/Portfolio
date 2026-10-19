import { skillGroups } from '../../lib/cv';
import ScrollReveal from '../ScrollReveal';
import Chip from '../ui/Chip';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Kỹ năng theo nhóm đúng như CV; tĩnh, dễ quét (thay cho ticker chạy liên tục).
export default function Skills() {
  return (
    <Section tone="muted" aria-labelledby="skills-title">
      <Container>
        <SectionHeader id="skills-title" eyebrow="Skills" title="What I work with" />
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <ScrollReveal key={group.label} delay={(i % 3) * 50}>
              <h3 className="font-mono text-caption font-medium uppercase tracking-[0.14em] text-accent">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
