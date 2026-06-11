import { SyncBadge } from '@/components/ui/SyncBadge';
import { Rx } from '@/components/ui/Rx';
import { Icon } from '@/components/ui/Icon';
import { mockPatientOrdonnance } from '@/data/mock-ordonnances';

export default function POrdonnance() {
  const o = mockPatientOrdonnance;
  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Mon ordonnance</div>
            <div className="muted tiny" style={{ marginTop: 1 }}>#2041 · {o.doctorName}</div>
          </div>
          <SyncBadge state="ok" solid />
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '16px 16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card card-pad">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontWeight: 700, fontSize: 14.5 }}>Ordonnance numérique</span>
            <span className="pill pill-green"><Icon name="checkc" size={13} />signée</span>
          </div>
          {o.lines.map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <Rx size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
                <div className="muted tiny">{m.dosage}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 14 }}>Statut de retrait</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {o.steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ width: 18, height: 18, borderRadius: 99, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: s.current ? 'var(--or)' : (s.done ? 'var(--green)' : 'var(--line)'), color: '#fff' }}>
                    {s.done && !s.current && <Icon name="check" size={12} sw={2.6} />}
                  </span>
                  {i < o.steps.length - 1 && <span style={{ width: 2, height: 26, background: s.done ? 'var(--green)' : 'var(--line)' }} />}
                </div>
                <div style={{ paddingBottom: 14 }}>
                  <div style={{ fontWeight: s.current ? 700 : 600, fontSize: 14, color: s.current ? 'var(--or-deep)' : (s.done ? 'var(--ink)' : 'var(--muted)') }}>{s.label}</div>
                  {s.current && <div className="tiny" style={{ color: 'var(--or-deep)', marginTop: 2 }}>Présentez-vous au comptoir</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, background: 'var(--green-soft)', borderColor: 'var(--green-soft-2)' }}>
          <span style={{ width: 40, height: 40, borderRadius: 11, background: '#fff', display: 'grid', placeItems: 'center', color: 'var(--green-700)' }}>
            <Icon name="pin" size={20} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--green-700)' }}>Pharmacie HRD Talangaï</div>
            <div className="tiny" style={{ color: 'var(--green-700)', opacity: .8 }}>Ouvert · 0,4 km</div>
          </div>
        </div>
      </div>
    </>
  );
}
