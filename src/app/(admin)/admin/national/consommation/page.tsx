import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';
import { mockConsommation } from '@/data/mock-users';

export default function NationalConsommation() {
  const max = Math.max(...mockConsommation.map(c => c.unites));
  return (
    <>
      <WebHead title="Consommation nationale" sub="par médicament · 30 derniers jours" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
          <Stat value="42 180" label="Unités dispensées (30j)" accent="green" />
          <Stat value="3 820"  label="Retours / périmés"       accent="amber" />
          <Stat value="96"     label="FOSA rapportantes"                      />
        </div>

        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Top médicaments — consommation mensuelle</div>
          {mockConsommation.map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <span className="tnum" style={{ width: 18, color: 'var(--muted)', fontSize: 13, fontWeight: 700 }}>{i + 1}</span>
              <span style={{ width: 180, fontSize: 13.5, fontWeight: 600 }}>{c.name}</span>
              <div className="meter" style={{ flex: 1, height: 12 }}>
                <i style={{ width: Math.round(c.unites / max * 100) + '%', background: 'var(--green)' }} />
              </div>
              <span className="tnum muted" style={{ width: 70, textAlign: 'right', fontSize: 13 }}>{c.unites.toLocaleString('fr-FR')} u</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          Ces données alimentent le modèle de prévision de la demande utilisé par la CAMEC pour planifier les approvisionnements.
        </div>
      </div>
    </>
  );
}
