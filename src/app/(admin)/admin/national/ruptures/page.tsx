import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { SeverityPill } from '@/components/ui/SeverityPill';
import { Stat } from '@/components/ui/Stat';
import { mockRegionRuptures } from '@/data/mock-users';

export default function NationalRuptures() {
  return (
    <>
      <WebHead title="Ruptures de stock nationales" sub="par médicament et région" sync={<SyncBadge state="syncing" pending={2} />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 18 }}>
          <Stat value="14" label="Médicaments en rupture" accent="red"   />
          <Stat value="8"  label="Régions affectées"      accent="amber" />
          <Stat value="3"  label="Alertes critiques"      accent="red"   />
        </div>

        <div className="card">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ paddingLeft: 18 }}>Médicament</th>
                <th>Région</th>
                <th>FOSA</th>
                <th>Sévérité</th>
                <th style={{ textAlign: 'right', paddingRight: 18 }}>Durée</th>
              </tr>
            </thead>
            <tbody>
              {mockRegionRuptures.map((r, i) => (
                <tr key={i}>
                  <td style={{ paddingLeft: 18, fontWeight: 700, fontSize: 14 }}>{r.medicament}</td>
                  <td className="muted" style={{ fontSize: 13 }}>{r.region}</td>
                  <td className="muted" style={{ fontSize: 13 }}>{r.fosa}</td>
                  <td><SeverityPill level={r.severity} /></td>
                  <td style={{ textAlign: 'right', paddingRight: 18 }} className="tnum muted">{r.duree}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 14, background: 'var(--red-soft)', border: '1px solid #E8C3BB', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--red-2)' }}>
          Les ruptures critiques génèrent une alerte automatique à la CAMEC et au ministère de la Santé.
        </div>
      </div>
    </>
  );
}
