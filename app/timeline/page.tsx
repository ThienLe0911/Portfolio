import type { Metadata } from 'next';
import EducationList from '../components/experience/EducationList';
import ExperienceList from '../components/experience/ExperienceList';
import HowIWorkFull from '../components/experience/HowIWorkFull';
import SkillGroups from '../components/experience/SkillGroups';
import SectionNav from '../components/project/SectionNav';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';

// v2 L4 (FR-1): Experience → How I work → Skills → Education, có mục lục 4 anchor (tái dùng SectionNav của case study).
// L4-D1: giữ URL /timeline; nav ghi "Experience".
export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Full-stack developer at HungHau Holdings (payments, identity, event systems, internal HRM) and front-end developer at DXC Technology. Skills, education and how I work remotely.',
};

const sections = [
  { id: 'experience', label: 'Experience', title: 'Experience', body: <ExperienceList /> },
  {
    id: 'how-i-work',
    label: 'How I work',
    title: 'How I work',
    intro: 'How I work on a remote team, and where to see it in my work.',
    body: <HowIWorkFull />,
  },
  { id: 'skills', label: 'Skills', title: 'Skills', body: <SkillGroups /> },
  { id: 'education', label: 'Education', title: 'Education & certifications', body: <EducationList /> },
];

export default function ExperiencePage() {
  return (
    <main>
      <header className="pb-10 pt-10 md:pb-14 md:pt-14">
        <Container>
          <div className="max-w-3xl animate-reveal">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">Experience</p>
            <h1 className="mt-3 text-h1">From front-end foundations to owning payment, identity and event systems</h1>
            <p className="mt-5 max-w-[62ch] text-body-l text-muted">
              Four-plus years across enterprise front ends and full-stack product work: payment, identity and event
              systems for a multi-product commerce platform, and an internal HRM platform.
            </p>
          </div>
        </Container>
      </header>

      <Container className="pb-10 md:pb-16 lg:pb-20">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[13rem_minmax(0,72ch)] lg:gap-16">
          <SectionNav items={sections.map(({ id, label }) => ({ id, label }))} />
          <div>
            {sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-heading`}
                className="scroll-mt-12 border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12 md:first:pt-0 lg:scroll-mt-4"
              >
                <h2 id={`${s.id}-heading`} className="text-h2">
                  {s.title}
                </h2>
                {s.intro ? <p className="mt-3 text-body-l text-muted">{s.intro}</p> : null}
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </Container>

      <Section tone="muted" aria-labelledby="experience-cta-title">
        <Container size="narrow" className="text-center">
          <h2 id="experience-cta-title" className="text-h2">
            Want to see how I&apos;d fit your team?
          </h2>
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
