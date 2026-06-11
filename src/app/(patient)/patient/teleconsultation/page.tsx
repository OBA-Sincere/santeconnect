'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

export default function PTeleconsult() {
  const [muted, setMuted] = useState(false);
  const router = useRouter();

  function Ctrl({ icon, danger, active, onClick }: { icon: string; danger?: boolean; active?: boolean; onClick?: () => void }) {
    return (
      <button onClick={onClick} style={{ width: 56, height: 56, borderRadius: 99, border: 'none', cursor: 'pointer', display: 'grid', placeItems: 'center', color: danger ? '#fff' : (active ? '#fff' : 'var(--ink)'), background: danger ? 'var(--red)' : (active ? 'var(--green)' : 'rgba(255,255,255,.92)'), boxShadow: '0 4px 14px rgba(0,0,0,.3)' }}>
        <Icon name={icon} size={24} />
      </button>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#101a16', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
      {/* Zone vidéo */}
      <div style={{ flex: 1, position: 'relative', background: 'repeating-linear-gradient(45deg, #18241f, #18241f 14px, #1c2a24 14px, #1c2a24 28px)' }}>
        <div style={{ position: 'absolute', top: 52, left: 16, display: 'flex', alignItems: 'center', gap: 7, background: 'rgba(193,75,59,.92)', color: '#fff', borderRadius: 99, padding: '6px 12px', fontSize: 12.5, fontWeight: 700 }}>
          <span className="dot rec-live" style={{ background: '#fff', width: 8, height: 8 }} /> 04:21 en direct
        </div>
        <div style={{ position: 'absolute', top: 50, right: 16, width: 86, height: 116, borderRadius: 14, border: '2px solid rgba(255,255,255,.4)', background: 'rgba(255,255,255,.08)', display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,.6)', fontSize: 11, fontWeight: 600 }}>vous</div>
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,.5)', fontSize: 13, fontWeight: 600 }}>
          <div style={{ textAlign: 'center' }}>
            <Avatar name="Dr Mabiala" size={84} tone="rgba(255,255,255,.14)" />
            <div style={{ marginTop: 12 }}>Dr. Mabiala — flux vidéo</div>
          </div>
        </div>
        <div style={{ position: 'absolute', left: 16, right: 16, bottom: 18, background: 'rgba(16,26,22,.82)', backdropFilter: 'blur(8px)', borderRadius: 14, padding: '12px 14px', color: '#fff' }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>Dr. Mabiala</div>
          <div style={{ fontSize: 13.5, opacity: .9, marginTop: 3, lineHeight: 1.4 }}>« Depuis quand ressentez-vous ces douleurs ? »</div>
        </div>
      </div>

      {/* Contrôles */}
      <div style={{ flex: '0 0 auto', padding: '18px 16px 30px', display: 'flex', justifyContent: 'center', gap: 14, background: '#0c1410' }}>
        <Ctrl icon={muted ? 'micoff' : 'mic'} active={!muted} onClick={() => setMuted(m => !m)} />
        <Ctrl icon="camera" active />
        <Ctrl icon="share" />
        <Ctrl icon="message" onClick={() => router.push('/patient/messagerie')} />
        <Ctrl icon="phone" danger onClick={() => router.push('/patient/accueil')} />
      </div>
    </div>
  );
}
