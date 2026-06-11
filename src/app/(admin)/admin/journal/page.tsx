import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { getJournal } from '@/services/userService';

const TYPE_CLS: Record<string, string> = {
  Connexion:    'pill-green',
  Validation:   'pill-or',
  Commande:     'pill-line',
  Modification: 'pill-line',
  Erreur:       'pill-red',
};

export default async function AdminJournal() {
  const entries = await getJournal();

  return (
    <>
      <WebHead title="Journal d'audit" sub="actions utilisateurs · 30 derniers jours" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div className="card">
          {entries.map((e, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <Avatar name={e.userName} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{e.userName} <span className="muted" style={{ fontWeight: 400 }}>— {e.action}</span></div>
                <div className="muted tiny">{e.detail}</div>
              </div>
              <span className={`pill ${TYPE_CLS[e.type] ?? 'pill-line'}`} style={{ fontSize: 11.5 }}>{e.type}</span>
              <span className="tnum muted" style={{ fontSize: 12.5, whiteSpace: 'nowrap' }}>{e.timestamp}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          Journal immuable — aucune entrée ne peut être modifiée ou supprimée. Conservé 5 ans conformément aux exigences réglementaires.
        </div>
      </div>
    </>
  );
}
