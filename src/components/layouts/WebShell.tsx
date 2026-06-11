'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

export interface NavEntry {
  id: string;
  href: string;
  icon: string;
  label: string;
  badge?: number;
}

export interface WebShellProps {
  role: string;
  nav: NavEntry[];
  children: React.ReactNode;
  sidebarExtra?: React.ReactNode;
  extra?: React.ReactNode;
}

export function WebShell({ role, nav, children, sidebarExtra, extra }: WebShellProps) {
  const pathname = usePathname();

  return (
    <div className="web" style={{ minHeight: '100vh' }}>
      <aside className="sidebar">
        <div className="sb-brand">
          <span className="dot"><Icon name="pulse" size={17} /></span>
          Santé<span style={{ color: 'var(--or)' }}>+</span>
        </div>
        {sidebarExtra}
        <div className="sb-role">{role}</div>
        {nav.map(n => {
          const active = pathname.startsWith(n.href);
          return (
            <Link
              key={n.id}
              href={n.href}
              className={`nav-item${active ? ' on' : ''}`}
              style={{ textDecoration: 'none' }}
            >
              <Icon name={n.icon} size={18} />
              {n.label}
              {n.badge ? <span className="nav-badge">{n.badge}</span> : null}
            </Link>
          );
        })}
        <div style={{ marginTop: 'auto' }}>
          {extra}
          <button className="nav-item"><Icon name="logout" size={18} />Déconnexion</button>
        </div>
      </aside>
      <div className="web-main">{children}</div>
    </div>
  );
}
