import { closingCta } from '../../lib/home';
import ScrollReveal from '../ScrollReveal';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Section from '../ui/Section';

// Contact CTA cho người tuyển remote (v2 L3 FR-6). Không số điện thoại (BR-2).
export default function ContactCta() {
  return (
    <Section aria-labelledby="cta-title">
      <Container size="narrow" className="text-center">
        <ScrollReveal>
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">{closingCta.eyebrow}</p>
          <h2 id="cta-title" className="mt-3 text-h2">
            {closingCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-body-l text-muted">{closingCta.body}</p>
          <div className="mt-8 flex justify-center">
            <Button href={closingCta.cta.href} size="lg">
              {closingCta.cta.label}
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
