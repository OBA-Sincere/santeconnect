import Link from 'next/link';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Stat } from '@/components/ui/Stat';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';
import { getRdvFile, getMedecinStats } from '@/services/rdvService';

export default async function MAgenda() {
  const [file, stats] = await Promise.all([
    getRdvFile(),
    getMedecinStats(),
  ]);

  return (
    <>
      <WebHead title="Bonjour, Dr. Mabiala" sub="HRD Talangaï" sync={<SyncBadge state="ok" />} />
      <div className="web-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          <Stat value={stats.rdvToday}           label="RDV aujourd'hui"       accent="green" />
          <Stat value={stats.teleconsultActive}  label="En téléconsult"                       />
          <Stat value={stats.unreadMessages}     label="Messages non lus"                     />
          <Stat value={stats.pendingOrdonnances} label="Ordonnance en attente" accent="or"    />
        </div>
        <div className="card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', fontWeight: 700, fontSize: 15 }}>File d&apos;attente</div>
          {file.length === 0 && (
            <div className="muted" style={{ padding: '28px 20px', textAlign: 'center' }}>Aucun rendez-vous aujourd&apos;hui.</div>
          )}
          {file.map((f, i) => (
            <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 20px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <span className="tnum" style={{ fontWeight: 700, fontSize: 15, width: 48, color: 'var(--ink-2)' }}>{f.time}</span>
              <Avatar name={f.patientName} size={38} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{f.patientName}</div>
                <div className="muted tiny">{f.reason}</div>
              </div>
              <span className={`pill ${f.mode === 'vidéo' ? 'pill-green' : 'pill-line'}`}>
                {f.mode === 'vidéo' && <Icon name="video" size={13} />}{f.mode}
              </span>
              <span className={`dot dot-${f.severity === 'low' ? 'amber' : 'ok'}`} />
              <Link href="/medecin/teleconsult" className="btn btn-primary btn-sm">Ouvrir</Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
