import DrawIn, { DrawLine } from '../../DrawIn';
import ScrollReveal from '../../ScrollReveal';
import { cx } from '../../ui/cx';
import type { FigureId } from '../../../lib/caseStudies';

// Sơ đồ kiểu bản vẽ cho case study (v2 L2 FR-3).
// Dựng bằng HTML/CSS (không SVG tọa độ cố định) để xếp dọc gọn ở 360px mà không cần cuộn ngang.
// Cả khối là một ảnh với người dùng trình đọc màn hình: role="img" + aria-label mô tả đủ nội dung;
// các hộp bên trong aria-hidden. Draw-in dùng utility của L1: chạy một lần, tắt khi reduced-motion,
// tắt JS vẫn hiện đủ.

type Node = {
  /** Các hộp cùng hàng (vd. ba đường settlement). */
  items: string[];
  /** Chú thích nhỏ dưới hàng hộp. */
  note?: string;
  /** Nhãn trên đường nối đi vào hàng này. */
  edge?: string;
  accent?: boolean;
};

type Lane = { heading?: string; nodes: Node[] };

interface FigureSpec {
  title: string;
  label: string;
  lanes: Lane[];
}

const FIGURES: Record<FigureId, FigureSpec> = {
  settlement: {
    title: 'Settlement, before and after',
    label:
      'Before: three code paths settle the same order and its state can diverge. After: gateway callbacks and a reconciliation job feed one idempotent settlement handler that locks the order row and updates its status only from pending to paid.',
    lanes: [
      {
        heading: 'Before',
        nodes: [
          { items: ['Path A', 'Path B', 'Path C'], note: 'three code paths settle orders' },
          { items: ['Orders'], note: 'state can diverge', edge: 'concurrent writes' },
        ],
      },
      {
        heading: 'After',
        nodes: [
          { items: ['Gateway callbacks', 'Reconciliation job'] },
          { items: ['Settlement handler'], note: 'row lock · pending → paid only', accent: true },
          { items: ['Orders'], note: 'settled exactly once', edge: 'conditional update' },
        ],
      },
    ],
  },
  'leaderboard-cache': {
    title: 'Single-flight leaderboard cache',
    label:
      'Many leaderboard screens poll the API. A 30-second single-flight cache answers them, and only one request at a time refreshes from the database: about 6,500 polls in 65 seconds produced 8 database queries.',
    lanes: [
      {
        nodes: [
          { items: ['Screen', 'Screen', 'Screen'], note: '~6,500 polls in 65 s' },
          { items: ['Single-flight cache · 30 s'], note: 'concurrent misses share one refresh', accent: true, edge: 'poll' },
          { items: ['Database'], note: '8 queries · p95 3 ms', edge: 'one refresh at a time' },
        ],
      },
    ],
  },
  'otp-fallback': {
    title: 'Sign-in on a new device',
    label:
      'Sign-in flow: if the device is new, an OTP is sent through Zalo ZNS; if delivery fails it falls back to SMS; after the OTP is verified, tokens are issued and the device is registered.',
    lanes: [
      {
        nodes: [
          { items: ['Sign-in'], note: 'password accepted' },
          { items: ['Known device?'], edge: 'check device' },
          { items: ['OTP via Zalo ZNS'], edge: 'no · new device', accent: true },
          { items: ['SMS fallback'], edge: 'delivery fails' },
          { items: ['Verify OTP'], edge: 'code received' },
          { items: ['Issue tokens', 'Register device'] },
        ],
      },
    ],
  },
  'hrm-pipeline': {
    title: 'API request pipeline',
    label:
      'Every API request passes through tracing, Azure AD authentication and audit logging before reaching the controller, service and SQL Server; the audit log records each call.',
    lanes: [
      {
        nodes: [
          { items: ['API request'] },
          { items: ['Relation id'], note: 'request tracing' },
          { items: ['Azure AD auth'], note: 'token verified (JWKS)' },
          { items: ['API logger'], note: 'audit log for every call', accent: true },
          { items: ['Controller', 'Service'] },
          { items: ['SQL Server'] },
        ],
      },
    ],
  },
};

function LaneView({ lane, laneIndex }: { lane: Lane; laneIndex: number }) {
  return (
    <div className="min-w-0">
      {lane.heading ? (
        <p className="mb-3 font-mono text-caption uppercase tracking-[0.14em] text-muted">{lane.heading}</p>
      ) : null}
      <ol className="flex flex-col items-stretch">
        {lane.nodes.map((node, i) => (
          <li key={i} className="flex flex-col items-center">
            {i > 0 ? (
              <div className="relative flex h-10 w-full justify-center">
                <DrawLine delay={laneIndex * 200 + i * 160} />
                {node.edge ? (
                  <span className="absolute left-1/2 top-1/2 ml-3 max-w-[calc(50%-0.75rem)] -translate-y-1/2 font-mono text-caption leading-tight text-muted">
                    {node.edge}
                  </span>
                ) : null}
              </div>
            ) : null}
            <div className="flex w-full flex-wrap justify-center gap-2">
              {node.items.map((item, j) => (
                <DrawIn
                  key={j}
                  className={cx(
                    'flex-1 px-3 py-2.5 text-center text-body-s font-medium',
                    node.items.length > 2 ? 'min-w-[4.5rem]' : 'min-w-[7.5rem]',
                    node.accent ? 'bg-accent-soft text-fg' : 'bg-surface text-fg',
                  )}
                >
                  {item}
                </DrawIn>
              ))}
            </div>
            {node.note ? <p className="mt-1.5 text-center text-caption text-muted">{node.note}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function CaseFigure({ id, number }: { id: FigureId; number: string }) {
  const fig = FIGURES[id];
  return (
    <ScrollReveal>
      <figure className="mt-6 border border-line bg-surface/60 p-4 md:p-6">
        <div role="img" aria-label={fig.label}>
          <div
            aria-hidden="true"
            className={cx('grid gap-8', fig.lanes.length > 1 ? 'sm:grid-cols-2 sm:gap-6' : 'mx-auto max-w-sm')}
          >
            {fig.lanes.map((lane, i) => (
              <LaneView key={i} lane={lane} laneIndex={i} />
            ))}
          </div>
        </div>
        <figcaption className="mt-5 border-t border-line pt-3 font-mono text-caption uppercase tracking-[0.14em] text-muted">
          FIG. {number} — {fig.title}
        </figcaption>
      </figure>
    </ScrollReveal>
  );
}
