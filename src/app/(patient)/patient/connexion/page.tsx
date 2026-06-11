'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

export default function PConnexion() {
  const router = useRouter();
  const [phone,    setPhone]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    // TODO: authentification réelle
    await new Promise(r => setTimeout(r, 400));
    setLoading(false);
    router.push('/patient/accueil');
  }

  return (
    <div className="app-scroll" style={{ display: 'flex', flexDirection: 'column', padding: '52px 22px 26px' }}>
      <div style={{ textAlign: 'center', marginBottom: 22 }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.5px' }}>Santé<span style={{ color: 'var(--green)' }}>Connect</span></div>
        <div className="muted" style={{ fontSize: 13, marginTop: 4, fontWeight: 600 }}>Votre santé, notre priorité</div>
      </div>

      <div className="card card-pad" style={{ padding: '26px 20px' }}>
        <div style={{ width: 58, height: 58, borderRadius: 99, background: 'var(--green-soft)', display: 'grid', placeItems: 'center', margin: '0 auto 14px', border: '1px solid var(--green-soft-2)' }}>
          <Icon name="shield" size={26} color="var(--green-700)" />
        </div>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 19, fontWeight: 700 }}>Se connecter</div>
          <div className="muted tiny" style={{ marginTop: 4 }}>Avec votre numéro et mot de passe</div>
        </div>

        {error && (
          <div style={{
            background: 'var(--red-soft, #fef2f2)',
            border: '1px solid var(--red, #C14B3B)',
            borderRadius: 10,
            padding: '10px 14px',
            marginBottom: 14,
            fontSize: 13,
            color: 'var(--red)',
            fontWeight: 600,
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', display: 'block', marginBottom: 8 }}>Numéro de téléphone</label>
          <div style={{ display: 'flex', gap: 9, marginBottom: 16 }}>
            <div className="input tnum" style={{ width: 92, flex: '0 0 auto', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
              <span className="avatar" style={{ width: 20, height: 20, background: 'var(--or)', fontSize: 8, color: '#4a3408' }}>CG</span>+242
            </div>
            <input
              className="input tnum"
              style={{ flex: 1 }}
              placeholder="06 123 45 67"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
          </div>

          <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', display: 'block', marginBottom: 8 }}>Mot de passe</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ marginBottom: 18 }}
            required
          />

          <button
            className="btn btn-primary btn-lg btn-block"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0' }}>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          <span className="muted tiny">ou</span>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button className="btn btn-outline btn-lg btn-block" type="button" onClick={() => router.push('/patient/accueil')}>
          <Icon name="message" size={17} />Recevoir un code par SMS
        </button>
      </div>

      <div className="muted tiny" style={{ textAlign: 'center', margin: '18px 0' }}>
        Pas encore de compte ?{' '}
        <button onClick={() => router.push('/patient/inscription')} style={{ border: 'none', background: 'none', color: 'var(--green-700)', fontWeight: 700, cursor: 'pointer', fontSize: 'inherit', fontFamily: 'inherit' }}>
          S&apos;inscrire
        </button>
      </div>

      <button className="btn btn-outline btn-lg btn-block" style={{ color: 'var(--or-deep)', borderColor: 'var(--or-soft)' }} onClick={() => router.push('/patient/espace-pro')}>
        <Icon name="building" size={17} />Espace professionnel
      </button>
    </div>
  );
}
