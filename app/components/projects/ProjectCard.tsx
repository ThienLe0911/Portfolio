import Link from 'next/link';
import Card from '../ui/Card';
import Chip from '../ui/Chip';
import { ArrowRightIcon, ArrowUpRightIcon } from '../icons';

// Dữ liệu thuần cho card (đã rút gọn từ Project để payload gửi xuống client nhỏ).
export interface ProjectCardData {
  id: string;
  title: string;
  tagline: string;
  impact?: string;
  tech: string[];
  metrics: { key: string; label: string; compact: string }[];
  live?: string;
}

const MAX_TECH = 6;
const MAX_METRICS = 3;

// Cả card bấm được tới case study nhờ "stretched link" (pseudo-element phủ card)
// nên không cần lồng <a> trong <a>; link live nằm trên lớp phủ (relative z-10).
export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const tech = project.tech.slice(0, MAX_TECH);
  const extra = project.tech.length - tech.length;
  const metrics = project.metrics.slice(0, MAX_METRICS);

  return (
    <Card
      as="article"
      interactive
      className="relative flex h-full flex-col p-6 focus-within:border-accent/40 md:p-7"
    >
      <h3 className="text-h4">{project.title}</h3>
      <p className="mt-1 text-body-s text-muted">{project.tagline}</p>

      {project.impact ? <p className="mt-4 text-body text-fg">{project.impact}</p> : null}

      {tech.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {tech.map((t) => (
            <li key={t}>
              <Chip mono>{t}</Chip>
            </li>
          ))}
          {extra > 0 ? (
            <li>
              <Chip mono>{`+${extra}`}</Chip>
            </li>
          ) : null}
        </ul>
      ) : null}

      {metrics.length > 0 ? (
        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
          {metrics.map((m) => (
            <div key={m.key} className="flex min-w-0 flex-col-reverse justify-end gap-1">
              <dt className="text-caption text-muted">{m.label}</dt>
              <dd className="font-mono text-body-l font-semibold text-fg">{m.compact}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex min-h-[44px] items-center gap-2 text-body-s font-semibold text-accent after:absolute after:inset-0 after:content-['']"
        >
          Open case study
          <ArrowRightIcon size={16} />
        </Link>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            className="relative z-10 inline-flex min-h-[44px] items-center gap-1.5 text-body-s font-medium text-muted transition-colors duration-fast ease-primary hover:text-fg"
          >
            Open live
            <ArrowUpRightIcon size={16} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </Card>
  );
}
