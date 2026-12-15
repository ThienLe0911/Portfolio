// Dữ liệu trang Experience (/timeline), v2 L4: đọc từ cv.ts (CV mới), gắn tên case study và nhãn FIG.
// Không còn đọc khối `timeline` của phase2_content.json.

import { experience, type ExperienceEntry } from './cv';
import { getCaseStudies } from './projects';

export interface ExperienceAreaView {
  id: string;
  title: string;
  body: string;
  caseStudy: { slug: string; title: string; fig: string } | null;
}

export interface ExperienceView extends Omit<ExperienceEntry, 'areas'> {
  areas: ExperienceAreaView[];
  isCurrent: boolean;
}

/** Mới → cũ (đúng thứ tự trong cv.ts). */
export function getExperience(): ExperienceView[] {
  const studies = getCaseStudies();
  return experience.map((e) => ({
    ...e,
    isCurrent: e.period.endsWith('Present'),
    areas: e.areas.map((a) => {
      const idx = a.caseStudy ? studies.findIndex((p) => p.id === a.caseStudy) : -1;
      return {
        id: a.id,
        title: a.title,
        body: a.body,
        caseStudy: idx >= 0 ? { slug: studies[idx].id, title: studies[idx].title, fig: String(idx + 1).padStart(2, '0') } : null,
      };
    }),
  }));
}
