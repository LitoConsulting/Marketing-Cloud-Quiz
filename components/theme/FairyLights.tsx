const BULB_COLORS = ['#ff3b4e', '#f5c542', '#2fd27a', '#5ab0ff', '#ff8a3d'];
const SEGMENTS = 40; // wide enough for a 4K projector; overflow is clipped

// A string of twinkling lights hanging along the top edge.
export default function FairyLights({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const w = size === 'lg' ? 84 : 52;
  const h = size === 'lg' ? 48 : 30;

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 overflow-hidden pointer-events-none flex z-20"
      style={{ height: h }}
    >
      {Array.from({ length: SEGMENTS }, (_, i) => {
        const color = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <svg key={i} width={w} height={h} viewBox="0 0 84 48" className="shrink-0">
            <path d="M0 4 Q42 24 84 4" fill="none" stroke="#173a29" strokeWidth="2.5" />
            <rect x="38" y="12" width="8" height="6" rx="1.5" fill="#3d4a40" />
            <g
              style={{
                color,
                animation: `twinkle ${1.6 + (i % 4) * 0.45}s ease-in-out ${(i % 7) * 0.3}s infinite`,
              }}
            >
              <ellipse cx="42" cy="28" rx="6.5" ry="10" fill="currentColor" />
              <ellipse cx="40" cy="24" rx="2" ry="3.5" fill="rgba(255,255,255,0.55)" />
            </g>
          </svg>
        );
      })}
    </div>
  );
}
