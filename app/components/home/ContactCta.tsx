import ScrollReveal from '../ScrollReveal';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Section from '../ui/Section';

export default function ContactCta() {
  return (
    <Section aria-labelledby="cta-title">
      <Container size="narrow" className="text-center">
        <ScrollReveal>
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">Contact</p>
          <h2 id="cta-title" className="mt-3 text-h2">
            Let&apos;s build something reliable
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-body-l text-muted">
            Have a product, a team or a hard problem in mind? I would like to hear about it.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" size="lg">
              Get in touch
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
