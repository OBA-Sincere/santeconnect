'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { SyncBadge } from '@/components/ui/SyncBadge';

export interface ConnexionProConfig {
  roleLabel: string;
  rolePillCls: string;
  roleIcon: string;
  emailPlaceholder: string;
  redirectTo: string;
}

export function ConnexionPro({ cfg }: { cfg: ConnexionProConfig }) {
  const router = useRouter();
  const [email,    setEmail]    = useState('');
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
    router.push(cfg.redirectTo);
  }

  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      {/* Logo */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--green)', color: '#fff', display: 'grid', placeItems: 'center', marginBottom: 14, boxShadow: '0 4px 16px #1a7c4433' }}>
          <Icon name="pulse" size={26} sw={2} />
        </div>
        <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-.02em' }}>SantéConnect</div>
        <div className="muted" style={{ fontSize: 13.5, marginTop: 4 }}>Espace professionnel sécurisé</div>
      </div>

      {/* Carte */}
      <div className="card card-pad" style={{ boxShadow: 'var(--shadow-lg)', padding: '28px 28px 24px' }}>
        {/* Chips rôle + sync */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <span className={`pill ${cfg.rolePillCls}`} style={{ fontSize: 13 }}>
            <Icon name={cfg.roleIcon} size={14} sw={2.2} />
            {cfg.roleLabel}
          </span>
          <SyncBadge state="ok" />
        </div>

        {error && (
          <div style={{
            background: 'var(--red-soft, #fef2f2)',
            border: '1px solid var(--red, #C14B3B)',
            borderRadius: 10,
            padding: '10px 14px',
            marginBottom: 16,
            fontSize: 13.5,
            color: 'var(--red)',
            fontWeight: 600,
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label htmlFor="pro-email" style={{ display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
              Identifiant professionnel
            </label>
            <div className="field-icon">
              <Icon name="user" size={17} />
              <input
                id="pro-email"
                className="input"
                type="email"
                placeholder={cfg.emailPlaceholder}
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="pro-password" style={{ display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
              Mot de passe
            </label>
            <div className="field-icon">
              <Icon name="shield" size={17} />
              <input
                id="pro-password"
                className="input"
                type="password"
                placeholder="••••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            className="btn btn-primary btn-block"
            type="submit"
            disabled={loading}
            style={{ marginTop: 4, minHeight: 48, fontSize: 15, fontWeight: 700 }}
          >
            {loading
              ? <><span className="spin" style={{ display: 'inline-flex' }}><Icon name="sync" size={17} /></span>Connexion…</>
              : 'Se connecter'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0', color: 'var(--muted)', fontSize: 12.5 }}>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          ou
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button
          className="btn btn-outline btn-block"
          type="button"
          style={{ minHeight: 46, fontWeight: 600 }}
          onClick={() => {/* TODO: flux OTP SMS */}}
        >
          <Icon name="message" size={17} />
          Recevoir un code par SMS
        </button>
      </div>

      {/* Footer */}
      <p style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', marginTop: 20, lineHeight: 1.55, padding: '0 8px' }}>
        Accès réservé — les comptes sont créés par l&apos;administrateur de votre formation sanitaire (RBAC).
      </p>
    </div>
  );
}
