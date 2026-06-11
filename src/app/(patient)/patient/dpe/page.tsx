import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

const CONSTANTES = [
  ['Tension',  '138 / 85'],
  ['Pouls',    '72 bpm'  ],
  ['Poids',    '78 kg'   ],
  ['Glycémie', '1,02 g/L'],
];

export default function PDpe() {
  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Mon DPE</div>
            <div className="muted tiny" style={{ marginTop: 1 }}>Dossier patient électronique</div>
          </div>
          <SyncBadge state="ok" solid />
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '16px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <Avatar name="Sinso Païder" size={48} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Sinso Païder Oba</div>
            <div className="muted tiny">34 ans · Groupe O+ · Brazzaville</div>
          </div>
        </div>

        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Constantes récentes</div>
          {CONSTANTES.map(([k, v], i) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <span className="muted" style={{ fontSize: 13.5 }}>{k}</span>
              <span className="tnum" style={{ fontWeight: 700, fontSize: 14 }}>{v}</span>
            </div>
          ))}
        </div>

        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Antécédents & allergies</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span className="pill pill-red"><Icon name="alert" size={13} />Allergie pénicilline</span>
            <span className="pill pill-line">HTA</span>
            <span className="pill pill-line">Tabac</span>
          </div>
        </div>
      </div>
    </>
  );
}
