import { WebShell } from '@/components/layouts/WebShell';

const NAV = [
  { id: 'stocks',      href: '/pharmacien/stocks',      icon: 'stock',  label: 'Stocks'           },
  { id: 'ordonnances', href: '/pharmacien/ordonnances', icon: 'file',   label: 'Ordonnances', badge: 1 },
  { id: 'mouvements',  href: '/pharmacien/mouvements',  icon: 'list',   label: 'Mouvements'       },
  { id: 'camec',       href: '/pharmacien/camec',       icon: 'truck',  label: 'Commandes CAMEC'  },
  { id: 'rapports',    href: '/pharmacien/rapports',    icon: 'chart',  label: 'Rapports'         },
];

export default function PharmacienLayout({ children }: { children: React.ReactNode }) {
  return (
    <WebShell role="Espace Pharmacien" nav={NAV}>
      <div className="fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {children}
      </div>
    </WebShell>
  );
}
