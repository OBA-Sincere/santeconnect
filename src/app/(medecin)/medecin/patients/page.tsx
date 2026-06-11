import Link from 'next/link';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

const CONSTANTES = [
  ['Tension',  '138 / 85', 'low'],
  ['Pouls',    '72 bpm',   ''   ],
  ['Poids',    '78 kg',    ''   ],
  ['Glycémie', '1,02 g/L', ''   ],
] as [string, string, string][];

const HISTORY = [
  ['12 mai', 'Contrôle tension'     ],
  ['03 avr', 'Téléconsult · douleur'],
  ['18 fév', 'Bilan annuel'         ],
];

export default function MDpe() {
  return (
    <>
      <WebHead title="Dossier Patient Électronique" sub="conforme HL7 FHIR R4" sync={<SyncBadge state="syncing" />} />
      <div className="web-body">
        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <Avatar name="Sinso Païder" size={54} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 17 }}>Sinso Païder Oba</div>
            <div className="muted" style={{ fontSize: 13 }}>34 ans · Groupe O+ · Brazzaville · ID #CG-10482</div>
          </div>
          <span className="pill pill-green">Patient suivi</span>
          <button className="btn btn-outline btn-sm"><Icon name="share" size={15} />Partager</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 18 }}>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 12 }}>Constantes</div>
            {CONSTANTES.map(([k, v, s], i) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <span className="muted" style={{ fontSize: 13.5 }}>{k}</span>
                <span className="tnum" style={{ fontWeight: 700, fontSize: 14.5, color: s === 'low' ? 'var(--amber)' : 'var(--ink)' }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 12 }}>Antécédents & allergies</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="pill pill-red"><Icon name="alert" size={13} />Allergie pénicilline</span>
              <span className="pill pill-line">HTA</span>
              <span className="pill pill-line">Tabac</span>
            </div>
          </div>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 12 }}>Historique des consultations</div>
            {HISTORY.map(([d, t], i) => (
              <div key={d} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '7px 0' }}>
                <span className="dot dot-ok" style={{ marginTop: 5 }} />
                <div><span className="tnum muted tiny">{d}</span><div style={{ fontSize: 13.5, fontWeight: 600 }}>{t}</div></div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <Link href="/medecin/teleconsult" className="btn btn-primary"><Icon name="video" size={17} />Démarrer téléconsultation</Link>
          <Link href="/medecin/ordonnances" className="btn btn-outline"><Icon name="pen" size={16} />Rédiger une ordonnance</Link>
          <button className="btn btn-outline"><Icon name="plus" size={16} />Ajouter une note</button>
        </div>
        <div style={{ background: 'var(--green-soft)', border: '1px dashed var(--green-soft-2)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'var(--green-700)' }}>
          Le DPE est la pièce centrale : il alimente la téléconsultation, l&apos;ordonnance et les rapports.
        </div>
      </div>
    </>
  );
}
