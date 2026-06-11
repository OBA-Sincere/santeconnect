import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import React from 'react';
import { Icon } from '@/components/ui/Icon';

type Role = 'Médecin' | 'Pharmacien' | 'Infirmier' | 'Laborantin' | 'Admin';

const ROLES: Role[] = ['Médecin', 'Pharmacien', 'Infirmier', 'Laborantin', 'Admin'];

const PERMISSIONS = [
  { group: 'Patients', items: [
    { label: 'Consulter le DPE',       roles: { Médecin: true,  Pharmacien: false, Infirmier: true,  Laborantin: false, Admin: false } },
    { label: 'Modifier le DPE',        roles: { Médecin: true,  Pharmacien: false, Infirmier: false, Laborantin: false, Admin: false } },
    { label: 'Accéder à la messagerie',roles: { Médecin: true,  Pharmacien: true,  Infirmier: true,  Laborantin: false, Admin: false } },
  ]},
  { group: 'Ordonnances', items: [
    { label: 'Créer une ordonnance',   roles: { Médecin: true,  Pharmacien: false, Infirmier: false, Laborantin: false, Admin: false } },
    { label: 'Valider / dispenser',    roles: { Médecin: false, Pharmacien: true,  Infirmier: false, Laborantin: false, Admin: false } },
    { label: 'Consulter',              roles: { Médecin: true,  Pharmacien: true,  Infirmier: true,  Laborantin: false, Admin: true  } },
  ]},
  { group: 'Stocks', items: [
    { label: 'Voir les stocks',        roles: { Médecin: false, Pharmacien: true,  Infirmier: false, Laborantin: false, Admin: true  } },
    { label: 'Gérer les mouvements',   roles: { Médecin: false, Pharmacien: true,  Infirmier: false, Laborantin: false, Admin: false } },
    { label: 'Commander CAMEC',        roles: { Médecin: false, Pharmacien: true,  Infirmier: false, Laborantin: false, Admin: true  } },
  ]},
  { group: 'Administration', items: [
    { label: 'Gérer les utilisateurs', roles: { Médecin: false, Pharmacien: false, Infirmier: false, Laborantin: false, Admin: true  } },
    { label: 'Voir le journal d\'audit',roles:{ Médecin: false, Pharmacien: false, Infirmier: false, Laborantin: false, Admin: true  } },
    { label: 'Accès rapports nationaux',roles:{ Médecin: false, Pharmacien: false, Infirmier: false, Laborantin: false, Admin: true  } },
  ]},
] as const;

const ROLE_CLS: Record<Role, string> = {
  Médecin:    'pill-green',
  Pharmacien: 'pill-or',
  Infirmier:  'pill-line',
  Laborantin: 'pill-line',
  Admin:      'pill-red',
};

export default function AdminRoles() {
  return (
    <>
      <WebHead title="Rôles & contrôle d'accès" sub="matrice RBAC — lecture seule" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div className="card">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ paddingLeft: 18, width: '30%' }}>Permission</th>
                {ROLES.map(r => (
                  <th key={r} style={{ textAlign: 'center' }}>
                    <span className={`pill ${ROLE_CLS[r]}`} style={{ fontSize: 11.5, padding: '3px 9px' }}>{r}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map(g => (
                <React.Fragment key={g.group}>
                  <tr style={{ background: 'var(--surface-2)' }}>
                    <td colSpan={ROLES.length + 1} style={{ paddingLeft: 18, paddingTop: 10, paddingBottom: 10, fontWeight: 700, fontSize: 12.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{g.group}</td>
                  </tr>
                  {g.items.map(p => (
                    <tr key={p.label}>
                      <td style={{ paddingLeft: 18, fontSize: 14 }}>{p.label}</td>
                      {ROLES.map(r => (
                        <td key={r} style={{ textAlign: 'center' }}>
                          {(p.roles as Record<Role, boolean>)[r]
                            ? <Icon name="checkc" size={18} style={{ color: 'var(--green)' }} />
                            : <span style={{ display: 'inline-block', width: 14, height: 2, borderRadius: 2, background: 'var(--line)' }} />}
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 14, background: 'var(--surface-2)', border: '1px dashed var(--line-warm)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>
          La matrice RBAC est configurée en base de données. Contactez un administrateur système pour modifier les permissions.
        </div>
      </div>
    </>
  );
}
