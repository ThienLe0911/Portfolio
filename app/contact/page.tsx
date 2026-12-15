import type { Metadata } from 'next';
import Link from 'next/link';
import DrawIn from '../components/DrawIn';
import ScrollReveal from '../components/ScrollReveal';
import { ArrowUpRightIcon, DownloadIcon, GithubIcon, LinkedInIcon, MailIcon } from '../components/icons';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import { contactIntro, contactMetadata, resumeCaption, whatToInclude, workingWithMe } from '../lib/contact';
import { profile } from '../lib/cv';

// v2 L5 `hire-me` (FR-1): đầu trang → Working with me → Get in touch → What to include.
// D7 / L5-D3: không ảnh (avatar cartoon đã gỡ; ảnh thật làm riêng khi có). BR-2: không số điện thoại.
export const metadata: Metadata = {
  title: contactMetadata.title,
  description: contactMetadata.description,
};

// Rút gọn URL để hiển thị: bỏ scheme, "www." và dấu "/" cuối.
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon />, external: false },
  { label: 'LinkedIn', value: displayUrl(profile.linkedin), href: profile.linkedin, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', value: displayUrl(profile.github), href: profile.github, icon: <GithubIcon />, external: true },
];

const blockTitle = 'text-h3';

export default function ContactPage() {
  return (
    <main>
      <Section aria-labelledby="contact-title" className="!pt-10 md:!pt-14">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex min-w-0 flex-col gap-10">
              <header className="animate-reveal">
                <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{contactIntro.eyebrow}</p>
                <h1 id="contact-title" className="mt-3 text-h1">
                  {contactIntro.title}
                </h1>
                <p className="mt-5 max-w-[56ch] text-body-l text-muted">{contactIntro.lede}</p>
                <p className="mt-6 text-body-s">
                  <span className="font-medium text-fg">{profile.name}</span>
                  <span className="text-muted">
                    {' '}
                    · {profile.title} · {profile.yearsLabel}
                  </span>
                </p>
              </header>

              <section data-contact-block aria-labelledby="working-title">
                <h2 id="working-title" className={blockTitle}>
                  Working with me
                </h2>
                <DrawIn className="mt-4 bg-surface">
                  <dl>
                    {workingWithMe.map((row, i) => (
                      <div
                        key={row.label}
                        className={
                          'grid gap-1 px-4 py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4 ' +
                          (i < workingWithMe.length - 1 ? 'border-b border-line' : '')
                        }
                      >
                        <dt className="font-mono text-caption uppercase tracking-[0.14em] text-muted sm:pt-0.5">{row.label}</dt>
                        <dd className="text-body-s font-medium text-fg">
                          {row.value}
                          {row.link ? (
                            <>
                              {' '}
                              {/* Dòng riêng, cao 44 px: đủ vùng chạm (AC-4 tap targets). */}
                              <Link
                                href={row.link.href}
                                className="-mb-2 flex min-h-[44px] w-fit items-center whitespace-nowrap text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-fast ease-primary hover:decoration-accent"
                              >
                                {row.link.label} →
                              </Link>
                            </>
                          ) : null}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </DrawIn>
              </section>
            </div>

            <ScrollReveal delay={80} className="flex min-w-0 flex-col gap-10">
              <section data-contact-block aria-labelledby="channels-title">
                <h2 id="channels-title" className={blockTitle}>
                  Get in touch
                </h2>
                <ul className="mt-4 space-y-3" aria-label="Contact channels">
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
                          <span className="block break-words text-body text-fg">{c.value}</span>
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
                <p className="mt-3 font-mono text-caption text-muted">{resumeCaption}</p>

                {profile.availability.open ? (
                  <p className="mt-6 inline-flex items-center gap-2.5 border border-line bg-surface px-4 py-2 text-body-s">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-success" />
                    <span>{profile.availability.label}</span>
                  </p>
                ) : null}
              </section>

              <section data-contact-block aria-labelledby="include-title">
                <h2 id="include-title" className={blockTitle}>
                  What to include
                </h2>
                <ol className="mt-4 list-decimal pl-6 marker:font-mono marker:text-caption marker:text-muted">
                  {whatToInclude.map((item) => (
                    <li key={item} className="border-b border-line py-3 pl-2 first:border-t text-body-s text-fg">
                      {item}
                    </li>
                  ))}
                </ol>
              </section>
            </ScrollReveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
