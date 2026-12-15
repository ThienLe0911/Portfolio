import { certifications, education } from '../../lib/cv';

const metaLabel = 'font-mono text-caption uppercase tracking-[0.14em] text-muted';

// Education & certifications (v2 L4 FR-5).
export default function EducationList() {
  return (
    <ul className="mt-8 grid gap-0 border-t border-line">
      {education.map((e) => (
        <li key={e.degree} className="border-b border-line py-5">
          <p className={metaLabel}>Education</p>
          <h3 className="mt-2 text-h4">{e.degree}</h3>
          <p className="mt-1 text-body-s text-muted">{e.detail}</p>
        </li>
      ))}
      {certifications.map((c) => (
        <li key={c} className="border-b border-line py-5">
          <p className={metaLabel}>Certification</p>
          <h3 className="mt-2 text-h4">{c}</h3>
        </li>
      ))}
    </ul>
  );
}
