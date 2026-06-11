'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

const LANGUES = ['Français', 'Lingala', 'Kituba'];

export default function POnboarding() {
  const [lang, setLang] = useState('Français');
  const router = useRouter();

  return (
    <div className="app-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--green)', color: '#fff', padding: '92px 28px 40px', textAlign: 'center', borderRadius: '0 0 30px 30px' }}>
        <div style={{ width: 76, height: 76, borderRadius: 22, background: 'rgba(255,255,255,.16)', margin: '0 auto 18px', display: 'grid', placeItems: 'center', border: '1px solid rgba(255,255,255,.25)' }}>
          <Icon name="pulse" size={38} />
        </div>
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-.6px' }}>SantéConnect</div>
        <div style={{ fontSize: 14, opacity: .88, marginTop: 8, lineHeight: 1.5 }}>Consultez un médecin<br />depuis chez vous</div>
      </div>

      <div style={{ padding: '26px 22px 22px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>Votre pays</label>
          <div className="card" style={{ marginTop: 8, padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="avatar" style={{ width: 32, height: 32, background: 'var(--or)', fontSize: 11, color: '#4a3408' }}>CG</span>
            <span style={{ flex: 1, fontWeight: 600, fontSize: 14.5 }}>Congo-Brazzaville</span>
            <Icon name="check" size={18} color="var(--green)" />
          </div>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>Langue</label>
          <div style={{ display: 'flex', gap: 9, marginTop: 8 }}>
            {LANGUES.map(l => (
              <button key={l} className={`chip${lang === l ? ' on' : ''}`} style={{ flex: 1, justifyContent: 'center' }} onClick={() => setLang(l)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 'auto', padding: '8px 22px 30px' }}>
        <button className="btn btn-primary btn-lg btn-block" onClick={() => router.push('/patient/bienvenue')}>
          Continuer <Icon name="arrowr" size={18} />
        </button>
        <div className="muted tiny" style={{ textAlign: 'center', marginTop: 14 }}>Téléphone + mot de passe · ou code SMS</div>
      </div>
    </div>
  );
}
