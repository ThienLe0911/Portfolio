import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScrollReveal from '../../components/ScrollReveal';
import { ArrowUpRightIcon } from '../../components/icons';
import SectionNav from '../../components/project/SectionNav';
import CaseFigure from '../../components/project/figures/CaseFigure';
import { slugify } from '../../components/project/slug';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Chip from '../../components/ui/Chip';
import Container from '../../components/ui/Container';
import Section from '../../components/ui/Section';
import SectionHeader from '../../components/ui/SectionHeader';
import { getAllProjectSlugs, getCaseStudies, getProject, getRelatedProjects } from '../../lib/projects';

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.title,
    description: project.story.summary,
  };
}

const metaLabel = 'font-mono text-caption uppercase tracking-[0.14em] text-muted';

export default function ProjectDetailPage({ params }: PageProps) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const { story } = project;
  const related = getRelatedProjects(params.slug, 2);

  const figureNo = String(getCaseStudies().findIndex((p) => p.id === project.id) + 1).padStart(2, '0');

  // Cấu trúc FR-2 (v2 L2): 5 phần có mục lục; "Key results" và "Related" nằm ngoài mục lục.
  const textSections = [
    { title: 'Context', text: story.context },
    { title: 'Problem', text: story.problem },
    { title: 'Decisions', text: undefined },
    { title: 'Results', text: story.results },
    { title: 'My role', text: story.myRole },
  ].map((sec) => ({ ...sec, id: slugify(sec.title) }));
  const navItems = textSections.map(({ id, title }) => ({ id, label: title }));
  const keyResults = story.keyResults ?? [];
  const decisions = story.decisions ?? [];

  const externalLinks = [
    { href: story.links?.live, label: 'Open live project' },
    { href: story.links?.deeplink, label: 'Open app deeplink' },
    { href: story.links?.deeplinkAndroid, label: 'Android deeplink' },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));

  return (
    <main>
      <article>
        <header className="pb-12 pt-10 md:pb-16 md:pt-14">
          <Container>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 text-body-s font-medium text-muted transition-colors duration-fast ease-primary hover:text-fg"
            >
              <span aria-hidden="true">←</span>
              All projects
            </Link>


            <div className="mt-6 max-w-3xl">
              <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">
                Case study · FIG. {figureNo}
              </p>
              <h1 className="mt-3 text-display">{project.title}</h1>
              <p className="mt-4 font-heading text-h4 text-fg">{story.tagline}</p>
              <p className="mt-4 text-body-l text-muted">{story.summary}</p>

              <dl className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className={metaLabel}>Role</dt>
                  <dd className="mt-2 text-body text-fg">{story.role}</dd>
                </div>
                <div>
                  <dt className={metaLabel}>Period</dt>
                  <dd className="mt-2 text-body text-fg">{story.period}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className={metaLabel}>Stack</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-2">
                      {(story.tech ?? []).map((item) => (
                        <li key={item}>
                          <Chip mono>{item}</Chip>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              {externalLinks.length > 0 ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {externalLinks.map((link) => (
                    <Button key={link.label} href={link.href} external variant="secondary">
                      {link.label}
                      <ArrowUpRightIcon size={16} />
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          </Container>
        </header>

        {keyResults.length > 0 ? (
          <section
            aria-labelledby="key-results-heading"
            className="border-y border-line bg-surface py-10 md:py-14"
          >
            <Container>
              <h2 id="key-results-heading" className="text-h4">
                Key results
              </h2>
              <dl className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-4">
                {keyResults.map((kr) => (
                  <Card key={kr.value} className="flex flex-col p-4 md:p-5">
                    <dt className="order-2 mt-2 text-body-s text-muted">{kr.label}</dt>
                    <dd className="order-1 font-mono text-h4 text-fg md:text-h3">{kr.value}</dd>
                  </Card>
                ))}
              </dl>
            </Container>
          </section>
        ) : null}

        <Container className="py-10 md:py-16 lg:py-20">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[13rem_minmax(0,68ch)] lg:gap-16">
            <SectionNav items={navItems} />

            <div>
              {textSections.map(({ id, title, text }) => (
                <section
                  key={id}
                  id={id}
                  aria-labelledby={`${id}-heading`}
                  className="scroll-mt-12 border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12 md:first:pt-0 lg:scroll-mt-4"
                >
                  <h2 id={`${id}-heading`} className="text-h3">
                    {title}
                  </h2>
                  {id === 'decisions' ? (
                    <>
                    {story.figure ? <CaseFigure id={story.figure} number={figureNo} /> : null}
                    <ol className="mt-6 grid gap-6">
                      {decisions.map((d, i) => (
                        <li key={d.title} className="border border-line bg-surface p-5 md:p-6">
                          <p className={metaLabel}>Decision {i + 1}</p>
                          <h3 className="mt-2 text-h4">{d.title}</h3>
                          <dl className="mt-4 grid gap-4">
                            {[
                              ['Choice', d.choice],
                              ['Why', d.why],
                              ['Trade-off', d.tradeOff],
                            ].map(([label, value]) => (
                              <div key={label} className="grid gap-1 md:grid-cols-[6.5rem_minmax(0,1fr)] md:gap-4">
                                <dt className={metaLabel + ' md:pt-1'}>{label}</dt>
                                <dd className="text-body text-muted">{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </li>
                      ))}
                    </ol>
                    </>
                  ) : (
                    <p className="mt-5 text-body-l text-muted">{text}</p>
                  )}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 ? (
        <Section tone="muted" aria-labelledby="related-heading">
          <Container>
            <SectionHeader
              id="related-heading"
              title="Related projects"
              action={
                <Button href="/projects" variant="ghost">
                  All projects
                </Button>
              }
            />
            <ScrollReveal className="mt-10">
              <ul className="grid gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <li key={item.id} className="flex">
                    <Card
                      interactive
                      as="article"
                      className="relative flex w-full flex-col p-6 focus-within:border-accent/60 md:p-8"
                    >
                      <p className={metaLabel}>{item.story.tagline}</p>
                      <h3 className="mt-3 text-h4">
                        <Link
                          href={`/projects/${item.id}`}
                          className="after:absolute after:inset-0 after:rounded-2xl"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-body text-muted">{item.story.impact ?? item.story.summary}</p>
                      <p className="mt-auto pt-6 text-body-s font-semibold text-accent">View case study</p>
                    </Card>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </Container>
        </Section>
      ) : null}

      <Section aria-labelledby="contact-cta-heading">
        <Container size="narrow">
          <ScrollReveal>
            <SectionHeader
              id="contact-cta-heading"
              title="Want to talk about this work?"
              description="I am happy to walk through the decisions behind it, or discuss how I could help on your team."
            />
            <div className="mt-8">
              <Button href="/contact" size="lg">
                Get in touch
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  );
}
