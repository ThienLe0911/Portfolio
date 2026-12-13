// Nội dung ảnh Open Graph / Twitter (spec L1 FR-8). Render bằng next/og (Satori),
// nên chỉ dùng style inline và flexbox. Không có số điện thoại (BR-2).
// Ảnh chân dung (D7) sẽ thêm khi user gửi ảnh thật.
export const ogSize = { width: 1200, height: 630 };
export const ogAlt = 'Le Hoang Thien — Full-stack Developer, remote (GMT+7)';

const INK = '#1C1B19';
const PAPER = '#F4F1EA';
const ACCENT = '#B23A0B';
const MUTED = '#45433E';

export function OgCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        backgroundColor: PAPER,
        backgroundImage:
          // Satori không đọc rgba() trong gradient: dùng hex có alpha (0F ≈ 6%).
          'linear-gradient(to bottom, #1C1B190F 1px, transparent 1px), linear-gradient(to right, #1C1B190F 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        color: INK,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 72,
            height: 72,
            border: `3px solid ${INK}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          LHT
        </div>
        <div style={{ fontSize: 22, letterSpacing: 2, color: ACCENT }}>FIG. 00 — PORTFOLIO</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>Le Hoang Thien</div>
        <div style={{ marginTop: 18, fontSize: 44, fontWeight: 600 }}>Full-stack Developer</div>
        <div style={{ marginTop: 14, fontSize: 28, color: MUTED }}>
          Payment, identity and event systems · Node.js · React/Next.js · Flutter
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 26 }}>
        <div style={{ display: 'flex', padding: '10px 18px', border: `2px dashed ${INK}`, letterSpacing: 1 }}>
          REMOTE · GMT+7
        </div>
        <div style={{ color: MUTED }}>Ho Chi Minh City, Vietnam</div>
      </div>
    </div>
  );
}
