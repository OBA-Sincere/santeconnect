'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Icon } from '@/components/ui/Icon';

const SPECS = ['Généraliste', 'Cardiologie', 'Pédiatrie', 'Gynéco', 'Dermato'];
const DOCS = [
  { id: 'Mabiala', name: 'Dr. Mabiala', meta: 'Cardiologue · HRD Talangaï' },
  { id: 'Okemba',  name: 'Dr. Okemba',  meta: 'Généraliste · vidéo'        },
];
const SLOTS = ['09:00', '10:30', '14:30', '16:00'];

export default function PRdv() {
  const [spec, setSpec] = useState('Généraliste');
  const [doc, setDoc] = useState('Mabiala');
  const [slot, setSlot] = useState('14:30');
  const router = useRouter();

  return (
    <>
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <div style={{ fontSize: 17, fontWeight: 700, flex: 1 }}>Prendre un rendez-vous</div>
          <SyncBadge state="ok" solid />
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '16px 16px 90px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 9 }}>1 · Spécialité</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SPECS.map(s => (
              <button key={s} className={`chip${spec === s ? ' on' : ''}`} onClick={() => setSpec(s)}>
                {spec === s && <Icon name="check" size={14} />}{s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 9 }}>2 · Médecin</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {DOCS.map(d => (
              <button key={d.id} onClick={() => setDoc(d.id)} className="card" style={{ textAlign: 'left', padding: 13, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', borderColor: doc === d.id ? 'var(--green)' : 'var(--line)', boxShadow: doc === d.id ? '0 0 0 3px var(--green-soft)' : 'var(--shadow-sm)' }}>
                <Avatar name={d.name.replace('Dr. ', '')} size={42} />
                <span style={{ flex: 1 }}>
                  <span style={{ fontWeight: 700, fontSize: 14.5, display: 'block' }}>{d.name}</span>
                  <span className="muted tiny">{d.meta}</span>
                </span>
                {doc === d.id
                  ? <span className="pill pill-green">choisi</span>
                  : <span className="pill pill-line">choisir</span>}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 9 }}>3 · Créneau</div>
          <div style={{ display: 'flex', gap: 9 }}>
            {SLOTS.map(t => (
              <button key={t} className={`chip tnum${slot === t ? ' on' : ''}`} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setSlot(t)}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, padding: '12px 16px 26px', background: 'linear-gradient(transparent, var(--bg) 28%)' }}>
        <button className="btn btn-primary btn-lg btn-block" onClick={() => router.push('/patient/accueil')}>
          Confirmer — Jeu. {slot} (vidéo)
        </button>
      </div>
    </>
  );
}
