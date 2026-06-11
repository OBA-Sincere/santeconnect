import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Rx } from '@/components/ui/Rx';
import { Icon } from '@/components/ui/Icon';
import { mockLivraisons } from '@/data/mock-mouvements';
import { mockStocks } from '@/data/mock-stocks';

const STEPS = ['Commandée', 'Validée CAMEC', 'Expédiée', 'Reçue'];

const ORDER = mockStocks
  .filter(m => m.severity !== 'ok')
  .map(m => ({ name: m.name, severity: m.severity, units: m.severity === 'out' ? 200 : 100 }));

export default function PhCamec() {
  return (
    <>
      <WebHead title="Commandes CAMEC" sub="réapprovisionnement automatique" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        {/* Bannière commande suggérée */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'var(--green-soft)', border: '1px solid var(--green-soft-2)', borderRadius: 14, padding: '14px 18px', marginBottom: 18 }}>
          <span style={{ width: 40, height: 40, borderRadius: 11, background: '#fff', color: 'var(--green-700)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name="truck" size={21} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--green-700)' }}>Commande suggérée automatiquement</div>
            <div style={{ fontSize: 13, color: 'var(--green-700)', opacity: .85 }}>2 ruptures + 6 seuils bas regroupés en 1 bon de commande</div>
          </div>
          <button className="btn btn-primary btn-sm"><Icon name="send" size={15} />Vérifier &amp; envoyer</button>
        </div>

        {/* Bon de commande */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line)', fontWeight: 700, fontSize: 14.5 }}>Bon de commande — brouillon</div>
          {ORDER.map((o, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 20px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <Rx size={36} tone="or" />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{o.name}</div>
                <div style={{ fontSize: 12, color: o.severity === 'out' ? 'var(--red-2)' : 'var(--amber)', fontWeight: 600 }}>
                  {o.severity === 'out' ? 'rupture' : 'seuil bas'}
                </div>
              </div>
              <span className="pill pill-line tnum">{o.units} u</span>
            </div>
          ))}
        </div>

        {/* Suivi livraisons */}
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Suivi des livraisons</div>
        {mockLivraisons.map(lv => (
          <Delivery key={lv.id} id={lv.id} label={lv.label} steps={STEPS} done={lv.done} />
        ))}
      </div>
    </>
  );
}

function Delivery({ id, label, steps, done }: { id: string; label: string; steps: string[]; done: number }) {
  return (
    <div className="card card-pad" style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div><span className="tnum" style={{ fontWeight: 700 }}>#{id}</span> <span className="muted">· {label}</span></div>
        <span className={`pill ${done >= 4 ? 'pill-green' : 'pill-or'}`}>{steps[Math.min(done, 3)]}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {steps.map((s, i) => {
          const reached = i < done;
          const isCurrent = i === done - 1;
          const color = done >= 4 ? 'var(--green)' : (reached ? (isCurrent ? 'var(--or)' : 'var(--green)') : 'var(--line)');
          return (
            <span key={i} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : undefined }}>
              <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: '0 0 auto' }}>
                <span style={{ width: 16, height: 16, borderRadius: 99, background: color, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 10 }}>
                  {reached && done >= 4 ? '✓' : null}
                </span>
                <span className="tiny" style={{ fontWeight: isCurrent ? 700 : 600, color: reached ? 'var(--ink-2)' : 'var(--muted-2)', whiteSpace: 'nowrap' }}>{s}</span>
              </span>
              {i < steps.length - 1 && <span style={{ flex: 1, height: 3, borderRadius: 99, background: i < done - 1 ? 'var(--green)' : 'var(--line)', margin: '0 4px', marginBottom: 22 }} />}
            </span>
          );
        })}
      </div>
    </div>
  );
}
