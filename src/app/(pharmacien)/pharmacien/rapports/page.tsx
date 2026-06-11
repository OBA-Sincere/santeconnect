import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';

const CONS = [
  ['Paracétamol 1g',  88],
  ['Amoxicilline',    72],
  ['Sérum glucosé',   54],
  ['Amlodipine',      41],
  ['Métronidazole',   33],
] as [string, number][];

export default function PhRapports() {
  return (
    <>
      <WebHead title="Rapports de consommation" sub="HRD Talangaï · 30 derniers jours" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 18 }}>
          <Stat value="1 284" label="Unités dispensées (30j)" accent="green" />
          <Stat value="18"    label="Ruptures évitées"        accent="or"   />
          <Stat value="4"     label="Commandes CAMEC"                       />
        </div>
        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Top médicaments consommés</div>
          {CONS.map(([n, v]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <span style={{ width: 130, fontSize: 13.5, fontWeight: 600 }}>{n}</span>
              <div className="meter" style={{ flex: 1, height: 12 }}>
                <i style={{ width: v + '%', background: 'var(--green)' }} />
              </div>
              <span className="tnum muted" style={{ width: 40, textAlign: 'right', fontSize: 13 }}>{v}%</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
