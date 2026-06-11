'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Rx } from '@/components/ui/Rx';
import { Icon } from '@/components/ui/Icon';

const INITIAL_LINES = [
  { n: 'Amlodipine 5mg',  d: '1 cp / jour · 30 j', stock: true },
  { n: 'Paracétamol 1g',  d: 'si douleur · max 3/j', stock: true },
];

const CHIPS = ['Amoxicilline', 'Paracétamol', 'Amlodipine', '+ 347…'];

export default function MOrdonnance() {
  const [lines, setLines] = useState(INITIAL_LINES);
  const router = useRouter();

  return (
    <>
      <WebHead title="Nouvelle ordonnance numérique" sub="Patient : Sinso P. · transmise à la pharmacie" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div className="field-icon" style={{ marginBottom: 12 }}>
          <Icon name="search" size={18} />
          <input className="input" placeholder="Rechercher un médicament (liste nationale · 350 réf.)" />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {CHIPS.map(c => <span key={c} className="chip">{c}</span>)}
          <span className="pill pill-red" style={{ marginLeft: 'auto' }}><Icon name="alert" size={13} />Allergie pénicilline détectée</span>
        </div>

        <div className="card" style={{ marginBottom: 18 }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--line)', fontWeight: 700, fontSize: 14.5 }}>Lignes de prescription</div>
          {lines.map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <Rx size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{l.n}</div>
                <div className="muted tiny">{l.d}</div>
              </div>
              <span className="pill pill-green"><span className="dot dot-ok" />en stock</span>
              <button className="btn btn-ghost btn-sm" style={{ width: 36, padding: 0 }} onClick={() => setLines(ls => ls.filter((_, j) => j !== i))}>
                <Icon name="x" size={17} />
              </button>
            </div>
          ))}
          {lines.length === 0 && <div className="muted" style={{ padding: 18, fontSize: 13.5 }}>Aucune ligne — recherchez un médicament ci-dessus.</div>}
        </div>

        <div style={{ display: 'flex', gap: 14, alignItems: 'stretch', marginBottom: 16 }}>
          <div style={{ flex: 1, border: '1px dashed var(--line-warm)', borderRadius: 14, padding: '14px 18px', background: 'var(--surface-2)' }}>
            <div className="muted tiny" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.4px' }}>Signature numérique</div>
            <div style={{ fontSize: 24, fontWeight: 600, marginTop: 8, fontStyle: 'italic', color: 'var(--green-700)' }}>Dr. Mabiala ✓</div>
          </div>
          <button className="btn btn-primary btn-lg" style={{ alignSelf: 'stretch' }} onClick={() => router.push('/medecin/agenda')}>
            <Icon name="checkc" size={19} />Signer &amp; transmettre à la pharmacie
          </button>
        </div>
        <div style={{ background: 'var(--green-soft)', border: '1px dashed var(--green-soft-2)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--green-700)' }}>
          Au moment de signer, le système vérifie le stock pharmacie et alerte sur les allergies du DPE.
        </div>
      </div>
    </>
  );
}
