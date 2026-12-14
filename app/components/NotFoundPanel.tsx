import DrawIn from './DrawIn';
import Button from './ui/Button';
import Container from './ui/Container';
import Section from './ui/Section';

// Khung 404 kiểu bản vẽ, dùng chung cho 404 toàn site và 404 của case study (spec L1 FR-7).
export default function NotFoundPanel({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <main>
      <Section>
        <Container size="narrow">
          <DrawIn className="bg-surface/70 p-8 md:p-12">
            <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">FIG. 404 — Not found</p>
            <h1 className="mt-4 text-h1">{title}</h1>
            <p className="mt-4 max-w-[52ch] text-body-l text-muted">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={primary.href}>{primary.label}</Button>
              <Button href={secondary.href} variant="secondary">
                {secondary.label}
              </Button>
            </div>
          </DrawIn>
        </Container>
      </Section>
    </main>
  );
}
