import Link from 'next/link';
import { profile } from '../lib/cv';
import { GithubIcon, LinkedInIcon, MailIcon } from './icons';
import { navLinks, remoteTag } from './navigation';
import Container from './ui/Container';

const contacts = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: <MailIcon size={18} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon size={18} /> },
  { label: 'GitHub', href: profile.github, icon: <GithubIcon size={18} /> },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/80">
      <Container className="py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="font-heading text-body font-semibold text-fg">{profile.name}</p>
            <p className="mt-1 text-body-s text-muted">
              {profile.title} · {profile.yearsLabel}
            </p>
            <p className="mt-3 inline-block border border-dashed border-line px-2.5 py-1 font-mono text-caption uppercase tracking-[0.08em] text-muted">
              {remoteTag}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center text-body-s text-muted transition-colors duration-fast ease-primary hover:text-fg"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="inline-flex min-h-[44px] items-center gap-2 text-body-s text-muted transition-colors duration-fast ease-primary hover:text-fg"
                >
                  {c.icon}
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 border-t border-line/40 pt-6 font-mono text-caption text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
