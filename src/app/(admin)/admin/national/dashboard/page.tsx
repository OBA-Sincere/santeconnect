import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';
import { mockNationalStats } from '@/data/mock-users';

export default function NationalDashboard() {
  const s = mockNationalStats;
  return (
    <>
      <WebHead title="Tableau de bord national" sub="République du Congo · données en temps réel" sync={<SyncBadge state="syncing" pending={2} />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          <Stat value={s.fosas}        label="FOSA connectées"     accent="green" />
          <Stat value={s.patients}     label="Patients enregistrés"              />
          <Stat value={s.ruptures}     label="Ruptures nationales" accent="red"   />
          <Stat value={s.tauxSync}     label="Taux de synchro"     accent="or"    />
        </div>

        {/* Carte ruptures par région */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 20 }}>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Couverture régionale</div>
            {s.regions.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 11 }}>
                <span style={{ width: 110, fontSize: 13.5, fontWeight: 600 }}>{r.name}</span>
                <div className="meter" style={{ flex: 1, height: 10 }}>
                  <i style={{ width: r.sync + '%', background: 'var(--green)' }} />
                </div>
                <span className="tnum muted" style={{ width: 40, textAlign: 'right', fontSize: 13 }}>{r.sync}%</span>
              </div>
            ))}
          </div>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Activité récente</div>
            {s.activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: i ? 10 : 0, borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <span style={{ fontSize: 13.5 }}>{a.label}</span>
                <span className="tnum" style={{ fontWeight: 700, fontSize: 15, color: a.color ?? 'var(--ink-2)' }}>{a.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          Données agrégées en temps réel depuis toutes les FOSA. Les FOSA hors ligne transmettent à la reconnexion (SyncBadge jaune).
        </div>
      </div>
    </>
  );
}
