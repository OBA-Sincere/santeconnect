import Link from 'next/link';
import { WebHead } from '@/components/layouts/WebHead';
import { SyncBadge } from '@/components/ui/SyncBadge';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';

const CTRLS = ['mic', 'camera', 'share', 'message'];

export default function MTeleconsult() {
  return (
    <>
      <WebHead title="Téléconsultation" sub="Sinso P. · en direct" sync={<SyncBadge state="syncing" />} />
      <div className="web-body" style={{ padding: 0, display: 'flex', minHeight: 0 }}>
        {/* Vidéo */}
        <div style={{ flex: '1.4', background: '#101a16', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, position: 'relative', background: 'repeating-linear-gradient(45deg, #18241f, #18241f 16px, #1c2a24 16px, #1c2a24 32px)', display: 'grid', placeItems: 'center' }}>
            <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', alignItems: 'center', gap: 7, background: 'rgba(193,75,59,.92)', color: '#fff', borderRadius: 99, padding: '6px 12px', fontSize: 12.5, fontWeight: 700 }}>
              <span className="dot rec-live" style={{ background: '#fff', width: 8, height: 8 }} /> En direct · 12:03
            </div>
            <div style={{ position: 'absolute', top: 16, right: 16, width: 130, height: 92, borderRadius: 12, border: '2px solid rgba(255,255,255,.35)', background: 'rgba(255,255,255,.07)', display: 'grid', placeItems: 'center', color: 'rgba(255,255,255,.55)', fontSize: 11.5, fontWeight: 600 }}>vous (Dr.)</div>
            <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.5)' }}>
              <Avatar name="Sinso Païder" size={92} tone="rgba(255,255,255,.14)" />
              <div style={{ marginTop: 12, fontSize: 13, fontWeight: 600 }}>Sinso P. — flux vidéo</div>
            </div>
          </div>
          <div style={{ flex: '0 0 auto', padding: '16px', display: 'flex', justifyContent: 'center', gap: 12, background: '#0c1410' }}>
            {CTRLS.map(ic => (
              <button key={ic} style={{ width: 50, height: 50, borderRadius: 99, border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.92)', display: 'grid', placeItems: 'center' }}>
                <Icon name={ic} size={22} />
              </button>
            ))}
            <Link href="/medecin/agenda" style={{ width: 50, height: 50, borderRadius: 99, border: 'none', cursor: 'pointer', background: 'var(--red)', color: '#fff', display: 'grid', placeItems: 'center', textDecoration: 'none' }}>
              <Icon name="phone" size={22} />
            </Link>
          </div>
        </div>

        {/* Notes */}
        <div style={{ flex: '1', background: 'var(--surface)', padding: 22, display: 'flex', flexDirection: 'column', gap: 16, minWidth: 320 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Notes de consultation</div>
          <NoteField label="Motif" value="Suivi tension artérielle, contrôle." />
          <NoteField label="Observations" value="TA 138/85. Patient observant. Pas de douleur thoracique ce jour." rows={3} />
          <div>
            <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.4px' }}>Diagnostic</label>
            <div className="input" style={{ marginTop: 7, minHeight: 46, display: 'flex', alignItems: 'center', borderColor: 'var(--green-2)', background: 'var(--green-soft)', color: 'var(--green-700)', fontWeight: 600 }}>HTA stade 1 — à surveiller</div>
          </div>
          <Link href="/medecin/ordonnances" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 'auto', textDecoration: 'none', justifyContent: 'center' }}>
            Rédiger l&apos;ordonnance <Icon name="arrowr" size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}

function NoteField({ label, value, rows = 2 }: { label: string; value: string; rows?: number }) {
  return (
    <div>
      <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{label}</label>
      <div className="input" style={{ marginTop: 7, minHeight: rows * 22 + 20, color: 'var(--ink-2)', fontSize: 13.5, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>{value}</div>
    </div>
  );
}
