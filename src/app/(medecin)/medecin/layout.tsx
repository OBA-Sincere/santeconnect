import { WebShell } from '@/components/layouts/WebShell';

const NAV = [
  { id: 'agenda',      href: '/medecin/agenda',       icon: 'calendar', label: 'Agenda'            },
  { id: 'patients',    href: '/medecin/patients',     icon: 'file',     label: 'Patients (DPE)'   },
  { id: 'teleconsult', href: '/medecin/teleconsult',  icon: 'video',    label: 'Téléconsult'      },
  { id: 'ordonnances', href: '/medecin/ordonnances',  icon: 'pen',      label: 'Ordonnances'      },
  { id: 'messages',    href: '/medecin/messages',     icon: 'message',  label: 'Messages', badge: 3 },
];

export default function MedecinLayout({ children }: { children: React.ReactNode }) {
  return (
    <WebShell role="Espace Médecin" nav={NAV}>
      <div className="fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        {children}
      </div>
    </WebShell>
  );
}
