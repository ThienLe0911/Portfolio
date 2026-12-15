// Nội dung trang Contact v2 (lát L5 `hire-me`). Copy đã duyệt cùng spec:
// Docs/features/portfolio-v2/hire-me/spec.md › FR-2, FR-4, FR-6 và L5-D1…D6.
// L5-BR-1: thông tin remote đọc từ `profile.remote` (cùng nguồn với title block Home).

import { profile, resumeMeta } from './cv';

export const contactIntro = {
  eyebrow: 'Contact',
  title: "Hiring for a remote team? Let's talk.",
  lede: "I'm a full-stack developer in Ho Chi Minh City (GMT+7), open to remote full-time roles. Email is the fastest way to reach me; I reply in writing with what I need to move forward.",
} as const;

export interface WorkingRow {
  label: string;
  value: string;
  /** Link nội bộ đặt sau giá trị (FR-2: Working style → How I work). */
  link?: { label: string; href: string };
}

/** Bảng "Working with me" (FR-2), đúng thứ tự spec. Không giờ chồng lấp, không khu vực (D2). */
export const workingWithMe: WorkingRow[] = [
  { label: 'Based in', value: profile.remote.location },
  { label: 'Timezone', value: `${profile.remote.timezone} (UTC+7)` },
  { label: 'Open to', value: profile.remote.openTo },
  {
    label: 'Working style',
    value: 'Async-first, written specs and updates.',
    link: { label: 'How I work', href: '/timeline#how-i-work' },
  },
  { label: 'Resume', value: `Updated ${resumeMeta.updated} · PDF` },
];

/** "What to include" (FR-4). */
export const whatToInclude = [
  'The role and the team: stack, size, and who I would work with.',
  'Your timezone and how the team communicates (async, meetings, overlap you expect).',
  'The next step you have in mind: a call, a take-home, or a written exchange.',
] as const;

export const resumeCaption = `PDF · ${resumeMeta.pages} pages · Updated ${resumeMeta.updated}`;

export const contactMetadata = {
  title: 'Contact',
  description:
    'Contact Le Hoang Thien, a full-stack developer in Ho Chi Minh City (GMT+7) open to remote full-time roles. Email, LinkedIn, GitHub and resume.',
} as const;
