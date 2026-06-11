'use client';

import { useRouter } from 'next/navigation';
import { Rx } from '@/components/ui/Rx';
import { Icon } from '@/components/ui/Icon';

export default function PMessagerie() {
  const router = useRouter();
  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <button className="btn btn-ghost btn-sm" style={{ minHeight: 38, width: 38, padding: 0 }} onClick={() => router.push('/patient/accueil')}>
            <Icon name="chevl" size={20} />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Dr. Mabiala</div>
            <div className="muted tiny" style={{ marginTop: 1 }}>Cardiologie · en ligne</div>
          </div>
          <span className="dot dot-ok" style={{ width: 11, height: 11 }} />
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '16px 16px 14px', display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--bg)' }}>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>— Aujourd&apos;hui —</div>
        <Bubble side="in" time="09:12">Bonjour, vos résultats sont bons. Continuez le traitement.</Bubble>
        <Bubble side="out" time="09:14 ✓✓">Merci docteur. Je peux retirer les médicaments où ?</Bubble>
        <button onClick={() => router.push('/patient/ordonnance')} className="card" style={{ textAlign: 'left', padding: 12, display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', alignSelf: 'flex-start', maxWidth: '85%' }}>
          <Rx size={36} />
          <span>
            <span style={{ fontWeight: 700, fontSize: 13.5, display: 'block' }}>Ordonnance #2041</span>
            <span className="muted tiny">Pharmacie HRD Talangaï · prête</span>
          </span>
          <Icon name="chevr" size={16} color="var(--muted)" />
        </button>
      </div>

      <div style={{ flex: '0 0 auto', padding: '10px 14px 24px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 46, borderRadius: 23, background: 'var(--surface-3)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', padding: '0 16px', color: 'var(--muted-2)', fontSize: 14 }}>
          Écrire un message…
        </div>
        <button className="btn btn-primary" style={{ width: 46, height: 46, padding: 0, borderRadius: 99 }}>
          <Icon name="send" size={19} />
        </button>
      </div>
    </>
  );
}

function Bubble({ side, time, children }: { side: 'in' | 'out'; time: string; children: React.ReactNode }) {
  const out = side === 'out';
  return (
    <div style={{ alignSelf: out ? 'flex-end' : 'flex-start', maxWidth: '82%' }}>
      <div style={{ background: out ? 'var(--green)' : 'var(--surface)', color: out ? '#fff' : 'var(--ink)', border: out ? 'none' : '1px solid var(--line)', borderRadius: 16, borderBottomRightRadius: out ? 5 : 16, borderBottomLeftRadius: out ? 16 : 5, padding: '11px 14px', fontSize: 14, lineHeight: 1.45, boxShadow: 'var(--shadow-sm)' }}>
        {children}
      </div>
      <div className="tiny" style={{ color: 'var(--muted-2)', textAlign: out ? 'right' : 'left', marginTop: 4, padding: '0 4px' }}>{time}</div>
    </div>
  );
}
