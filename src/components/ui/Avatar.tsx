export interface AvatarProps {
  name?: string;
  size?: number;
  tone?: string;
}

const PALETTE = ['#1F7A5A', '#2F8D68', '#D39A2B', '#B07F22', '#5B7C9B', '#8A6D3B', '#6B7A71'];

export function Avatar({ name = '?', size = 38, tone }: AvatarProps) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997;
  const bg = tone ?? PALETTE[h % PALETTE.length];

  return (
    <span
      className="avatar"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  );
}
