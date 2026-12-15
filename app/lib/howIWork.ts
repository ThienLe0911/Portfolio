// How I work (v2 L4 FR-3): nguồn chung cho mục đầy đủ ở /timeline#how-i-work và bản tóm tắt ở Home (L3 FR-5).
// Copy đã duyệt: Docs/features/portfolio-v2/experience-and-how-i-work/content-draft.md (§3) và
// Docs/features/portfolio-v2/first-impression/spec.md (copy Home, trường `short`).

export interface HowIWorkItem {
  id: string;
  title: string;
  /** Câu "what I do" ở trang đầy đủ. */
  body: string;
  /** Câu ngắn trên Home; ý nào không có thì không hiện trên Home. */
  short?: string;
  evidence: { text: string; href: string; linkLabel: string };
}

export const howIWorkItems: HowIWorkItem[] = [
  {
    id: 'spec-before-code',
    title: 'Spec before code',
    body: 'I start from a written spec, an ADR for each real decision and an impact analysis of what the change touches. Independent review and QA come before anything ships.',
    short: 'Written spec, ADR and impact analysis before implementation; independent review and QA before shipping.',
    evidence: {
      text: 'Every case study lists its decisions with the choice, the reason and the trade-off.',
      href: '/projects/myu',
      linkLabel: 'FIG. 01 · myU — Payments & checkout',
    },
  },
  {
    id: 'ai-agents',
    title: 'AI agents, with review',
    body: 'I work with AI coding agents (Claude Code) inside that spec-driven loop. The agent speeds up implementation; the spec, the review and the tests decide what ships.',
    short: 'Spec-driven workflow with AI coding agents (Claude Code); every change is reviewed and tested before it ships.',
    evidence: {
      text: 'Engineering practice at HungHau Holdings.',
      href: '#experience',
      linkLabel: 'Experience',
    },
  },
  {
    id: 'safe-rollouts',
    title: 'Safe rollouts',
    body: 'Risky changes ship behind a feature flag, after automated tests that exercise the failure cases, through GitLab CI/CD.',
    evidence: {
      text: 'The payment redesign rolled out after 260+ sandbox and concurrency tests.',
      href: '/projects/myu',
      linkLabel: 'FIG. 01 · myU — Payments & checkout',
    },
  },
  {
    id: 'measured',
    title: 'Measured, not guessed',
    body: 'Load tests and p50/p95/p99 profiling before a decision; Grafana dashboards after it ships.',
    short: 'Load tests, p95/p99 profiling and Grafana dashboards before and after a change.',
    evidence: {
      text: 'A connection pool raised from 5 to 20 cut check-in p95 from 1.3 s to 0.23 s.',
      href: '/projects/event-platform',
      linkLabel: 'FIG. 02 · Campus event platform',
    },
  },
  {
    id: 'async',
    title: 'Async by default',
    body: 'Decisions and trade-offs are written down, so a teammate in another timezone can pick them up without a meeting.',
    short: 'Decisions and trade-offs written down so a team in another timezone can pick them up.',
    evidence: {
      text: 'The Decisions section of each case study is written for exactly that reader.',
      href: '/projects/event-platform',
      linkLabel: 'FIG. 02 · Campus event platform',
    },
  },
];
