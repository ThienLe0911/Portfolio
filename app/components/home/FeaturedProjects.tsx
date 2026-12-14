import Link from 'next/link';
import { getFeaturedProjects } from '../../lib/projects';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Chip from '../ui/Chip';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

export default function FeaturedProjects() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <Section id="projects" aria-labelledby="featured-title">
      <Container>
        <SectionHeader
          id="featured-title"
          eyebrow="Selected work"
          title="Featured projects"
          description="Products I built and the engineering decisions behind them."
          action={
            <Button href="/projects" variant="ghost">
              All projects
              <ArrowRightIcon size={16} />
            </Button>
          }
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => {
            const tech = project.story.tech ?? [];
            return (
              <li key={project.id}>
                <ScrollReveal delay={(i % 2) * 60} className="h-full">
                  <Card interactive className="relative flex h-full flex-col p-6 md:p-7">
                    <h3 className="text-h4">{project.title}</h3>
                    <p className="mt-1 text-body-s text-muted">{project.story.tagline}</p>
                    {project.story.impact ? (
                      <p className="mt-5 text-body text-fg">{project.story.impact}</p>
                    ) : null}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {tech.slice(0, 5).map((t) => (
                        <Chip key={t} mono>
                          {t}
                        </Chip>
                      ))}
                      {tech.length > 5 ? <Chip mono>+{tech.length - 5}</Chip> : null}
                    </div>
                    <Link
                      href={`/projects/${project.id}`}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-body-s font-semibold text-accent after:absolute after:inset-0 after:rounded-2xl"
                    >
                      Read case study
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
