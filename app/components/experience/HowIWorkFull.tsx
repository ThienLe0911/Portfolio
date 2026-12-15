import Link from 'next/link';
import { howIWorkItems } from '../../lib/howIWork';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';

// How I work bản đầy đủ (v2 L4 FR-3): mỗi cách làm có một dòng Evidence dẫn tới bằng chứng trên site (L4-BR-2).
export default function HowIWorkFull() {
  return (
    <ol className="mt-8 grid gap-0 border-t border-line">
      {howIWorkItems.map((item, i) => (
        <li key={item.id} className="border-b border-line py-6">
          <ScrollReveal delay={(i % 2) * 50}>
            <p className="font-mono text-caption text-accent" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-2 text-h4">{item.title}</h3>
            <p className="mt-2 text-body text-muted">{item.body}</p>
            <p className="mt-3 text-body-s text-fg">
              <span className="font-mono text-caption uppercase tracking-[0.14em] text-muted">Evidence</span>
              <span className="mx-2 text-muted" aria-hidden="true">
                ·
              </span>
              {item.evidence.text}{' '}
              <Link
                href={item.evidence.href}
                className="inline-flex min-h-[44px] items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
              >
                {item.evidence.linkLabel}
                <ArrowRightIcon size={14} />
              </Link>
            </p>
          </ScrollReveal>
        </li>
      ))}
    </ol>
  );
}
