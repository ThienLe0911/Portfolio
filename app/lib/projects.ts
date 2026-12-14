// Lớp truy cập dữ liệu dự án dùng chung cho Home, /projects, /projects/[slug].
// Gộp phase3_case_studies.json (metrics, status) với caseStudies.ts (nội dung kể chuyện).
// KHÔNG bao giờ hiển thị `status` thô hay `source` ra UI — chỉ dùng `kind`.
// v2 L2 (D4): bỏ concept (Face Verification); Events Platform cũ thành "More work" (không có trang chi tiết).

import { caseStudyContent } from './portfolio';
import { projectStories, type ProjectCategory, type ProjectStory } from './caseStudies';

export type { Decision, KeyResult } from './caseStudies';
export type { ProjectCategory, ProjectStory };

/** `case-study`: có trang /projects/[slug]. `more-work`: chỉ hiện gọn ở /projects#more-work. */
export type ProjectKind = 'case-study' | 'more-work';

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
  kind: ProjectKind;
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
      kind: (p.status === 'more-work' ? 'more-work' : 'case-study') as ProjectKind,
      metrics: buildMetrics(p.metrics as Record<string, number>),
      story,
    },
  ];
});

/** Tất cả dự án theo thứ tự trong dữ liệu (case study + more work). */
export function getAllProjects(): Project[] {
  return allProjects;
}

/** Case study có trang chi tiết, theo thứ tự FR-1 (thứ tự trong Phase 3 JSON). */
export function getCaseStudies(): Project[] {
  return allProjects.filter((p) => p.kind === 'case-study');
}

/** Giữ tên cũ cho Home (L3 sẽ làm lại Home). */
export const getFeaturedProjects = getCaseStudies;

/** Dự án phụ cho mục "More work" (vd. Events Platform cũ). */
export function getMoreWork(): Project[] {
  return allProjects.filter((p) => p.kind === 'more-work');
}

/** Chỉ trả case study (dự án "more work" không có trang chi tiết). */
export function getProject(slug: string): Project | undefined {
  return getCaseStudies().find((p) => p.id === slug);
}

/** Dự án liên quan: ưu tiên cùng phân loại, sau đó các case study còn lại. */
export function getRelatedProjects(slug: string, limit = 2): Project[] {
  const current = getProject(slug);
  const others = getCaseStudies().filter((p) => p.id !== slug);
  if (!current) return others.slice(0, limit);
  const shared = (p: Project) => p.story.categories.some((c) => current.story.categories.includes(c));
  return [...others.filter(shared), ...others.filter((p) => !shared(p))].slice(0, limit);
}

/** Chip lọc ở /projects (v2 L2 FR-4): "All" = mọi case study. */
export const projectFilters = ['All', 'Payments', 'Identity', 'Real-time & performance', 'Internal tools'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export function filterProjects(filter: ProjectFilter): Project[] {
  const all = getCaseStudies();
  if (filter === 'All') return all;
  return all.filter((p) => p.story.categories.includes(filter));
}

/** Dùng cho generateStaticParams của /projects/[slug]. */
export function getAllProjectSlugs(): string[] {
  return getCaseStudies().map((p) => p.id);
}
