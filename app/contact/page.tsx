import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/ScrollReveal';
import { ArrowUpRightIcon, DownloadIcon, GithubIcon, LinkedInIcon, MailIcon } from '../components/icons';
import { profile } from '../lib/cv';
import avatar from '../../Docs/assets/profile/avatar.png';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Le Hoang Thien, a Full-stack Developer, by email, LinkedIn or GitHub, or download the resume.',
};

// Rút gọn URL để hiển thị: bỏ scheme, "www." và dấu "/" cuối.
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon />, external: false },
  { label: 'LinkedIn', value: displayUrl(profile.linkedin), href: profile.linkedin, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', value: displayUrl(profile.github), href: profile.github, icon: <GithubIcon />, external: true },
];

export default function ContactPage() {
  return (
    <main>
      <Section aria-labelledby="contact-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <SectionHeader
                as="h1"
                id="contact-title"
                eyebrow="Contact"
                title="Let's build something reliable"
                description="Have a product to build or a system to improve? Send a message and I will get back to you."
              />

              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-surface-2">
                  <Image
                    src={avatar}
                    alt="Portrait of Le Hoang Thien — Full-stack Developer"
                    fill
                    className="object-cover"
                    sizes="64px"
                    priority
                  />
                </div>
                <div>
                  <p className="text-h4">{profile.name}</p>
                  <p className="text-body-s text-muted">
                    {profile.title} · {profile.yearsLabel}
                  </p>
                </div>
              </div>
            </div>

            <ScrollReveal delay={80}>
              <ul className="space-y-3" aria-label="Contact channels">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                      className="group flex min-h-[56px] items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3 shadow-card transition-[box-shadow,border-color] duration-std ease-primary hover:border-accent/40 hover:shadow-card-hover"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-line/40 bg-surface-2 text-accent">
                        {c.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-caption uppercase tracking-[0.12em] text-muted">{c.label}</span>
                        <span className="block break-all text-body text-fg">{c.value}</span>
                      </span>
                      {c.external ? (
                        <ArrowUpRightIcon size={18} className="shrink-0 text-muted transition-colors duration-fast ease-primary group-hover:text-accent" />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={`mailto:${profile.email}`} size="lg">
                  <MailIcon size={18} />
                  Send an email
                </Button>
                <Button href={profile.resume} download variant="secondary" size="lg">
                  <DownloadIcon size={18} />
                  Download Resume
                </Button>
              </div>
              <p className="mt-3 text-caption text-muted">PDF · 2 pages</p>

              {profile.availability.open ? (
                <p className="mt-8 inline-flex items-center gap-2.5 rounded-none border border-line bg-surface px-4 py-2 text-body-s">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-success" />
                  <span>{profile.availability.label}</span>
                </p>
              ) : null}
            </ScrollReveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
