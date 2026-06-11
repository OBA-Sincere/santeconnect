'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

const TABS = [
  { id: 'accueil',   href: '/patient/accueil',    icon: 'home',     label: 'Accueil'   },
  { id: 'rdv',       href: '/patient/rdv',         icon: 'calendar', label: 'RDV'       },
  { id: 'messagerie',href: '/patient/messagerie',  icon: 'message',  label: 'Messages'  },
  { id: 'dpe',       href: '/patient/dpe',         icon: 'file',     label: 'DPE'       },
  { id: 'profil',    href: '/patient/profil',      icon: 'user',     label: 'Profil'    },
];

const FULLSCREEN_PATHS = [
  '/patient/onboarding',
  '/patient/bienvenue',
  '/patient/inscription',
  '/patient/connexion',
  '/patient/espace-pro',
  '/patient/teleconsultation',
];

export interface MobileShellProps {
  children: React.ReactNode;
}

export function MobileShell({ children }: MobileShellProps) {
  const pathname = usePathname();
  const isFullscreen = FULLSCREEN_PATHS.some(p => pathname.startsWith(p));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div
        className="fade-up"
        style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, position: 'relative' }}
      >
        {children}
      </div>
      {!isFullscreen && (
        <div className="tabbar">
          {TABS.map(t => {
            const active = pathname.startsWith(t.href) || (pathname === '/patient' && t.id === 'accueil');
            return (
              <Link key={t.id} href={t.href} className={`tab${active ? ' on' : ''}`} style={{ textDecoration: 'none' }}>
                <Icon name={t.icon} size={21} />
                {t.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
