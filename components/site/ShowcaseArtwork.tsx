import { useId } from 'react';
import type { ShowcaseProject } from '@/lib/projects/showcase';
import { ProjectArtwork } from './ProjectArtwork';

function MeowMicArt({ prefix }: { prefix: string }) {
  return <svg aria-hidden="true" className="editorial-art marvel-svg art-meowmic" viewBox="0 0 640 580">
    <defs>
      <linearGradient id={`${prefix}-face`} x2="86%" y2="92%">
        <stop stopColor="#fff0cb" /><stop offset=".28" stopColor="#ffbd6b" />
        <stop offset=".68" stopColor="#bd6624" /><stop offset="1" stopColor="#ffd18a" />
      </linearGradient>
      <linearGradient id={`${prefix}-side`} x2="28%" y2="100%">
        <stop stopColor="#5e3114" /><stop offset=".52" stopColor="#c2702b" /><stop offset="1" stopColor="#3e1e0b" />
      </linearGradient>
      <linearGradient id={`${prefix}-steel`} x2="100%" y2="30%">
        <stop stopColor="#66758f" /><stop offset=".24" stopColor="#dbe6f7" />
        <stop offset=".52" stopColor="#ffffff" /><stop offset=".78" stopColor="#c6d4e8" /><stop offset="1" stopColor="#71819a" />
      </linearGradient>
      <linearGradient id={`${prefix}-grille`} x2="100%" y2="100%">
        <stop stopColor="#1a0d06" /><stop offset=".55" stopColor="#42220d" /><stop offset="1" stopColor="#140a05" />
      </linearGradient>
    </defs>

    <g fill="none" stroke="#ffbd6b" opacity=".32">
      <circle cx="320" cy="286" r="242" strokeDasharray="2 13" />
      <path d="M98 326A224 224 0 0 1 256 88" strokeWidth="3" strokeLinecap="round" />
      <path d="M386 498A224 224 0 0 0 548 288" strokeWidth="3" strokeLinecap="round" />
      <circle cx="548" cy="288" r="7" fill="#ffbd6b" stroke="none" />
      <circle cx="256" cy="88" r="6" fill="#ffbd6b" stroke="none" />
    </g>

    <g opacity=".9">
      <path d="M84 112H174Q198 112 198 136V158Q198 182 174 182H138L116 204L120 182H84Q60 182 60 158V136Q60 112 84 112Z"
        fill="#1b140e" stroke="#ffcf89" strokeWidth="2.5" />
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={82 + i * 14} y={146 - [18, 30, 12, 24, 34, 16][i] / 2} width="6" height={[18, 30, 12, 24, 34, 16][i]} rx="3" fill={i === 4 ? '#ffbd6b' : '#f5d9ad'} />)}
      <path d="M480 380H556Q578 380 578 402V420Q578 442 556 442H530L508 462L512 442H480Q458 442 458 420V402Q458 380 480 380Z"
        fill="#1b140e" stroke="#ffcf89" strokeWidth="2.5" />
      <path d="M484 410H552M484 424H530" stroke="#ffcf89" strokeWidth="4" strokeLinecap="round" />
      <circle cx="548" cy="424" r="6" fill="#ffbd6b" stroke="none" />
    </g>

    <g transform="rotate(-8 320 300)">
      <g fill="none" strokeLinecap="round">
        <path d="M211 306C211 444 429 444 429 306" stroke="#4c2711" strokeWidth="46" />
        <path d="M211 306C211 444 429 444 429 306" stroke={`url(#${prefix}-steel)`} strokeWidth="34" />
        <path d="M220 322C230 416 410 416 420 322" stroke="#ffffff" strokeWidth="4" opacity=".6" />
        <path d="M320 401V478" stroke="#4c2711" strokeWidth="46" />
        <path d="M320 401V478" stroke={`url(#${prefix}-steel)`} strokeWidth="34" />
      </g>
      <rect x="188" y="476" width="264" height="58" rx="29" fill="#3a1c0b" stroke="#ffd08a" strokeWidth="3" />
      <rect x="188" y="470" width="264" height="58" rx="29" fill={`url(#${prefix}-face)`} stroke="#ffe7b4" strokeWidth="2.5" />
      <path d="M222 486H418" stroke="#fff6df" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <rect x="280" y="512" width="80" height="8" rx="4" fill="#7e431b" opacity=".7" />

      <g>
        <path d="M242 176L207 68L340 109Z" fill="#3d200f" stroke="#ffd18a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M250 166L225 92L322 121Z" fill={`url(#${prefix}-face)`} />
        <path d="M262 158L247 110L305 127Z" fill="#ff8976" opacity=".85" />
        <path d="M398 176L433 68L300 109Z" fill="#3d200f" stroke="#ffd18a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M390 166L415 92L318 121Z" fill={`url(#${prefix}-face)`} />
        <path d="M378 158L393 110L335 127Z" fill="#ff8976" opacity=".85" />
      </g>

      <rect x="240" y="150" width="160" height="268" rx="80" fill="#3c1e0d" stroke="#ffd696" strokeWidth="3" />
      <rect x="234" y="142" width="160" height="268" rx="80" fill={`url(#${prefix}-face)`} stroke="#fff0cc" strokeWidth="2.5" />
      <path d="M262 196C262 164 286 150 310 152" fill="none" stroke="#fff8e8" strokeWidth="7" strokeLinecap="round" opacity=".75" />
      <rect x="262" y="192" width="104" height="186" rx="52" fill={`url(#${prefix}-grille)`} stroke="#ffd590" strokeWidth="2.5" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${281 + (i % 2) * 3} ${215 + i * 14}H${357 - (i % 2) * 3}`} stroke="#c9924b" strokeWidth="3.5" strokeLinecap="round" opacity={.45 + (i % 3) * .12} />)}
      <g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const heights = [34, 68, 102, 54, 88, 118, 44];
          const height = heights[i];
          return <rect key={i} x={280 + i * 10.5} y={340 - height / 2} width="6.5" height={height} rx="3.25"
            fill={i === 5 ? '#fff3d0' : i % 2 ? '#ffbd6b' : '#e09345'} />;
        })}
      </g>
      <circle cx="314" cy="426" r="7" fill="#5b2d14" stroke="#ffd590" strokeWidth="2.5" />
      <circle cx="254" cy="322" r="15" fill={`url(#${prefix}-steel)`} stroke="#fce6c1" strokeWidth="2" />
      <circle cx="386" cy="322" r="15" fill={`url(#${prefix}-steel)`} stroke="#fce6c1" strokeWidth="2" />
    </g>

    <g fill="#ffcf89">
      <circle cx="126" cy="282" r="4" /><circle cx="156" cy="246" r="2.5" opacity=".65" />
      <circle cx="112" cy="360" r="3" opacity=".7" /><circle cx="496" cy="108" r="4" />
      <circle cx="540" cy="146" r="2.5" opacity=".6" /><circle cx="510" cy="512" r="3" opacity=".7" />
    </g>
  </svg>;
}

function MeridianArt({ prefix }: { prefix: string }) {
  const ticks = Array.from({ length: 48 }, (_, i) => {
    const angle = i * Math.PI * 2 / 48;
    const inner = i % 4 === 0 ? 116 : 123;
    return { x1: 354 + Math.cos(angle) * inner, y1: 294 + Math.sin(angle) * inner, x2: 354 + Math.cos(angle) * 134, y2: 294 + Math.sin(angle) * 134 };
  });
  return <svg aria-hidden="true" className="editorial-art marvel-svg art-meridian" viewBox="0 0 640 580">
    <defs>
      <linearGradient id={`${prefix}-face`} x2="85%" y2="90%">
        <stop stopColor="#dcfff9" /><stop offset=".26" stopColor="#63ddca" />
        <stop offset=".67" stopColor="#126061" /><stop offset="1" stopColor="#0b3438" />
      </linearGradient>
      <linearGradient id={`${prefix}-side`} x2="22%" y2="100%">
        <stop stopColor="#0b3538" /><stop offset=".5" stopColor="#1c7c76" /><stop offset="1" stopColor="#072326" />
      </linearGradient>
      <linearGradient id={`${prefix}-gold`} x2="100%" y2="40%">
        <stop stopColor="#bd8f3f" /><stop offset=".26" stopColor="#ffe7a8" />
        <stop offset=".52" stopColor="#fff9e8" /><stop offset=".78" stopColor="#f2cf87" /><stop offset="1" stopColor="#b98738" />
      </linearGradient>
      <clipPath id={`${prefix}-globe`}><circle cx="354" cy="294" r="132" /></clipPath>
    </defs>

    <g fill="none" stroke="#67dfcb" opacity=".34">
      <ellipse cx="320" cy="290" rx="278" ry="116" transform="rotate(-23 320 290)" strokeDasharray="3 10" />
      <ellipse cx="320" cy="290" rx="268" ry="108" transform="rotate(28 320 290)" strokeDasharray="2 12" />
      <circle cx="320" cy="290" r="248" strokeDasharray="2 15" />
    </g>

    <g transform="rotate(-7 320 288)">
      <rect x="122" y="132" width="374" height="322" rx="30" fill="#071f22" stroke="#0c4042" strokeWidth="3" transform="translate(12 16)" />
      <rect x="122" y="132" width="374" height="322" rx="30" fill="#0c3032" stroke="#7de9d8" strokeWidth="2.5" />
      <rect x="146" y="158" width="132" height="22" rx="11" fill={`url(#${prefix}-gold)`} />
      <rect x="146" y="204" width="150" height="10" rx="5" fill="#70d9c9" opacity=".65" />
      <path d="M146 232H470M250 232V426M354 232V426" stroke="#3d918b" strokeWidth="2" />
      {Array.from({ length: 5 }, (_, row) => [0, 1, 2].map(col => <g key={`${row}-${col}`}>
        <rect x={162 + col * 108} y={250 + row * 34} width="76" height="14" rx="7" fill="#5bc8ba" opacity={.25 + ((row + col) % 3) * .16} />
        <circle cx={162 + col * 108 + 82} cy={257 + row * 34} r="6" fill="none" stroke="#efcf8b" strokeWidth="2" />
        {((row + col) % 3 === 0) && <path d={`M${162 + col * 108 + 78} ${257 + row * 34}l3 3 6-7`} fill="none" stroke="#efcf8b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
      </g>))}
    </g>

    <g>
      <circle cx="354" cy="294" r="144" fill="#06191c" stroke="#67dfcb" strokeWidth="2.5" opacity=".95" />
      {ticks.map((tick, i) => <path key={i} d={`M${tick.x1} ${tick.y1}L${tick.x2} ${tick.y2}`} stroke={i % 4 === 0 ? '#f2d18d' : '#70dacb'} strokeWidth={i % 4 === 0 ? 3 : 1.6} opacity={i % 4 === 0 ? .95 : .55} />)}
      <circle cx="354" cy="294" r="134" fill={`url(#${prefix}-face)`} stroke="#c9fff7" strokeWidth="2.5" />
      <g clipPath={`url(#${prefix}-globe})`} fill="none">
        <path d="M222 246H486M216 294H492M224 342H484M262 214Q354 246 446 214M238 382Q354 346 470 382" stroke="#d9fff9" strokeWidth="2.5" opacity=".7" />
        <ellipse cx="354" cy="294" rx="48" ry="132" stroke="#e8fff9" strokeWidth="2.5" opacity=".75" />
        <ellipse cx="354" cy="294" rx="94" ry="132" stroke="#e8fff9" strokeWidth="2" opacity=".55" />
        <path d="M354 162V426" stroke="#f4d28c" strokeWidth="2" opacity=".8" />
        <path d="M222 294H486" stroke="#f4d28c" strokeWidth="2" opacity=".8" />
      </g>
      <path d="M354 196L386 294L354 374L322 294Z" fill="#f2d18d" stroke="#fff5d6" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M354 196L386 294H354Z" fill="#fff3d0" />
      <path d="M354 196L322 294H354Z" fill="#0c3538" stroke="#f2d18d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M354 374L322 294H386Z" fill="#0b2d30" stroke="#f2d18d" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="354" cy="294" r="19" fill="#0a292c" stroke="#fff1c9" strokeWidth="4" />
      <circle cx="354" cy="294" r="6" fill="#f4d28c" />
    </g>

    <g fill="none" strokeLinecap="round">
      <ellipse cx="354" cy="294" rx="226" ry="72" transform="rotate(-26 354 294)" stroke="#f2d18d" strokeWidth="2.5" strokeDasharray="1 9" opacity=".9" />
      <ellipse cx="354" cy="294" rx="204" ry="64" transform="rotate(35 354 294)" stroke="#78e3d3" strokeWidth="2.5" opacity=".55" />
    </g>
    <g>
      <circle cx="157" cy="194" r="18" fill="#0b3033" stroke="#f2d18d" strokeWidth="3" />
      <circle cx="157" cy="194" r="6" fill="#f2d18d" />
      <circle cx="548" cy="366" r="22" fill="#0a2c2f" stroke="#7de9d8" strokeWidth="3" />
      <path d="M538 366l7 7 13-16" fill="none" stroke="#fff1c9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="530" cy="128" r="10" fill="#f2d18d" />
      <circle cx="122" cy="422" r="9" fill="#7de9d8" />
    </g>

    <g fill="#d9fff9">
      <circle cx="92" cy="255" r="3.5" /><circle cx="590" cy="260" r="4" opacity=".8" />
      <circle cx="554" cy="486" r="3" opacity=".65" /><circle cx="84" cy="120" r="2.5" opacity=".6" />
    </g>
  </svg>;
}

export function ShowcaseArtwork({ item }: { item: ShowcaseProject }) {
  const prefix = useId();
  if (item.art === 'meowmic') return <MeowMicArt prefix={prefix} />;
  if (item.art === 'meridian') return <MeridianArt prefix={prefix} />;
  if (item.project) return <ProjectArtwork project={item.project} />;
  return <div className="generic-project-art marvel-fallback" aria-hidden="true"><span>SP</span></div>;
}
