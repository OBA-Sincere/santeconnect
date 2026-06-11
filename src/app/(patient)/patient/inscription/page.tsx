'use client';

import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

export default function PInscription() {
  const router = useRouter();
  return (
    <>
      {/* Header avec bouton retour */}
      <div style={{ paddingTop: 44, background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
          <button className="btn btn-ghost btn-sm" style={{ minHeight: 38, width: 38, padding: 0 }} onClick={() => router.push('/patient/bienvenue')}>
            <Icon name="chevl" size={20} />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>Inscription</div>
            <div className="muted tiny" style={{ marginTop: 1 }}>Ces informations nous aident à mieux vous servir</div>
          </div>
        </div>
      </div>

      <div className="app-scroll" style={{ padding: '18px 20px 100px', display: 'flex', flexDirection: 'column', gap: 17 }}>
        <Field label="Nom complet *">
          <input className="input" placeholder="Prénom et nom" />
        </Field>
        <Field label="Date de naissance">
          <div className="field-icon">
            <Icon name="calendar" size={18} />
            <input className="input" placeholder="jj / mm / aaaa" />
          </div>
        </Field>
        <Field label="Genre">
          <div className="input" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--muted-2)', cursor: 'pointer' }}>
            <span>Sélectionner</span>
            <Icon name="chevd" size={17} color="var(--muted)" />
          </div>
        </Field>
        <Field label="Ville">
          <div className="field-icon">
            <Icon name="pin" size={18} color="var(--or)" />
            <input className="input" placeholder="Votre ville (ex. Brazzaville)" />
          </div>
        </Field>
        <Field label="Région / Département">
          <div className="input" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--muted-2)', cursor: 'pointer' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Choisir — Brazzaville, Pointe-Noire, Niari…</span>
            <Icon name="chevd" size={17} color="var(--muted)" />
          </div>
        </Field>
      </div>

      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, padding: '12px 20px 24px', background: 'linear-gradient(transparent, var(--bg) 30%)' }}>
        <button className="btn btn-primary btn-lg btn-block" onClick={() => router.push('/patient/accueil')}>
          Continuer <Icon name="arrowr" size={18} />
        </button>
        <div className="muted tiny" style={{ textAlign: 'center', marginTop: 12 }}>
          Déjà un compte ?{' '}
          <button onClick={() => router.push('/patient/connexion')} style={{ border: 'none', background: 'none', color: 'var(--green-700)', fontWeight: 700, cursor: 'pointer', fontSize: 'inherit', fontFamily: 'inherit' }}>
            Se connecter
          </button>
        </div>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', display: 'block', marginBottom: 8 }}>{label}</label>
      {children}
    </div>
  );
}
