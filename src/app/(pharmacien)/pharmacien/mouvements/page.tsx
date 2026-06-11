'use client';

import { useState } from 'react';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';
import { Icon } from '@/components/ui/Icon';
import { mockMouvements, mockMouvementsStats } from '@/data/mock-mouvements';
import type { MouvementType } from '@/types';

const TYPE_CLS: Record<MouvementType, string> = {
  Entrée: 'pill-green',
  Sortie: 'pill-line',
  Retour: 'pill-or',
  Perte:  'pill-red',
};

const FILTERS: MouvementType[] = ['Entrée', 'Sortie', 'Retour', 'Perte'];

export default function PhMouvements() {
  const [f, setF] = useState<MouvementType | 'all'>('all');
  const s = mockMouvementsStats;

  return (
    <>
      <WebHead title="Traçabilité des mouvements" sub="entrées · sorties · retours · pertes" sync={<SyncBadge state="off" pending={3} />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
          <Stat value={`+${s.entreesH24}`}  label="Entrées (24h)"  accent="green" />
          <Stat value={`−${s.sortiesH24}`}  label="Sorties (24h)"               />
          <Stat value={`−${s.pertesH24}`}   label="Pertes (24h)"  accent="red"   />
          <Stat value={`+${s.retoursH24}`}  label="Retours (24h)" accent="or"    />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div className="field-icon" style={{ flex: 1 }}>
            <Icon name="search" size={18} />
            <input className="input" placeholder="Filtrer par médicament ou référence…" />
          </div>
          {FILTERS.map(t => (
            <button key={t} className={`chip${f === t ? ' on' : ''}`} onClick={() => setF(f === t ? 'all' : t)}>{t}</button>
          ))}
        </div>

        <div className="card">
          {mockMouvements.filter(m => f === 'all' || m.type === f).map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <span className="tnum muted" style={{ width: 44, fontSize: 13, fontWeight: 600 }}>{m.time}</span>
              <span className={`pill ${TYPE_CLS[m.type]}`} style={{ width: 76, justifyContent: 'center' }}>{m.type}</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{m.medicamentName}</span>{' '}
                <span className="muted tiny">· {m.source}</span>
              </div>
              <span className="tnum" style={{ fontWeight: 700, fontSize: 15, color: m.delta > 0 ? 'var(--green)' : (m.type === 'Perte' ? 'var(--red)' : 'var(--ink-2)') }}>
                {m.delta > 0 ? '+' : ''}{m.delta}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          Chaque mouvement est horodaté et lié à sa source (ordonnance, livraison, incident) — base des rapports et de l&apos;audit.
        </div>
      </div>
    </>
  );
}
