import { Icon } from './Icon';

export interface SyncBadgeProps {
  state?: 'ok' | 'syncing' | 'off';
  pending?: number;
  solid?: boolean;
}

export function SyncBadge({ state = 'ok', pending = 0, solid = false }: SyncBadgeProps) {
  const solidClass = solid ? ' solid' : '';

  if (state === 'syncing') {
    return (
      <span className={`sync sync-ok${solidClass}`}>
        <span className="spin" style={{ display: 'inline-flex' }}>
          <Icon name="sync" size={14} />
        </span>
        Synchronisation…
      </span>
    );
  }
  if (state === 'off') {
    return (
      <span className={`sync sync-off${solidClass}`}>
        <Icon name="wifioff" size={14} />
        Hors-ligne · {pending} en attente
      </span>
    );
  }
  return (
    <span className={`sync sync-ok${solidClass}`}>
      <Icon name="refresh" size={14} />
      Synchronisé
    </span>
  );
}
