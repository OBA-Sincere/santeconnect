import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

const ACTORS = [
  {
    id: 'patient',
    name: 'Patient',
    surface: 'Application mobile',
    icon: 'user',
    tone: 'var(--green)',
    desc: 'Consulte, prend RDV, reçoit ses ordonnances numériques.',
    href: '/patient/onboarding',
  },
  {
    id: 'medecin',
    name: 'Médecin / Spécialiste',
    surface: 'Tableau de bord web',
    icon: 'pulse',
    tone: 'var(--green-2)',
    desc: 'DPE, téléconsultation, ordonnance numérique signée.',
    href: '/medecin/agenda',
  },
  {
    id: 'pharmacien',
    name: 'Pharmacien',
    surface: 'Tableau de bord web',
    icon: 'package',
    tone: 'var(--or-deep)',
    desc: 'Stocks temps réel, validation, traçabilité, CAMEC.',
    href: '/pharmacien/stocks',
  },
  {
    id: 'admin',
    name: 'Admin & Supervision',
    surface: 'Tableau de bord web',
    icon: 'shield',
    tone: '#5B7C9B',
    desc: 'Comptes & droits (RBAC), supervision nationale.',
    href: '/admin/utilisateurs',
  },
];

const MODULE_TELEMEDICINE = [
  'Dossier Patient Électronique (DPE)',
  'Téléconsultation vidéo sécurisée',
  'Ordonnance numérique signée',
  'Rendez-vous & messagerie',
];

const MODULE_STOCKS = [
  'Suivi temps réel (quantité, lot, péremption)',
  'Alertes de rupture paramétrables',
  'Traçabilité des mouvements',
  'Commande automatique CAMEC',
];

const BRIDGE = [
  { ic: 'pen',     t: 'Médecin signe',     s: 'ordonnance'    },
  { ic: 'checkc',  t: 'Pharmacien valide', s: '& dispense'    },
  { ic: 'package', t: 'Stock',             s: 'décrémenté'    },
  { ic: 'alert',   t: 'Seuil atteint',     s: 'alerte rupture'},
  { ic: 'truck',   t: 'Commande CAMEC',    s: 'auto + suivi'  },
];

export default function Home() {
  return (
    <div className="stage">
      {/* Top bar */}
      <div className="topbar">
        <span className="brandmark">
          <span className="dot"><Icon name="pulse" size={16} /></span>
          SantéConnect
        </span>
        <span className="crumb" style={{ marginLeft: 'auto' }}>Prototype hi-fi · maquette cliquable</span>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div className="lpage fade-up">
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6 }}>
            <span style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--green)', color: '#fff', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow)' }}>
              <Icon name="pulse" size={26} />
            </span>
            <div>
              <h1 style={{ margin: 0, fontSize: 30, fontWeight: 800, letterSpacing: '-.6px' }}>SantéConnect</h1>
              <div className="muted" style={{ fontSize: 14, marginTop: 2 }}>Télémédecine + gestion des stocks · République du Congo</div>
            </div>
          </div>
          <p style={{ color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.6, maxWidth: 720, margin: '18px 0 30px' }}>
            Plateforme intégrée pour les formations sanitaires — cas de l&apos;Hôpital de Référence du District de Talangaï, Brazzaville.
            Pensée <b>offline-first</b> pour une connectivité 3G/4G instable. Choisissez un acteur pour parcourir son interface.
          </p>

          {/* Actor cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 40 }}>
            {ACTORS.map(a => (
              <Link key={a.id} href={a.href} className="actor-card" style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ width: 46, height: 46, borderRadius: 13, background: a.tone, color: '#fff', display: 'grid', placeItems: 'center' }}>
                    <Icon name={a.icon} size={23} />
                  </span>
                  <span className="pill pill-ghost">{a.surface}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 16.5, marginTop: 16, color: 'var(--ink)' }}>{a.name}</div>
                <div className="muted" style={{ fontSize: 13, marginTop: 5, lineHeight: 1.5 }}>{a.desc}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, color: 'var(--green-700)', fontWeight: 600, fontSize: 13.5 }}>
                  Ouvrir l&apos;interface <Icon name="arrowr" size={16} />
                </div>
              </Link>
            ))}
          </div>

          {/* Two modules */}
          <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.6px', color: 'var(--muted)', marginBottom: 14 }}>Deux modules à parts égales</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 34 }}>
            <ModuleCard tone="green" icon="video" title="Télémédecine" items={MODULE_TELEMEDICINE} />
            <ModuleCard tone="or" icon="package" title="Gestion des stocks" items={MODULE_STOCKS} />
          </div>

          {/* Bridge */}
          <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.6px', color: 'var(--muted)', marginBottom: 14 }}>Le pont entre les modules</div>
          <div className="card card-pad" style={{ display: 'flex', alignItems: 'stretch', gap: 6, overflowX: 'auto', marginBottom: 8 }}>
            {BRIDGE.map((b, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'stretch', gap: 6 }}>
                <div style={{ flex: 1, minWidth: 120, textAlign: 'center', padding: '6px 4px' }}>
                  <span style={{ width: 42, height: 42, borderRadius: 12, background: i === 3 ? 'var(--red-soft)' : 'var(--green-soft)', color: i === 3 ? 'var(--red-2)' : 'var(--green-700)', display: 'grid', placeItems: 'center', margin: '0 auto 9px' }}>
                    <Icon name={b.ic} size={20} />
                  </span>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{b.t}</div>
                  <div className="muted tiny">{b.s}</div>
                </div>
                {i < BRIDGE.length - 1 && (
                  <div style={{ display: 'grid', placeItems: 'center', color: 'var(--muted-2)' }}>
                    <Icon name="chevr" size={18} />
                  </div>
                )}
              </span>
            ))}
          </div>
          <div className="muted tiny" style={{ padding: '0 4px' }}>
            Une ordonnance met automatiquement à jour le stock, qui peut déclencher une commande — c&apos;est l&apos;intérêt de l&apos;intégration.
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ tone, icon, title, items }: { tone: string; icon: string; title: string; items: string[] }) {
  const or = tone === 'or';
  return (
    <div className="card card-pad">
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
        <span style={{ width: 40, height: 40, borderRadius: 11, background: or ? 'var(--or-soft)' : 'var(--green-soft)', color: or ? '#6b4e12' : 'var(--green-700)', display: 'grid', placeItems: 'center' }}>
          <Icon name={icon} size={21} />
        </span>
        <span style={{ fontWeight: 700, fontSize: 16 }}>{title}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {items.map(it => (
          <div key={it} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
            <span className="dot" style={{ background: or ? 'var(--or)' : 'var(--green)', marginTop: 6 }} />
            <span style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>{it}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
