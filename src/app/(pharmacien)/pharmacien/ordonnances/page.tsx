'use client';

import { useState } from 'react';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Icon } from '@/components/ui/Icon';
import { mockOrdonnances } from '@/data/mock-ordonnances';

export default function PhOrdonnances() {
  const [sel, setSel] = useState('2041');
  const current = mockOrdonnances.find(o => o.id === sel) ?? mockOrdonnances[0];

  return (
    <>
      <WebHead title="Ordonnances entrantes" sub="signées par les médecins" sync={<SyncBadge state="ok" />} />
      <div className="web-body" style={{ display: 'flex', gap: 18 }}>
        {/* Liste */}
        <div style={{ flex: '0 0 240px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {mockOrdonnances.map(o => (
            <button key={o.id} onClick={() => setSel(o.id)} className="card" style={{ textAlign: 'left', padding: '13px 15px', cursor: 'pointer', borderColor: sel === o.id ? 'var(--or)' : 'var(--line)', background: sel === o.id ? 'var(--or-soft)' : 'var(--surface)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="tnum" style={{ fontWeight: 700, fontSize: 14.5 }}>#{o.id}</span>
                {o.isNew && <span className="pill pill-or">new</span>}
              </div>
              <div className="muted tiny" style={{ marginTop: 4 }}>{o.patientName} · {o.status}</div>
            </button>
          ))}
        </div>

        {/* Détail */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
              <div>
                <div className="tnum" style={{ fontWeight: 700, fontSize: 16 }}>Ordonnance #{current.id}</div>
                <div className="muted tiny" style={{ marginTop: 3 }}>{current.doctorName} · Patient {current.patientName} · {current.receivedAt ?? 'reçue'}</div>
              </div>
              <span className="pill pill-green"><Icon name="checkc" size={13} />signature valide</span>
            </div>
            {current.lines.map((l, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <span className="dot dot-ok" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{l.name}</div>
                  <div className="muted tiny">{l.dosage}</div>
                </div>
                <span className="pill pill-green tnum">en stock ({l.stockQty})</span>
                <span style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--green)', color: '#fff', display: 'grid', placeItems: 'center' }}>
                  <Icon name="check" size={14} sw={2.6} />
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, margin: '16px 0' }}>
            <button className="btn btn-primary"><Icon name="checkc" size={17} />Valider &amp; dispenser</button>
            <button className="btn btn-outline">Mettre en préparation</button>
            <button className="btn btn-outline" style={{ color: 'var(--red-2)', borderColor: 'var(--red-soft)' }}>Signaler un problème</button>
          </div>
          <div style={{ background: 'var(--green-soft)', border: '1px dashed var(--green-soft-2)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--green-700)' }}>
            Valider décrémente automatiquement le stock et notifie le patient (statut « prête à retirer »).
          </div>
        </div>
      </div>
    </>
  );
}
