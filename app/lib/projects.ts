// Lớp truy cập dữ liệu dự án dùng chung cho Home, /projects, /projects/[slug].
// Gộp phase3_case_studies.json (metrics, status) với caseStudies.ts (nội dung kể chuyện).
// KHÔNG bao giờ hiển thị `status` thô hay `source` ra UI — chỉ dùng `isConcept`.

import { caseStudyContent } from './portfolio';
import { projectStories, type ProjectCategory, type ProjectStory } from './caseStudies';

export type { ProjectCategory, ProjectStory };

export interface ProjectMetric {
  key: string;
  label: string;
  /** Giá trị đầy đủ, vd. "317,084". */
  display: string;
  /** Dạng rút gọn kiểu File 2, vd. "317K+" (số < 1000 giữ nguyên). */
  compact: string;
  value: number;
}

export interface Project {
  id: string;
  title: string;
  /** Placeholder chưa đủ điều kiện làm case study hoàn chỉnh (BR-7). */
  isConcept: boolean;
  metrics: ProjectMetric[];
  story: ProjectStory;
}

const metricLabels: Record<string, string> = {
  totalOrders: 'Total orders',
  activeUsers: 'Active users',
  peakOrdersPerDay: 'Peak orders / day',
  totalTransactions: 'Transactions processed',
  totalUsers: 'Total users',
  registeredDevices: 'Registered devices',
  otpSent: 'OTPs sent',
  passwordResetEvents: 'Password resets',
  eventsOrganized: 'Events organized',
  surveyResponses: 'Survey responses',
  peakResponsesPerDay: 'Peak responses / day',
  peakResponsesPerHour: 'Peak responses / hour',
  peakResponsesPerMinute: 'Peak responses / minute',
};

const numberFormat = new Intl.NumberFormat('en-US');

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

/** 317084 -> "317K+", 1200000 -> "1.2M+", 48 -> "48". */
export function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${Math.floor(value / 100_000) / 10}M+`;
  if (value >= 1_000) return `${Math.floor(value / 1_000)}K+`;
  return String(value);
}

function humanizeKey(key: string): string {
  const spaced = key.replace(/([A-Z])/g, ' $1').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
}

function buildMetrics(raw: Record<string, number>): ProjectMetric[] {
  return Object.entries(raw).map(([key, value]) => ({
    key,
    label: metricLabels[key] ?? humanizeKey(key),
    display: formatNumber(value),
    compact: formatCompact(value),
    value,
  }));
}

const allProjects: Project[] = caseStudyContent.projects.flatMap((p) => {
  const story = projectStories[p.id];
  if (!story) return [];
  return [
    {
      id: p.id,
      title: p.title,
      isConcept: p.status === 'optional-placeholder',
      metrics: buildMetrics(p.metrics as Record<string, number>),
      story,
    },
  ];
});

/** Tất cả dự án theo thứ tự trong dữ liệu (kể cả concept). */
export function getAllProjects(): Project[] {
  return allProjects;
}

/** Case study đầy đủ (không gồm concept): myU, MyU ID, Events, Hung Hau House. */
export function getFeaturedProjects(): Project[] {
  return allProjects.filter((p) => !p.isConcept);
}

/** Dự án concept/placeholder (vd. Face Verification) — hiển thị tách biệt. */
export function getConceptProjects(): Project[] {
  return allProjects.filter((p) => p.isConcept);
}

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.id === slug);
}

/** Dự án liên quan: ưu tiên cùng phân loại, sau đó các case study còn lại. */
export function getRelatedProjects(slug: string, limit = 2): Project[] {
  const current = getProject(slug);
  const others = getFeaturedProjects().filter((p) => p.id !== slug);
  if (!current) return others.slice(0, limit);
  const shared = (p: Project) => p.story.categories.some((c) => current.story.categories.includes(c));
  return [...others.filter(shared), ...others.filter((p) => !shared(p))].slice(0, limit);
}

/** Chip lọc ở /projects: "Featured" = tất cả case study đầy đủ. */
export const projectFilters = ['Featured', 'Identity', 'Platform', 'Internal Tools'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export function filterProjects(filter: ProjectFilter): Project[] {
  const featured = getFeaturedProjects();
  if (filter === 'Featured') return featured;
  return featured.filter((p) => p.story.categories.includes(filter));
}

/** Dùng cho generateStaticParams của /projects/[slug]. */
export function getAllProjectSlugs(): string[] {
  return allProjects.map((p) => p.id);
}
