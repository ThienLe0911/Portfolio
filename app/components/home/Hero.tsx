import Image from 'next/image';
import { portfolioContent } from '../../lib/portfolio';
import { profile } from '../../lib/cv';
import avatar from '../../../Docs/assets/profile/avatar.png';
import { DownloadIcon } from '../icons';
import Button from '../ui/Button';
import Container from '../ui/Container';

// Hero: định vị + 1 CTA chính. Reveal một lần khi vào trang (CSS, không cần JS).
export default function Hero() {
  const { hero } = portfolioContent;

  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-12 md:pb-20 md:pt-20 lg:pb-28 lg:pt-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="animate-reveal">
            {profile.availability.open ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-caption text-muted">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
                {profile.availability.label}
              </p>
            ) : null}
            <p className="mt-6 font-mono text-caption uppercase tracking-[0.14em] text-accent">{hero.role_label}</p>
            <h1 id="hero-title" className="mt-4 text-display">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-[56ch] text-body-l text-muted">{hero.subheadline}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={hero.ctas.primary.href} size="lg">
                {hero.ctas.primary.label}
              </Button>
              <Button href={profile.resume} download variant="secondary" size="lg">
                <DownloadIcon size={18} />
                {hero.ctas.secondary.label}
              </Button>
            </div>
            <p className="mt-4 text-caption text-muted">{hero.microcopy}</p>
          </div>

          <div className="mx-auto w-full max-w-[320px] animate-reveal lg:max-w-none" style={{ animationDelay: '80ms' }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              <Image
                src={avatar}
                alt={hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 320px"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-body-s">
              <span className="font-medium text-fg">{profile.name}</span>
              <span className="text-muted"> · {hero.role_label}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
