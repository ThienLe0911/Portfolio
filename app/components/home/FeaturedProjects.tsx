import Link from 'next/link';
import { getCaseStudies } from '../../lib/projects';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Chip from '../ui/Chip';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

const MAX_TECH = 4;

// Selected work (v2 L3 FR-4): 4 case study của L2, nhãn FIG. theo vị trí (cùng cách tính ở trang chi tiết),
// 1–2 cardResults, stack rút gọn. Cả card bấm được nhờ stretched link.
export default function FeaturedProjects() {
  const projects = getCaseStudies();

  return (
    <Section id="work" aria-labelledby="work-title">
      <Container>
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          title="Case studies"
          action={
            <Button href="/projects" variant="ghost">
              All work
              <ArrowRightIcon size={16} />
            </Button>
          }
        />

        <ul data-work className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => {
            const tech = project.story.tech ?? [];
            const results = (project.story.cardResults ?? []).slice(0, 2);
            return (
              <li key={project.id}>
                <ScrollReveal delay={(i % 2) * 60} className="h-full">
                  <Card as="article" interactive className="relative flex h-full flex-col p-6 md:p-7">
                    <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">
                      FIG. {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 text-h4">{project.title}</h3>
                    <p className="mt-1 text-body-s text-muted">{project.story.tagline}</p>
                    {results.length > 0 ? (
                      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-5 min-[420px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                        {results.map((r) => (
                          <div key={r.value} className="flex min-w-0 flex-col-reverse justify-end gap-1">
                            <dt className="text-caption text-muted">{r.label}</dt>
                            <dd className="whitespace-nowrap font-mono text-body font-semibold text-fg">{r.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    <ul data-stack className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                      {tech.slice(0, MAX_TECH).map((t) => (
                        <li key={t}>
                          <Chip mono>{t}</Chip>
                        </li>
                      ))}
                      {tech.length > MAX_TECH ? (
                        <li>
                          <Chip mono>{`+${tech.length - MAX_TECH}`}</Chip>
                        </li>
                      ) : null}
                    </ul>
                    <Link
                      href={`/projects/${project.id}`}
                      className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-6 text-body-s font-semibold text-accent after:absolute after:inset-0 after:content-['']"
                    >
                      Read case study
                      <span className="sr-only">: {project.title}</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                  </Card>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
