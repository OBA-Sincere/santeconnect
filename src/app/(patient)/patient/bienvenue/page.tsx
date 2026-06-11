'use client';

import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

export default function PBienvenue() {
  const router = useRouter();
  return (
    <div className="app-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--green)', color: '#fff', padding: '52px 28px 38px', textAlign: 'center', borderRadius: '0 0 30px 30px', position: 'relative' }}>
        <button onClick={() => router.push('/patient/onboarding')} style={{ position: 'absolute', top: 50, left: 16, width: 38, height: 38, borderRadius: 11, border: 'none', background: 'rgba(255,255,255,.16)', color: '#fff', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
          <Icon name="chevl" size={20} />
        </button>
        <div style={{ width: 70, height: 70, borderRadius: 22, background: 'rgba(255,255,255,.16)', margin: '8px auto 16px', display: 'grid', placeItems: 'center', border: '1px solid rgba(255,255,255,.25)' }}>
          <Icon name="pulse" size={34} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-.6px' }}>SantéConnect</div>
        <div style={{ fontSize: 13.5, opacity: .88, marginTop: 8, lineHeight: 1.5, maxWidth: 250, marginLeft: 'auto', marginRight: 'auto' }}>
          Consultez un médecin depuis chez vous, en quelques minutes
        </div>
        <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 18 }}>
          <span style={{ width: 22, height: 7, borderRadius: 99, background: 'rgba(255,255,255,.55)' }} />
          <span style={{ width: 22, height: 7, borderRadius: 99, background: 'rgba(255,255,255,.55)' }} />
          <span style={{ width: 30, height: 7, borderRadius: 99, background: '#fff' }} />
        </div>
      </div>

      <div style={{ padding: '30px 22px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-.4px' }}>Commençons&nbsp;!</div>
        <div className="muted" style={{ fontSize: 13.5, marginTop: 6 }}>Créez votre compte ou connectez-vous</div>
      </div>

      <div style={{ marginTop: 'auto', padding: '26px 22px 30px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        <button className="btn btn-primary btn-lg btn-block" onClick={() => router.push('/patient/inscription')}>
          Créer un compte <Icon name="arrowr" size={18} />
        </button>
        <button className="btn btn-outline btn-lg btn-block" onClick={() => router.push('/patient/connexion')}>
          J&apos;ai déjà un compte
        </button>
        <button className="btn btn-outline btn-lg btn-block" style={{ color: 'var(--or-deep)', borderColor: 'var(--or-soft)' }} onClick={() => router.push('/patient/espace-pro')}>
          <Icon name="building" size={17} />Espace professionnel
        </button>
      </div>
    </div>
  );
}
