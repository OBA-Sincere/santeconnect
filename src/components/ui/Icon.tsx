/* Dictionnaire d'icônes style Lucide (trait léger, currentColor) */
import React from 'react';

const ICONS: Record<string, string> = {
  home:      'M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  calendar:  'M3 5.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M8 2v4 M16 2v4 M3 9.5h18',
  message:   'M21 14a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z',
  file:      'M14 2v6h6 |M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M9 13h6 M9 17h6',
  user:      'M20 21a8 8 0 0 0-16 0 |C12 11 r4',
  users:     'M16 21v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M22 21v-1a4 4 0 0 0-3-3.87 M16 3.5a4 4 0 0 1 0 7.7 |C9 7 r4',
  video:     'M16 7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2zM16 10l6-4v12l-6-4z',
  mic:       'M12 18v4 M8 22h8 M5 10v1a7 7 0 0 0 14 0v-1 M9 2h6v12a3 3 0 0 1-6 0z',
  micoff:    'M2 2l20 20 M9 9v2a3 3 0 0 0 4.2 2.8 M15 9.3V5a3 3 0 0 0-5.7-1.3 M5 10v1a7 7 0 0 0 10.7 6 M12 18v4 M8 22h8',
  camera:    'M14.5 5l-1.5-2h-2L9.5 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z |C12 13 r3.2',
  phone:     'M21 16.4v2.6a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.2 2 2 0 0 1 3.1 1h2.6a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L6.6 10.5a16 16 0 0 0 6 6l1.1-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z',
  share:     'M16 6l-4-4-4 4 M12 2v13 |M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7',
  search:    'M21 21l-4.2-4.2 |C11 11 r7.5',
  pill:      'M10.5 20.5 20 11a5 5 0 0 0-7-7l-9.5 9.5a5 5 0 0 0 7 7z M8.5 8.5l7 7',
  package:   'M21 8v8a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8z M3.3 7 12 12l8.7-5 M12 22V12',
  truck:     'M14 17V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1 M9 18h5 M19 18h1a1 1 0 0 0 1-1v-3.3a1 1 0 0 0-.2-.6l-3-3.7a1 1 0 0 0-.8-.4H14 |C6.5 18 r2 |C17.5 18 r2',
  alert:     'M10.3 4 2.3 18A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0z M12 9v4 M12 17h.01',
  alertc:    'M12 8v4 M12 16h.01 |C12 12 r9.5',
  check:     'M20 6 9 17l-5-5',
  checkc:    'M9 11l3 3 8-8 M21 12a9 9 0 1 1-5.2-8.2',
  chevr:     'M9 6l6 6-6 6',
  chevl:     'M15 6l-6 6 6 6',
  chevd:     'M6 9l6 6 6-6',
  plus:      'M12 5v14 M5 12h14',
  x:         'M18 6 6 18 M6 6l12 12',
  sync:      'M21 12a9 9 0 0 1-9 9 9.7 9.7 0 0 1-6.7-2.7L3 16 M3 12a9 9 0 0 1 9-9 9.7 9.7 0 0 1 6.7 2.7L21 8 M21 3v5h-5 M3 21v-5h5',
  wifioff:   'M2 2l20 20 M8.5 16.4a5 5 0 0 1 7 0 M5 12.9a10 10 0 0 1 3-2 M19 12.9a10 10 0 0-4.5-2.6 M2 8.8a16 16 0 0 1 4.7-2.9 M22 8.8a16 16 0 0-7.5-3.7 M12 20h.01',
  bell:      'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9 M10.3 21a2 2 0 0 0 3.4 0',
  shield:    'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  chart:     'M3 3v18h18 M7 15v3 M12 9v9 M17 5v13',
  pin:       'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z |C12 10 r3',
  download:  'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  pen:       'M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  filter:    'M22 3H2l8 9.5V19l4 2v-8.5z',
  send:      'M22 2 11 13 M22 2l-7 20-4-9-9-4z',
  more:      'M5 12h.01 M12 12h.01 M19 12h.01',
  globe:     'M2 12h20 M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z |C12 12 r10',
  hospital:  'M3 21h18 M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M12 7v5 M9.5 9.5h5',
  pulse:     'M22 12h-4l-3 8L9 4l-3 8H2',
  clock:     'M12 7v5l3 2 |C12 12 r9.5',
  list:      'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
  grid:      'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  stock:     'M3 3v18h18 M7 14l3-3 3 3 4-5 M7 14v4 M10 11v7 M13 14v4 M17 9v9',
  logout:    'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
  plug:      'M12 22v-5 M9 7V2 M15 7V2 M7 7h10v3a5 5 0 0 1-10 0z',
  star:      'M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8-4.2-4.1 5.8-.8z',
  flag:      'M4 22V4 M4 4h13l-2 4 2 4H4',
  building:  'M3 21h18 M5 21V7l7-4 7 4v14 M9 9h.01 M15 9h.01 M9 13h.01 M15 13h.01 M9 17h6',
  arrowr:    'M5 12h14 M13 6l6 6-6 6',
  refresh:   'M3 12a9 9 0 0 1 9-9 9.7 9.7 0 0 1 6.7 2.7L21 8 M21 3v5h-5',
};

export interface IconProps {
  name?: string;
  size?: number;
  sw?: number;
  color?: string;
  style?: React.CSSProperties;
  className?: string;
}

export function Icon({ name = 'alertc', size = 20, sw = 1.7, color, style, className }: IconProps) {
  const raw = ICONS[name] ?? ICONS.alertc;
  const segs = raw.split('|');
  const els: React.ReactNode[] = [];

  segs.forEach((seg, i) => {
    seg = seg.trim();
    if (!seg) return;
    if (seg[0] === 'C') {
      const m = seg.match(/^C([\d.]+)\s+([\d.]+)\s+r([\d.]+)/);
      if (m) els.push(<circle key={i} cx={m[1]} cy={m[2]} r={m[3]} />);
    } else {
      els.push(<path key={i} d={seg} />);
    }
  });

  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color ?? 'currentColor'} strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round"
      style={style} className={className} aria-hidden="true"
    >
      {els}
    </svg>
  );
}
