'use client';

import { useRouter } from 'next/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { Rx } from '@/components/ui/Rx';
import { Icon } from '@/components/ui/Icon';

const QUICK = [
  { icon: 'video',    label: 'Trouver\nmédecin', tone: 'var(--green)',    href: '/patient/rdv'        },
  { icon: 'calendar', label: 'Mes RDV',           tone: 'var(--or-deep)', href: '/patient/rdv'        },
  { icon: 'file',     label: 'Mon DPE',            tone: '#5B7C9B',       href: '/patient/dpe'        },
  { icon: 'pill',     label: 'Ordon-\nnances',     tone: 'var(--green-2)',href: '/patient/ordonnance' },
];

export default function PAccueil() {
  const router = useRouter();
  return (
    <>
      {/* Header vert */}
      <div style={{ background: 'var(--green)', color: '#fff', padding: '52px 20px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-.3px' }}>Bonjour, Sinso</div>
            <div style={{ fontSize: 13, opacity: .85, marginTop: 2 }}>Votre santé, simplifiée</div>
          </div>
          <Avatar name="Sinso Païder" size={42} tone="rgba(255,255,255,.22)" />
        </div>
      </div>

      {/* Barre de recherche */}
      <div style={{ background: 'var(--green)', padding: '0 16px 18px' }}>
        <div style={{ background: '#fff', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', height: 50, boxShadow: 'var(--shadow-sm)' }}>
          <Icon name="search" size={18} color="var(--muted)" />
          <span style={{ color: 'var(--muted-2)', fontSize: 14 }}>Décrivez vos symptômes…</span>
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '18px 16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Raccourcis rapides */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10 }}>
          {QUICK.map(q => (
            <button key={q.label} onClick={() => router.push(q.href)} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 14, padding: '13px 4px 11px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: q.tone, color: '#fff', display: 'grid', placeItems: 'center' }}>
                <Icon name={q.icon} size={20} />
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.2, color: 'var(--ink-2)' }}>{q.label}</span>
            </button>
          ))}
        </div>

        {/* CTA téléconsultation */}
        <button onClick={() => router.push('/patient/teleconsultation')} style={{ textAlign: 'left', background: 'linear-gradient(120deg, var(--green) 0%, var(--green-2) 100%)', color: '#fff', border: 'none', borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', boxShadow: 'var(--shadow)' }}>
          <span style={{ width: 46, height: 46, borderRadius: 13, background: 'rgba(255,255,255,.18)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name="video" size={24} />
          </span>
          <span style={{ flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: 15, display: 'block' }}>Téléconsultation vidéo</span>
            <span style={{ fontSize: 12.5, opacity: .85 }}>Parlez à un médecin en quelques minutes</span>
          </span>
          <span className="pill" style={{ background: '#fff', color: 'var(--green-700)' }}>Démarrer</span>
        </button>

        {/* Ordonnance prête */}
        <button onClick={() => router.push('/patient/ordonnance')} className="card" style={{ textAlign: 'left', padding: 14, display: 'flex', alignItems: 'center', gap: 13, cursor: 'pointer' }}>
          <Rx size={42} />
          <span style={{ flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: 14.5, display: 'block' }}>Ordonnance prête</span>
            <span className="muted tiny">À retirer · Pharmacie HRD Talangaï</span>
          </span>
          <span className="pill pill-or">Prête</span>
          <Icon name="chevr" size={18} color="var(--muted)" />
        </button>

        {/* Prochain RDV */}
        <button onClick={() => router.push('/patient/rdv')} className="card" style={{ textAlign: 'left', padding: 14, display: 'flex', alignItems: 'center', gap: 13, cursor: 'pointer' }}>
          <span style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--green-soft)', color: 'var(--green-700)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
            <Icon name="calendar" size={21} />
          </span>
          <span style={{ flex: 1 }}>
            <span style={{ fontWeight: 700, fontSize: 14.5, display: 'block' }}>Prochain RDV</span>
            <span className="muted tiny">Dr. Mabiala · Cardiologie · Jeu. 14h30</span>
          </span>
          <Icon name="chevr" size={18} color="var(--muted)" />
        </button>
      </div>
    </>
  );
}
