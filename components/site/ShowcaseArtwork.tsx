import { useId } from 'react';
import type { ShowcaseProject } from '@/lib/projects/showcase';
import { ProjectArtwork } from './ProjectArtwork';

// A voice-room illustration for MeowMic: one shared mic, two participants,
// and the live waveform between them. Avoids presenting an invented app logo.
function MeowMicArt({ prefix }: { prefix: string }) {
  return <svg aria-hidden="true" className="editorial-art marvel-svg art-meowmic" viewBox="0 0 640 580">
    <defs>
      <radialGradient id={`${prefix}-glow`}>
        <stop stopColor="#658cff" stopOpacity=".28" /><stop offset="1" stopColor="#658cff" stopOpacity="0" />
      </radialGradient>
      <filter id={`${prefix}-shadow`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="30" stdDeviation="26" floodColor="#020817" floodOpacity=".6" />
      </filter>
    </defs>

    <circle cx="320" cy="286" r="256" fill={`url(#${prefix}-glow)`} />

    <g className="icon-detail" fill="none" stroke="#83a6ff" opacity=".42">
      <circle cx="320" cy="286" r="244" strokeDasharray="2 13" />
      <path d="M110 326A224 224 0 0 1 232 92" strokeWidth="3" strokeLinecap="round" />
      <path d="M406 484A224 224 0 0 0 548 280" strokeWidth="3" strokeLinecap="round" />
      <circle cx="232" cy="92" r="7" fill="#83a6ff" stroke="none" />
      <circle cx="548" cy="280" r="7" fill="#83a6ff" stroke="none" />
    </g>

    <g className="icon-detail" fill="#101a2d" stroke="#9bb7ff" strokeWidth="3" filter={`url(#${prefix}-shadow)`}>
      <circle cx="177" cy="276" r="54" />
      <path d="M92 435Q96 356 177 356Q258 356 262 435Z" />
      <circle cx="463" cy="276" r="54" />
      <path d="M378 435Q382 356 463 356Q544 356 548 435Z" />
    </g>

    <g className="icon-accent" fill="none" stroke="#dce7ff" strokeLinecap="round" strokeLinejoin="round">
      <rect x="280" y="177" width="80" height="139" rx="40" fill="#142a58" strokeWidth="7" />
      <path d="M295 249v-39m16 59v-79m17 79v-56m17 34v-20" strokeWidth="7" />
      <path d="M256 278a64 64 0 0 0 128 0M320 342v38m-36 0h72" strokeWidth="8" />
      <path d="M235 218q-28 61 0 122M405 218q28 61 0 122" stroke="#789dff" strokeWidth="4" opacity=".8" />
    </g>

    <g fill="#a9c2ff">
      <circle cx="116" cy="292" r="4" /><circle cx="146" cy="230" r="2.6" opacity=".7" />
      <circle cx="104" cy="368" r="3" opacity=".65" /><circle cx="516" cy="114" r="4" />
      <circle cx="556" cy="156" r="2.6" opacity=".6" /><circle cx="536" cy="508" r="3" opacity=".7" />
    </g>
  </svg>;
}

// The live Meridian identity is typographic. The art carries its wordmark and
// academic tracker orbit rather than suggesting that it is a compass app.
function MeridianArt({ prefix }: { prefix: string }) {
  return <svg aria-hidden="true" className="editorial-art marvel-svg art-meridian" viewBox="0 0 640 580">
    <defs>
      <linearGradient id={`${prefix}-tile`} x2="85%" y2="95%">
        <stop stopColor="#ffffff" /><stop offset=".55" stopColor="#eef5ff" /><stop offset="1" stopColor="#d7e6fb" />
      </linearGradient>
      <linearGradient id={`${prefix}-card`} x2="90%" y2="100%">
        <stop stopColor="#123268" /><stop offset="1" stopColor="#0a1c3d" />
      </linearGradient>
      <radialGradient id={`${prefix}-glow`}>
        <stop stopColor="#4d8ef0" stopOpacity=".32" /><stop offset="1" stopColor="#4d8ef0" stopOpacity="0" />
      </radialGradient>
      <filter id={`${prefix}-shadow`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="30" stdDeviation="26" floodColor="#020a1c" floodOpacity=".6" />
      </filter>
    </defs>

    <circle cx="320" cy="290" r="258" fill={`url(#${prefix}-glow)`} />

    <g className="icon-detail" fill="none" stroke="#5c93e6" opacity=".32">
      <circle cx="320" cy="290" r="252" strokeDasharray="2 14" />
      <ellipse cx="320" cy="290" rx="282" ry="112" transform="rotate(-24 320 290)" strokeDasharray="3 11" />
      <ellipse cx="320" cy="290" rx="270" ry="104" transform="rotate(30 320 290)" strokeDasharray="2 12" />
    </g>

    <g className="icon-detail" transform="rotate(6 512 104)">
      <rect x="442" y="66" width="140" height="74" rx="18" fill={`url(#${prefix}-card)`} stroke="#4f84d8" strokeWidth="2.5" />
      <circle cx="470" cy="102" r="14" fill="#2a5ca8" />
      <path d="M463 102l5 5 9-11" fill="none" stroke="#eaf3ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="494" y="90" width="68" height="9" rx="4.5" fill="#9dc0f5" />
      <rect x="494" y="107" width="44" height="8" rx="4" fill="#4272b8" />
    </g>
    <g className="icon-detail" transform="rotate(-5 106 430)">
      <rect x="36" y="396" width="144" height="70" rx="18" fill={`url(#${prefix}-card)`} stroke="#4f84d8" strokeWidth="2.5" />
      <rect x="54" y="416" width="52" height="10" rx="5" fill="#9dc0f5" />
      <rect x="54" y="434" width="82" height="8" rx="4" fill="#4272b8" />
      <rect x="144" y="414" width="22" height="22" rx="6" fill="#3f7fd8" />
      <path d="M149 425l4 4 7-8" fill="none" stroke="#f4f8ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    <g transform="rotate(4 320 286)" filter={`url(#${prefix}-shadow)`}>
      <rect x="151" y="176" width="338" height="220" rx="54" fill="#041026" opacity=".55" />
      <rect x="160" y="164" width="320" height="220" rx="46" fill={`url(#${prefix}-tile)`} />
      <rect x="161" y="165" width="318" height="218" rx="45" fill="none" stroke="#c8dbef" strokeWidth="2" />
      <text x="320" y="282" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="47" letterSpacing="-2" fill="#142347">Meridian<tspan fill="#356cf3">.</tspan></text>
      <text x="320" y="321" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="500" fontSize="12" letterSpacing=".5" fill="#65728d">Everything academic, in its place.</text>
    </g>

    <g className="icon-detail" fill="none" strokeLinecap="round">
      <ellipse cx="320" cy="286" rx="232" ry="74" transform="rotate(-26 320 286)" stroke="#7da6ce" strokeWidth="2.5" strokeDasharray="1 9" opacity=".85" />
      <ellipse cx="320" cy="286" rx="214" ry="66" transform="rotate(35 320 286)" stroke="#4f84d8" strokeWidth="2.5" opacity=".55" />
    </g>
    <g>
      <circle cx="143" cy="182" r="18" fill="#0b2148" stroke="#7da6ce" strokeWidth="3" />
      <circle cx="143" cy="182" r="6" fill="#b9d6f2" />
      <circle cx="563" cy="376" r="22" fill="#0a1f44" stroke="#7da6ce" strokeWidth="3" />
      <path d="M553 376l7 7 13-16" fill="none" stroke="#f4f8ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="544" cy="128" r="9" fill="#7da6ce" />
      <circle cx="102" cy="424" r="8" fill="#5c93e6" />
    </g>
    <g fill="#d9e9ff">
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
