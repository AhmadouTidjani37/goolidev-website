import { memo } from 'react';

export type Mood = 'idle' | 'happy' | 'talk' | 'think';

type Props = {
  /** Direction du regard, de -1 à 1 sur chaque axe */
  lookX: number;
  lookY: number;
  blink: boolean;
  mood: Mood;
  /** Ouverture de la bouche pendant la parole, de 0 à 1 */
  mouth: number;
  wave: boolean;
  className?: string;
};

const GLOBE =
  'M200 86L141.7 114.1M200 86L169 117.2M200 86L200 118M200 86L231 117.2M200 86L258.3 114.1M141.7 114.1L169 117.2M169 117.2L200 118M200 118L231 117.2M231 117.2L258.3 114.1M106.1 146.8L124.4 148.5M124.4 148.5L159.4 149.6M159.4 149.6L200 150M200 150L240.6 149.6M240.6 149.6L275.6 148.5M275.6 148.5L293.9 146.8M141.7 114.1L106.1 146.8M141.7 114.1L124.4 148.5M141.7 114.1L159.4 149.6M169 117.2L124.4 148.5M169 117.2L159.4 149.6M169 117.2L200 150M200 118L159.4 149.6M200 118L200 150M200 118L240.6 149.6M231 117.2L200 150M231 117.2L240.6 149.6M231 117.2L275.6 148.5M258.3 114.1L240.6 149.6M258.3 114.1L275.6 148.5M258.3 114.1L293.9 146.8';
const NODES = [
  [200, 86], [141.7, 114.1], [169, 117.2], [200, 118], [231, 117.2], [258.3, 114.1], [106.1, 146.8],
  [124.4, 148.5], [159.4, 149.6], [200, 150], [240.6, 149.6], [275.6, 148.5], [293.9, 146.8],
];

function Arm({ x, y, angle, len = 58, className = '' }: { x: number; y: number; angle: number; len?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className} style={{ transform: `rotate(${angle}deg)`, transition: 'transform .5s cubic-bezier(.34,1.56,.64,1)' }}>
        <rect x={-13} y={-6} width={26} height={len} rx={13} fill="url(#g-arm)" />
        <circle cx={0} cy={len + 6} r={19} fill="url(#g-shell)" stroke="#cfdbe8" strokeWidth={1.5} />
      </g>
    </g>
  );
}

/** Gooli dessinée en SVG : regard qui suit, clignements, sourire, bouche qui parle. */
export const GooliBot = memo(function GooliBot({ lookX, lookY, blink, mood, mouth, wave, className = '' }: Props) {
  const ex = lookX * 9;
  const ey = lookY * 6;
  const tilt = lookX * 5;
  const happy = mood === 'happy';
  const think = mood === 'think';
  const open = mood === 'talk' ? 4 + mouth * 14 : 0;

  return (
    <svg viewBox="0 0 400 480" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="g-shell" cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" /><stop offset=".65" stopColor="#eef3f9" /><stop offset="1" stopColor="#c9d6e5" />
        </radialGradient>
        <radialGradient id="g-body" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#2d9be0" /><stop offset=".6" stopColor="#0E7DC2" /><stop offset="1" stopColor="#0A5C94" />
        </radialGradient>
        <linearGradient id="g-arm" x1="0" x2="1"><stop offset="0" stopColor="#2d9be0" /><stop offset="1" stopColor="#0A5C94" /></linearGradient>
        <linearGradient id="g-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1d36" /><stop offset="1" stopColor="#071226" /></linearGradient>
        <linearGradient id="g-eye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bff0ff" /><stop offset="1" stopColor="#38BDF8" /></linearGradient>
        <radialGradient id="g-jet" cx="50%" cy="0%" r="100%">
          <stop offset="0" stopColor="#e0f7ff" /><stop offset=".35" stopColor="#38BDF8" stopOpacity=".9" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <filter id="g-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="g-head"><circle cx="200" cy="190" r="104" /></clipPath>
        <clipPath id="g-visorclip"><rect x="132" y="168" width="136" height="84" rx="42" /></clipPath>
      </defs>

      {/* propulseur */}
      <g className="gooli-jet">
        <ellipse cx="200" cy="410" rx="30" ry="40" fill="url(#g-jet)" opacity=".85" />
        <path d="M184 384 q16 44 32 0 z" fill="url(#g-jet)" />
      </g>

      {/* corps */}
      <path d="M138 300 q0 -42 62 -42 q62 0 62 42 q0 52 -36 82 q-26 14 -52 0 q-36 -30 -36 -82 z" fill="url(#g-body)" />
      <path d="M152 296 q8 -26 48 -26" stroke="#fff" strokeOpacity=".35" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="200" cy="318" r="17" fill="#071226" />
      <circle cx="200" cy="318" r="10" fill="#38BDF8" filter="url(#g-glow)" className="gooli-core" />
      <rect x="188" y="372" width="24" height="12" rx="5" fill="#0A5C94" />

      <Arm x={132} y={300} angle={think ? 150 : 32} len={think ? 70 : 58} />

      {/* tête : légère inclinaison vers le curseur */}
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '200px 250px', transition: 'transform .25s ease-out' }}>
        <line x1="200" y1="88" x2="200" y2="52" stroke="#9fb3c8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="200" cy="46" r="10" fill="#38BDF8" filter="url(#g-glow)" className="gooli-antenna" />
        <rect x="84" y="170" width="22" height="46" rx="11" fill="url(#g-arm)" />
        <rect x="294" y="170" width="22" height="46" rx="11" fill="url(#g-arm)" />
        <circle cx="200" cy="190" r="104" fill="url(#g-shell)" stroke="#c3d1e1" strokeWidth="2" />
        <path d={GLOBE} stroke="#E5383B" strokeWidth="2.4" strokeLinecap="round" clipPath="url(#g-head)" />
        <g fill="#E5383B" clipPath="url(#g-head)">
          {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={3.6} />)}
        </g>

        {/* visière, yeux et bouche */}
        <rect x="132" y="168" width="136" height="84" rx="42" fill="url(#g-visor)" />
        <g clipPath="url(#g-visorclip)">
          <g style={{ transform: `translate(${ex}px, ${ey}px)`, transition: 'transform .12s ease-out' }}>
            {happy ? (
              <g filter="url(#g-glow)" stroke="url(#g-eye)" strokeWidth="9" fill="none" strokeLinecap="round">
                <path d="M163 208 q15 -20 30 0" />
                <path d="M207 208 q15 -20 30 0" />
              </g>
            ) : (
              <g style={{ transform: `scaleY(${blink ? 0.08 : 1})`, transformOrigin: '200px 204px', transition: 'transform .07s' }} filter="url(#g-glow)">
                <rect x="165" y="188" width="24" height="32" rx="12" fill="url(#g-eye)" />
                <rect x="211" y="188" width="24" height="32" rx="12" fill="url(#g-eye)" />
                <circle cx="172" cy="196" r="4" fill="#fff" opacity=".9" />
                <circle cx="218" cy="196" r="4" fill="#fff" opacity=".9" />
              </g>
            )}
          </g>
          {/* bouche : sourire au repos, s'ouvre quand Gooli parle */}
          {open > 0 ? (
            <ellipse cx={200 + ex * 0.4} cy={236} rx={11} ry={open / 2} fill="#38BDF8" filter="url(#g-glow)" opacity=".95" />
          ) : (
            <path
              d={think ? 'M190 238 h20' : `M186 233 q14 ${happy ? 12 : 8} 28 0`}
              transform={`translate(${ex * 0.4} 0)`}
              stroke="#38BDF8"
              strokeWidth="4.5"
              fill="none"
              strokeLinecap="round"
              filter="url(#g-glow)"
            />
          )}
        </g>
        <path d="M150 182 q30 -10 60 -6" stroke="#fff" strokeOpacity=".2" strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="150" cy="262" rx="12" ry="6" fill="#E5383B" opacity={happy ? 0.32 : 0.16} />
        <ellipse cx="250" cy="262" rx="12" ry="6" fill="#E5383B" opacity={happy ? 0.32 : 0.16} />
      </g>

      {/* bras droit : fait coucou */}
      <Arm x={262} y={296} angle={wave ? -128 : -30} len={wave ? 84 : 58} className={wave ? 'gooli-wave' : ''} />
    </svg>
  );
});
