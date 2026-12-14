// Nội dung Home v2 (lát L3 `first-impression`). Copy đã duyệt cùng spec:
// Docs/features/portfolio-v2/first-impression/spec.md › "Copy nháp" và L3-D1…D5.
// L3-BR-1: Home KHÔNG giữ con số kỹ thuật riêng — proof và dòng quy mô đọc `value`
// từ keyResults đã duyệt ở L2 (bảng nguồn: first-impression/validation.md).

import { projectStories } from './caseStudies';
import { getCaseStudies } from './projects';
import { profile } from './cv';

/** Tháng cập nhật nội dung, hiện ở ô REV. của title block. */
export const CONTENT_REVISION = 'Dec 2026';

export const hero = {
  label: 'Full-stack Developer · 4+ yrs', // CV 2026-12: "4+ years"
  headline: 'I build payment, identity and event systems that stay correct under load.', // L3-D2
  subheadline:
    'Full-stack developer, Node.js and React/Next.js, with production Flutter and Angular. I own systems end to end, from the spec to the dashboard that proves they work.',
  primaryCta: { label: 'View case studies', href: '/projects' }, // L3-D5
  secondaryCta: { label: 'Download Resume', href: profile.resume },
} as const;

export interface TitleBlockRow {
  label: string;
  value: string;
}

/** Bảng "title block" của Hero (FR-2), theo đúng thứ tự spec. */
export const titleBlock: TitleBlockRow[] = [
  { label: 'Name', value: profile.name },
  { label: 'Role', value: 'Full-stack Developer' },
  { label: 'Based in', value: profile.remote.location },
  { label: 'Timezone', value: profile.remote.timezone },
  { label: 'Open to', value: profile.remote.openTo },
  { label: 'Owns', value: 'Payments · Identity · Event systems' }, // CV 2026-12 Summary
  { label: 'Rev.', value: CONTENT_REVISION },
];

interface ProofRef {
  slug: string;
  /** Vị trí trong `keyResults` của case study (L2). */
  keyResultIndex: number;
  label: string;
  method: string;
}

// L3-D1. Nhãn và cách đo chép đúng chữ CV 2026-12 (Phụ lục A).
const proofRefs: ProofRef[] = [
  { slug: 'event-platform', keyResultIndex: 0, label: 'across 20,100 writes', method: 'Load test with 3,000 users' },
  { slug: 'event-platform', keyResultIndex: 1, label: 'check-in p95', method: 'At 3,000 requests per minute' },
  { slug: 'myu', keyResultIndex: 1, label: 'sandbox and concurrency tests', method: 'Before the payment rollout' },
  { slug: 'myu', keyResultIndex: 0, label: 'settlement paths, now one idempotent handler', method: 'Row lock and conditional status update' },
];

export interface ProofItem extends ProofRef {
  value: string;
  /** "01".."04": vị trí case study, cùng cách tính FIG. ở trang chi tiết. */
  fig: string;
  caseTitle: string;
}

function figOf(slug: string) {
  return String(getCaseStudies().findIndex((p) => p.id === slug) + 1).padStart(2, '0');
}

function keyResult(slug: string, index: number) {
  const kr = projectStories[slug]?.keyResults?.[index];
  if (!kr) throw new Error(`home.ts: missing keyResults[${index}] for "${slug}"`);
  return kr;
}

export function getProof(): ProofItem[] {
  const studies = getCaseStudies();
  return proofRefs.map((r) => ({
    ...r,
    value: keyResult(r.slug, r.keyResultIndex).value,
    fig: figOf(r.slug),
    caseTitle: studies.find((p) => p.id === r.slug)?.title ?? r.slug,
  }));
}

/** Dòng quy mô dưới proof: 223K+ users (MyU ID), 317K+ transactions (myU). */
export function getScale() {
  return [
    { value: keyResult('myu-id', 0).value, label: 'users' },
    { value: keyResult('myu', 3).value, label: 'transactions' },
  ];
}

export const howIWork = {
  eyebrow: 'Process',
  title: 'How I work remotely',
  items: [
    {
      title: 'Spec before code',
      body: 'Written spec, ADR and impact analysis before implementation; independent review and QA before shipping.',
    },
    {
      title: 'AI agents, with review',
      body: 'Spec-driven workflow with AI coding agents (Claude Code); every change is reviewed and tested before it ships.',
    },
    {
      // L3-D4: user xác nhận đúng cách làm việc thật.
      title: 'Async by default',
      body: 'Decisions and trade-offs written down so a team in another timezone can pick them up.',
    },
    {
      title: 'Measured, not guessed',
      body: 'Load tests, p95/p99 profiling and Grafana dashboards before and after a change.',
    },
  ],
} as const;

export const closingCta = {
  eyebrow: 'Contact',
  title: 'Hiring for a remote team?',
  body: "I'm based in Ho Chi Minh City (GMT+7) and open to remote full-time roles. Email is the fastest way to reach me.",
  cta: { label: 'Get in touch', href: '/contact' },
} as const;

export const homeMetadata = {
  title: 'Le Hoang Thien — Full-stack Developer (Remote, GMT+7)',
  description:
    'Full-stack developer owning payment, identity and event systems. Node.js, React/Next.js. Open to remote full-time.',
} as const;
