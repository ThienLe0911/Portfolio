import Link from 'next/link';
import { getProof, getScale } from '../../lib/home';
import { DrawLine } from '../DrawIn';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

// Proof (v2 L3 FR-3): 4 số kỹ thuật đọc từ keyResults của L2, mỗi số dẫn tới case study chứa nó.
// Mỗi ô có "gạch kích thước" vẽ một lần (DrawLine). Không đếm số chạy (count-up).
export default function Proof() {
  const proof = getProof();
  const scale = getScale();

  return (
    <Section tone="muted" aria-labelledby="proof-title">
      <Container>
        <SectionHeader id="proof-title" eyebrow="Proof" title="Measured in production" />
        <ScrollReveal>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {proof.map((p, i) => (
              <li key={`${p.slug}-${p.keyResultIndex}`} className="flex flex-col">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-[1.5px] bg-line" />
                  <DrawLine direction="x" delay={i * 120} className="min-w-0 flex-1" />
                  <span className="h-3 w-[1.5px] bg-line" />
                </div>
                <p data-proof-value className="mt-5 whitespace-nowrap font-mono text-h2 text-fg xl:text-h3">
                  {p.value}
                </p>
                <p className="mt-2 text-body-s font-semibold text-fg">{p.label}</p>
                <p className="mt-1 text-caption text-muted">{p.method}</p>
                <Link
                  href={`/projects/${p.slug}`}
                  aria-label={`FIG. ${p.fig} — ${p.caseTitle} case study`}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 self-start font-mono text-caption uppercase tracking-[0.14em] text-accent underline-offset-4 hover:underline"
                >
                  FIG. {p.fig}
                  <ArrowRightIcon size={14} />
                </Link>
              </li>
            ))}
          </ol>
          <p data-scale className="mt-10 border-t border-line pt-5 text-body-s text-muted">
            <span className="font-mono uppercase tracking-[0.14em] text-caption text-accent">In production</span>
            <span className="mx-2" aria-hidden="true">·</span>
            {scale.map((s, i) => (
              <span key={s.label}>
                {i > 0 ? <span aria-hidden="true"> · </span> : null}
                <span className="font-mono font-semibold text-fg">{s.value}</span> {s.label}
              </span>
            ))}
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
