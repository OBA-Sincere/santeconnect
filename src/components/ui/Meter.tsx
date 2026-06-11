import type { Severity } from '@/types';

export interface MeterProps {
  quantity: number;
  threshold: number;
  severity: Severity;
}

const COLOR: Record<Severity, string> = {
  ok:  'var(--green)',
  low: 'var(--amber)',
  out: 'var(--red)',
};

export function Meter({ quantity, threshold, severity }: MeterProps) {
  const pct = threshold > 0 ? Math.min(100, Math.round((quantity / threshold) * 100)) : 0;
  const color = COLOR[severity];
  return (
    <div style={{ minWidth: 130 }}>
      <div className="tnum" style={{ fontSize: 13.5, marginBottom: 5 }}>
        <b style={{ color }}>{quantity}</b>{' '}
        <span className="muted">/ {threshold}</span>
      </div>
      <div className="meter">
        <i style={{ width: Math.max(4, pct) + '%', background: color }} />
      </div>
    </div>
  );
}
