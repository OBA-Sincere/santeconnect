export interface StatProps {
  value: string | number;
  label: string;
  accent?: 'red' | 'amber' | 'green' | 'or';
}

export function Stat({ value, label, accent }: StatProps) {
  return (
    <div className={`stat${accent ? ` accent-${accent}` : ''}`}>
      <div className="v tnum">{value}</div>
      <div className="l">{label}</div>
    </div>
  );
}
