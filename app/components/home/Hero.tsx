import { hero } from '../../lib/home';
import { DownloadIcon } from '../icons';
import Button from '../ui/Button';
import Container from '../ui/Container';
import TitleBlock from './TitleBlock';

// Hero v2 (L3 FR-2): định vị + một CTA chính bên trái, "title block" kiểu bản vẽ bên phải.
// D7: chưa có ảnh chân dung thật nên không có ảnh; avatar cartoon đã gỡ.
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-10 md:pb-20 md:pt-16 lg:pb-24 lg:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-14">
          <div className="animate-reveal">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{hero.label}</p>
            <h1 id="hero-title" className="mt-4 max-w-[20ch] text-display">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-[58ch] text-body-l text-muted">{hero.subheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} download variant="secondary" size="lg">
                <DownloadIcon size={18} />
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
          <div className="animate-reveal" style={{ animationDelay: '80ms' }}>
            <TitleBlock />
          </div>
        </div>
      </Container>
    </section>
  );
}
