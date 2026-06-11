export interface RxProps {
  size?: number;
  tone?: 'green' | 'or';
}

export function Rx({ size = 30, tone = 'green' }: RxProps) {
  const bg = tone === 'or' ? 'var(--or-soft)' : 'var(--green-soft)';
  const fg = tone === 'or' ? '#6b4e12' : 'var(--green-700)';
  return (
    <span
      style={{
        width: size, height: size, borderRadius: 9,
        background: bg, color: fg,
        display: 'grid', placeItems: 'center',
        fontWeight: 800, fontSize: size * 0.46,
        flex: '0 0 auto', letterSpacing: '-.5px',
      }}
    >
      &#8478;
    </span>
  );
}
