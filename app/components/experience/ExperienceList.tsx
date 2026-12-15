import Link from 'next/link';
import { getExperience } from '../../lib/timeline';
import { DrawLine } from '../DrawIn';
import ScrollReveal from '../ScrollReveal';
import { ArrowRightIcon } from '../icons';
import Chip from '../ui/Chip';
import { cx } from '../ui/cx';

const metaLabel = 'font-mono text-caption uppercase tracking-[0.14em]';

// Experience (v2 L4 FR-2): 2 vị trí mới → cũ, nối bằng một vạch dọc vẽ một lần (DrawLine), mỗi vị trí chia theo mảng.
export default function ExperienceList() {
  const roles = getExperience();

  return (
    <ol className="mt-8 grid gap-12">
      {roles.map((role, ri) => (
        <li key={role.id} className="relative pl-6 md:pl-8">
          <span aria-hidden="true" className="absolute bottom-0 left-0 top-2 flex">
            <DrawLine direction="y" delay={ri * 200} />
          </span>
          <span
            aria-hidden="true"
            className={cx(
              'absolute -left-[5.5px] top-1.5 h-3 w-3 border-[1.5px]',
              role.isCurrent ? 'border-accent bg-accent' : 'border-line bg-bg',
            )}
          />
          <article aria-labelledby={`role-${role.id}`}>
            <ScrollReveal>
              <p className={cx(metaLabel, 'text-accent')}>{role.period}</p>
              <h3 id={`role-${role.id}`} className="mt-2 text-h3">
                {role.company}
              </h3>
              <p className="mt-1 text-body-s font-medium text-fg">{role.role}</p>
              <p className="mt-4 text-body text-muted">{role.scope}</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <span className={cx(metaLabel, 'text-muted')}>Stack</span>
                <ul data-stack className="flex flex-wrap gap-2" aria-label={`${role.company} stack`}>
                  {role.stack.map((s) => (
                    <li key={s}>
                      <Chip mono>{s}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <div className="mt-6 grid gap-0 border-t border-line">
              {role.areas.map((area) => (
                <div key={area.id} id={`${role.id}-${area.id}`} data-area className="border-b border-line py-5">
                  <h4 className="text-body font-semibold text-fg">{area.title}</h4>
                  <p className="mt-2 text-body-s text-muted">{area.body}</p>
                  {area.caseStudy ? (
                    <Link
                      href={`/projects/${area.caseStudy.slug}`}
                      className={cx(
                        metaLabel,
                        'mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-accent underline-offset-4 hover:underline',
                      )}
                    >
                      FIG. {area.caseStudy.fig} · {area.caseStudy.title}
                      <ArrowRightIcon size={14} />
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
