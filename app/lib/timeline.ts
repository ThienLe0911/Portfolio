// Gộp timeline (copy, phase2_content.json) với dữ kiện công ty/vai trò từ cv.ts
// và tên case study từ projects.ts — trang chỉ việc render.

import { experience } from './cv';
import { portfolioContent } from './portfolio';
import { getProject } from './projects';

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  description: string;
  org: { company: string; role: string } | null;
  highlights: string[];
  caseStudies: { slug: string; title: string }[];
  /** Mốc đang diễn ra ("Now" hoặc kết thúc bằng "Present"). */
  isCurrent: boolean;
}

/** Mới → cũ (đúng thứ tự trong dữ liệu). */
export function getTimeline(): TimelineItem[] {
  return portfolioContent.timeline.map((item) => {
    const exp = experience.find((e) => e.id === item.experience);
    return {
      id: item.id,
      period: item.period,
      title: item.title,
      description: item.description,
      org: exp ? { company: exp.company, role: exp.role } : null,
      highlights: item.highlights,
      caseStudies: item.caseStudies.flatMap((slug) => {
        const project = getProject(slug);
        return project ? [{ slug, title: project.title }] : [];
      }),
      isCurrent: item.period === 'Now' || item.period.endsWith('Present'),
    };
  });
}
