'use client';

import { useState } from 'react';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Stat } from '@/components/ui/Stat';
import { Icon } from '@/components/ui/Icon';
import { mockUsers, mockAdminStats } from '@/data/mock-users';
import type { UserRole } from '@/types';

const ROLES: UserRole[] = ['Médecin', 'Pharmacien', 'Admin', 'Infirmier', 'Laborantin'];

export default function AdminUtilisateurs() {
  const [q,    setQ]    = useState('');
  const [role, setRole] = useState<UserRole | 'all'>('all');

  const filtered = mockUsers.filter(u =>
    (role === 'all' || u.role === role) &&
    u.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <WebHead title="Gestion des utilisateurs" sub="HRD Talangaï · FOSA" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 18 }}>
          <Stat value={mockAdminStats.totalUsers}  label="Total"       />
          <Stat value={mockAdminStats.actifs}      label="Actifs"      accent="green" />
          <Stat value={mockAdminStats.medecins}    label="Médecins"    />
          <Stat value={mockAdminStats.pharmaciens} label="Pharmaciens" />
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="field-icon" style={{ flex: 1, minWidth: 220 }}>
            <Icon name="search" size={18} />
            <input className="input" placeholder="Rechercher un utilisateur…" value={q} onChange={e => setQ(e.target.value)} />
          </div>
          {ROLES.map(r => (
            <button key={r} className={`chip${role === r ? ' on' : ''}`} onClick={() => setRole(role === r ? 'all' : r)}>{r}</button>
          ))}
          <button className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }}>
            <Icon name="plus" size={15} />Inviter
          </button>
        </div>

        <div className="card">
          {filtered.length === 0 && (
            <div className="muted" style={{ padding: '28px 20px', textAlign: 'center' }}>Aucun utilisateur trouvé.</div>
          )}
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ paddingLeft: 18 }}>Utilisateur</th>
                <th>Rôle</th>
                <th>Service</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right', paddingRight: 18 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td style={{ paddingLeft: 18 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar name={u.name} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14.5 }}>{u.name}</div>
                        <div className="muted tiny tnum">{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`pill ${u.roleCssClass}`}>{u.role}</span></td>
                  <td className="muted" style={{ fontSize: 13 }}>{u.service}</td>
                  <td>
                    <span className={`pill ${u.status === 'actif' ? 'pill-green' : 'pill-line'}`}>
                      <span className={`dot dot-${u.status === 'actif' ? 'ok' : 'amber'}`} />
                      {u.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', paddingRight: 18 }}>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <button className="btn btn-outline btn-sm">Modifier</button>
                      <button className="btn btn-outline btn-sm" style={{ color: 'var(--red-2)' }}>Suspendre</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
