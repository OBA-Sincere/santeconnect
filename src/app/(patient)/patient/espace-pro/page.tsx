'use client';

import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

const PROS = [
  { icon: 'pulse',   label: 'Médecin / Spécialiste', href: '/connexion/medecin'     },
  { icon: 'package', label: 'Pharmacien',             href: '/connexion/pharmacien'  },
  { icon: 'shield',  label: 'Administration',         href: '/connexion/admin'       },
];

export default function PEspacePro() {
  const router = useRouter();
  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <button className="btn btn-ghost btn-sm" style={{ minHeight: 38, width: 38, padding: 0 }} onClick={() => router.push('/patient/bienvenue')}>
            <Icon name="chevl" size={20} />
          </button>
          <div style={{ fontSize: 17, fontWeight: 700 }}>Espace professionnel</div>
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card card-pad" style={{ textAlign: 'center', padding: '28px 20px' }}>
          <div style={{ width: 62, height: 62, borderRadius: 17, background: 'var(--green-soft)', display: 'grid', placeItems: 'center', margin: '0 auto 16px', color: 'var(--green-700)' }}>
            <Icon name="building" size={30} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 17 }}>Réservé aux soignants</div>
          <div className="muted" style={{ fontSize: 13.5, marginTop: 8, lineHeight: 1.5 }}>
            Médecins, pharmaciens et administrateurs accèdent à leur tableau de bord sur le web sécurisé.
          </div>
        </div>

        <div className="card" style={{ overflow: 'hidden' }}>
          {PROS.map(({ icon, label, href }, i) => (
            <button key={label} onClick={() => router.push(href)} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 16px', borderTop: i ? '1px solid var(--line)' : 'none', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              <Icon name={icon} size={20} color="var(--green)" />
              <span style={{ flex: 1, fontWeight: 600, fontSize: 14 }}>{label}</span>
              <Icon name="chevr" size={17} color="var(--muted)" />
            </button>
          ))}
        </div>

        <button className="btn btn-ghost btn-block" onClick={() => router.push('/patient/connexion')}>Retour à la connexion patient</button>
      </div>
    </>
  );
}
