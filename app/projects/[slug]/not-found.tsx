import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import Section from '../../components/ui/Section';

export default function ProjectNotFound() {
  return (
    <main>
      <Section>
        <Container size="narrow">
          <p className="font-mono text-caption uppercase tracking-[0.14em] text-accent">404</p>
          <h1 className="mt-3 text-h1">Project not found</h1>
          <p className="mt-4 text-body-l text-muted">
            This case study does not exist or may have moved. The full list of projects is a good place to start again.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/projects">Back to projects</Button>
            <Button href="/" variant="secondary">
              Go home
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
