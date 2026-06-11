import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

const MENU = [
  ['user',    'Informations personnelles'  ],
  ['flag',    'Langue · Français'          ],
  ['bell',    'Notifications'              ],
  ['shield',  'Confidentialité & données'  ],
] as [string, string][];

export default function PProfil() {
  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ padding: '12px 16px', fontSize: 17, fontWeight: 700 }}>Profil</div>
      </div>

      <div className="app-scroll" style={{ padding: '20px 16px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ textAlign: 'center', padding: '10px 0 6px' }}>
          <Avatar name="Sinso Païder" size={76} />
          <div style={{ fontWeight: 700, fontSize: 18, marginTop: 12 }}>Sinso Païder Oba</div>
          <div className="muted tiny">+242 06 •• •• 482 · Patient</div>
        </div>

        <div className="card">
          {MENU.map(([ic, l], i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 16px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <Icon name={ic} size={19} color="var(--green)" />
              <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{l}</span>
              <Icon name="chevr" size={17} color="var(--muted)" />
            </div>
          ))}
        </div>

        <button className="btn btn-outline btn-block" style={{ color: 'var(--red-2)', borderColor: 'var(--red-soft)' }}>
          <Icon name="logout" size={18} />Se déconnecter
        </button>
      </div>
    </>
  );
}
