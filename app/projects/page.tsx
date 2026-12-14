import type { Metadata } from 'next';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';
import ProjectsExplorer from '../components/projects/ProjectsExplorer';
import type { ProjectCardData } from '../components/projects/ProjectCard';
import {
  filterProjects,
  getCaseStudies,
  projectFilters,
  type Project,
} from '../lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Case studies of the production platforms Le Hoang Thien has built, with the engineering decisions behind each one.',
};

function toCard(p: Project): ProjectCardData {
  return {
    id: p.id,
    title: p.title,
    tagline: p.story.tagline,
    impact: p.story.impact,
    tech: p.story.tech ?? [],
    metrics: p.metrics.map(({ key, label, compact }) => ({ key, label, compact })),
    live: p.story.links?.live,
  };
}

export default function ProjectsPage() {
  const cards = getCaseStudies().map(toCard);
  const groups = Object.fromEntries(
    projectFilters.map((f) => [f, filterProjects(f).map((p) => p.id)]),
  );

  return (
    <main>
      <Section className="pb-8 md:pb-10 lg:pb-12">
        <Container>
          <SectionHeader
            as="h1"
            eyebrow="Projects"
            title="Case studies"
            description="Products I have built end to end, and the engineering decisions behind them."
          />
        </Container>
      </Section>

      <Section aria-labelledby="case-studies-heading" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <h2 id="case-studies-heading" className="sr-only">
            Case studies
          </h2>
          <ProjectsExplorer
            filters={projectFilters}
            projects={cards}
            groups={groups}
            defaultFilter={projectFilters[0]}
          />
        </Container>
      </Section>


      <Section tone="muted" aria-labelledby="projects-contact-heading">
        <Container>
          <ScrollReveal>
            <SectionHeader
              id="projects-contact-heading"
              title="Working on something similar?"
              description="I am happy to talk through the details behind any of these projects."
              action={
                <Button href="/contact" size="lg">
                  Contact
                </Button>
              }
            />
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  );
}
