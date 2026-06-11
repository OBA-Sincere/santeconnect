import type { Severity } from '@/types';

export interface SeverityPillProps {
  level?: Severity;
}

const SEV = {
  ok:  { dot: 'dot-ok',    label: 'OK',        pill: 'pill-green' },
  low: { dot: 'dot-amber', label: 'Seuil bas', pill: 'pill-amber' },
  out: { dot: 'dot-red',   label: 'Rupture',   pill: 'pill-red'   },
};

export function SeverityPill({ level = 'ok' }: SeverityPillProps) {
  const s = SEV[level];
  return (
    <span className={`pill ${s.pill}`}>
      <span className={`dot ${s.dot}`} />
      {s.label}
    </span>
  );
}

export { SEV };
