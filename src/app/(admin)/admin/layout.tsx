'use client';

import { usePathname } from 'next/navigation';
import { WebShell } from '@/components/layouts/WebShell';

const NAV_HOPITAL = [
  { id: 'utilisateurs', href: '/admin/utilisateurs', icon: 'user',    label: 'Utilisateurs'   },
  { id: 'roles',        href: '/admin/roles',        icon: 'lock',    label: 'Rôles & accès'  },
  { id: 'journal',      href: '/admin/journal',      icon: 'list',    label: 'Journal d\'audit'},
];

const NAV_NATIONAL = [
  { id: 'dashboard',    href: '/admin/national/dashboard',    icon: 'chart', label: 'Tableau de bord' },
  { id: 'ruptures',     href: '/admin/national/ruptures',     icon: 'alert', label: 'Ruptures'        },
  { id: 'consommation', href: '/admin/national/consommation', icon: 'list',  label: 'Consommation'    },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isNational = path.includes('/admin/national');

  return (
    <WebShell
      role={isNational ? 'Admin National' : 'Admin Hôpital'}
      nav={isNational ? NAV_NATIONAL : NAV_HOPITAL}
      extra={
        <div style={{ padding: '10px 12px', borderTop: '1px solid var(--line)', marginTop: 'auto' }}>
          <a href={isNational ? '/admin/utilisateurs' : '/admin/national/dashboard'}
            style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--muted)', textDecoration: 'none', padding: '6px 8px', borderRadius: 8, transition: '.15s' }}>
            {isNational ? 'Vue Hôpital' : 'Vue Nationale'}
          </a>
        </div>
      }
    >
      <div className="fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {children}
      </div>
    </WebShell>
  );
}
