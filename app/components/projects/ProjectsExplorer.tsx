'use client';

import { useState } from 'react';
import ScrollReveal from '../ScrollReveal';
import { cx } from '../ui/cx';
import ProjectCard, { type ProjectCardData } from './ProjectCard';

// Logic lọc (filterProjects) chạy ở server trong page.tsx; client chỉ nhận kết quả
// (danh sách id theo từng filter) để không kéo toàn bộ dữ liệu case study vào bundle client.
export default function ProjectsExplorer({
  filters,
  projects,
  groups,
  defaultFilter,
}: {
  filters: readonly string[];
  projects: ProjectCardData[];
  /** Danh sách id (đã lọc, đã sắp xếp) cho từng filter. */
  groups: Record<string, string[]>;
  defaultFilter: string;
}) {
  const [active, setActive] = useState(defaultFilter);
  const byId = new Map(projects.map((p) => [p.id, p]));
  const visible = (groups[active] ?? [])
    .map((id) => byId.get(id))
    .filter((p): p is ProjectCardData => Boolean(p));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const selected = f === active;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(f)}
              className={cx(
                'inline-flex min-h-[44px] items-center rounded-none border px-5 text-body-s font-semibold transition-[background-color,border-color,color] duration-fast ease-primary',
                selected
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line bg-surface text-fg hover:border-accent/50 hover:bg-surface-2',
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      <p role="status" aria-live="polite" className="mt-5 font-mono text-caption text-muted">
        {visible.length === 1 ? '1 case study' : `${visible.length} case studies`} · {active}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {visible.map((project, i) => (
            <li key={project.id}>
              <ScrollReveal delay={(i % 2) * 80} className="h-full">
                <ProjectCard project={project} />
              </ScrollReveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-body text-muted">No case studies in this category yet.</p>
      )}
    </div>
  );
}
