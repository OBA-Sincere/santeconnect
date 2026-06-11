'use client';

import { useState } from 'react';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';
import { SeverityPill } from '@/components/ui/SeverityPill';
import { Meter } from '@/components/ui/Meter';
import { Icon } from '@/components/ui/Icon';
import { mockStocks } from '@/data/mock-stocks';
import type { Stock, Severity } from '@/types';

const COLS: { key: Severity; label: string; cls: string }[] = [
  { key: 'out', label: 'Rupture',   cls: 'pill-red'   },
  { key: 'low', label: 'Seuil bas', cls: 'pill-amber' },
  { key: 'ok',  label: 'OK',        cls: 'pill-green' },
];

const stocks = mockStocks;
const stats = {
  totalRefs:  mockStocks.length,
  nbSeuilBas: mockStocks.filter(s => s.severity === 'low').length,
  nbRuptures: mockStocks.filter(s => s.severity === 'out').length,
  nbPerime:   1,
};

export default function PhStocks() {
  const [filter, setFilter] = useState<Severity | 'all'>('all');
  const [view,   setView]   = useState<'kanban' | 'list'>('kanban');
  const [q,      setQ]      = useState('');

  const match = (m: Stock) =>
    (filter === 'all' || m.severity === filter) &&
    m.name.toLowerCase().includes(q.toLowerCase());

  return (
    <>
      <WebHead title="Gestion des stocks — temps réel" sub={`HRD Talangaï · ${stats.totalRefs} références`} sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 16 }}>
          <Stat value={stats.totalRefs}  label="Références"      />
          <Stat value={stats.nbSeuilBas} label="Sous le seuil"   accent="amber" />
          <Stat value={stats.nbRuptures} label="En rupture"      accent="red"   />
          <Stat value={stats.nbPerime}   label="Périment < 60j"  accent="or"    />
        </div>

        {stats.nbRuptures > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'var(--red-soft)', border: '1px solid #E8C3BB', borderRadius: 14, padding: '14px 18px', marginBottom: 16 }}>
            <span style={{ width: 40, height: 40, borderRadius: 11, background: '#fff', color: 'var(--red)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
              <Icon name="alert" size={22} />
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--red-2)' }}>{stats.nbRuptures} rupture{stats.nbRuptures > 1 ? 's' : ''} active{stats.nbRuptures > 1 ? 's' : ''}</div>
              <div style={{ fontSize: 13, color: 'var(--red-2)', opacity: .85 }}>
                {stocks.filter(s => s.severity === 'out').map(s => s.name).join(' · ')} — commande CAMEC suggérée
              </div>
            </div>
            <button className="btn btn-danger btn-sm">Commander</button>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
          <div className="field-icon" style={{ flex: 1, minWidth: 220 }}>
            <Icon name="search" size={18} />
            <input className="input" placeholder="Rechercher un médicament…" value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className={`chip${filter === 'out' ? ' on-red' : ''}`} onClick={() => setFilter(filter === 'out' ? 'all' : 'out')}>Rupture</button>
            <button className={`chip${filter === 'low' ? ' on-amber' : ''}`} onClick={() => setFilter(filter === 'low' ? 'all' : 'low')}>Seuil bas</button>
            <button className={`chip${filter === 'all' ? ' on' : ''}`} onClick={() => setFilter('all')}>Tous</button>
          </div>
          <div style={{ display: 'flex', background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 10, padding: 3 }}>
            <button className="btn btn-sm" style={{ minHeight: 32, background: view === 'kanban' ? 'var(--surface)' : 'transparent', boxShadow: view === 'kanban' ? 'var(--shadow-sm)' : 'none', color: view === 'kanban' ? 'var(--green-700)' : 'var(--muted)' }} onClick={() => setView('kanban')}>
              <Icon name="grid" size={15} />Kanban
            </button>
            <button className="btn btn-sm" style={{ minHeight: 32, background: view === 'list' ? 'var(--surface)' : 'transparent', boxShadow: view === 'list' ? 'var(--shadow-sm)' : 'none', color: view === 'list' ? 'var(--green-700)' : 'var(--muted)' }} onClick={() => setView('list')}>
              <Icon name="list" size={15} />Liste
            </button>
          </div>
        </div>

        {view === 'kanban' ? (
          <div className="kanban">
            {COLS.map(col => {
              const items = stocks.filter(m => m.severity === col.key && match(m));
              const dotCls = col.key === 'out' ? 'dot-red' : col.key === 'low' ? 'dot-amber' : 'dot-ok';
              return (
                <div key={col.key} className="kcol">
                  <div className="kcol-head">
                    <span className={`dot ${dotCls}`} style={{ width: 11, height: 11 }} />
                    {col.label}
                    <span className={`kcount ${col.cls}`}>{items.length}</span>
                  </div>
                  {items.map(m => <KanCard key={m.ref} m={m} />)}
                  {items.length === 0 && <div className="muted tiny" style={{ padding: '10px 6px', textAlign: 'center' }}>Aucun</div>}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card">
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 18 }}>Médicament</th>
                  <th>Qté / seuil</th>
                  <th>Lot · péremption</th>
                  <th style={{ textAlign: 'right', paddingRight: 18 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {stocks.filter(match).map(m => (
                  <tr key={m.ref}>
                    <td style={{ paddingLeft: 18 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                        <span className={`dot dot-${m.severity === 'out' ? 'red' : m.severity === 'low' ? 'amber' : 'ok'}`} />
                        <div>
                          <div style={{ fontWeight: 700 }}>{m.name}</div>
                          <div className="muted tiny tnum">{m.ref}</div>
                        </div>
                      </div>
                    </td>
                    <td><Meter quantity={m.quantity} threshold={m.threshold} severity={m.severity} /></td>
                    <td className="muted tnum" style={{ fontSize: 13 }}>{m.lot === '—' ? '— rupture —' : `Lot ${m.lot} · exp. ${m.expiry}`}</td>
                    <td style={{ textAlign: 'right', paddingRight: 18 }}>
                      {m.severity === 'ok'
                        ? <button className="btn btn-outline btn-sm">Ajuster</button>
                        : <button className="btn btn-primary btn-sm">Commander</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ marginTop: 16, background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          Code de sévérité systématique — <b style={{ color: 'var(--ok)' }}>vert (OK)</b> · <b style={{ color: 'var(--amber)' }}>ambre (seuil bas)</b> · <b style={{ color: 'var(--red)' }}>rouge (rupture)</b>. Basculez en vue Liste pour le détail tabulaire.
        </div>
      </div>
    </>
  );
}

function KanCard({ m }: { m: Stock }) {
  return (
    <div className={`kcard s-${m.severity}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
        <span className="muted tiny tnum">{m.ref}</span>
      </div>
      <div style={{ margin: '10px 0 12px' }}>
        <Meter quantity={m.quantity} threshold={m.threshold} severity={m.severity} />
      </div>
      <div className="muted tiny tnum" style={{ marginBottom: 12 }}>
        {m.lot === '—' ? '— rupture —' : `Lot ${m.lot} · exp. ${m.expiry}`}
      </div>
      {m.severity === 'ok'
        ? <button className="btn btn-outline btn-sm btn-block">Ajuster</button>
        : <button className={`btn btn-sm btn-block ${m.severity === 'out' ? 'btn-danger' : 'btn-primary'}`}>Commander</button>}
    </div>
  );
}
