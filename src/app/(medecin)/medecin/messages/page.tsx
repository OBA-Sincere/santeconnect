'use client';

import { useState } from 'react';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

const THREADS = [
  { n: 'Awa N.',    last: 'Merci docteur !',         unread: 2 },
  { n: 'Jean K.',   last: "J'ai toujours mal…",      unread: 1 },
  { n: 'Sinso P.',  last: 'Je peux retirer où ?',     unread: 0 },
];

export default function MMessages() {
  const [active, setActive] = useState('Awa N.');

  return (
    <>
      <WebHead title="Messagerie" sub="échanges avec vos patients" sync={<SyncBadge state="off" pending={3} />} />
      <div className="web-body" style={{ padding: 0, display: 'flex', minHeight: 0 }}>
        {/* Liste des fils */}
        <div style={{ flex: '0 0 280px', borderRight: '1px solid var(--line)', background: 'var(--surface)', overflow: 'auto' }}>
          {THREADS.map(t => (
            <button key={t.n} onClick={() => setActive(t.n)} style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', border: 'none', borderBottom: '1px solid var(--line)', cursor: 'pointer', background: active === t.n ? 'var(--green-soft)' : 'transparent' }}>
              <Avatar name={t.n} size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{t.n}</div>
                <div className="muted tiny" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.last}</div>
              </div>
              {t.unread > 0 && (
                <span style={{ background: 'var(--red)', color: '#fff', borderRadius: 99, minWidth: 20, height: 20, fontSize: 11.5, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{t.unread}</span>
              )}
            </button>
          ))}
        </div>

        {/* Zone de conversation */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--surface-3)' }}>
          <div style={{ flex: 1, overflow: 'auto', padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <MBubble side="in">{active === 'Awa N.' ? "J'ai toujours mal à la poitrine le matin." : 'Bonjour docteur.'}</MBubble>
            <MBubble side="out">Prenons rendez-vous en vidéo cet après-midi. Je vous envoie un créneau.</MBubble>
          </div>
          <div style={{ flex: '0 0 auto', padding: '14px 18px', background: 'var(--surface)', borderTop: '1px solid var(--line)', display: 'flex', gap: 12, alignItems: 'center' }}>
            <input className="input" placeholder="Répondre…" />
            <button className="btn btn-primary"><Icon name="send" size={17} />Envoyer</button>
          </div>
        </div>
      </div>
    </>
  );
}

function MBubble({ side, children }: { side: 'in' | 'out'; children: React.ReactNode }) {
  const out = side === 'out';
  return (
    <div style={{ alignSelf: out ? 'flex-end' : 'flex-start', maxWidth: '70%', background: out ? 'var(--green)' : 'var(--surface)', color: out ? '#fff' : 'var(--ink)', border: out ? 'none' : '1px solid var(--line)', borderRadius: 14, padding: '11px 15px', fontSize: 14, lineHeight: 1.45, boxShadow: 'var(--shadow-sm)' }}>
      {children}
    </div>
  );
}
