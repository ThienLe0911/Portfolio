import { skillGroups } from '../../lib/cv';
import Chip from '../ui/Chip';

// Skills (v2 L4 FR-4): 7 nhóm đúng như CV mới; tĩnh, dễ quét.
export default function SkillGroups() {
  return (
    <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.label} data-skill-group>
          <h3 className="font-mono text-caption font-medium uppercase tracking-[0.14em] text-accent">{group.label}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <Chip>{item}</Chip>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
