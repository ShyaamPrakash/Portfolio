import { useId } from 'react';
import type { Project } from '@/lib/projects/types';
import { ProjectCover, projectCoverVariants } from './ProjectCover';

export function projectMotif(project: Project) {
  switch (project.github_repo_id) {
    case 1478730355: return 'market';
    case 1458433471: return 'ledger';
    case 1261963863: return 'house';
    default: return 'generic';
  }
}

function MarketBag({ prefix }: { prefix: string }) {
  return <g transform="rotate(-10 320 305)">
    <g fill="none" strokeLinecap="round">
      <path d="M272 227V127C272 32 443 32 443 127V224" stroke="#091737" strokeWidth="26" />
      <path d="M272 227V127C272 32 443 32 443 127V224" stroke={`url(#${prefix}-market-steel)`} strokeWidth="17" />
    </g>
    <path d="M156 212L250 177L503 217L468 267Z" fill="#07173b" stroke="#799cf5" strokeWidth="3" />
    <path d="M456 249L503 217L545 479L469 533L424 457Z" fill={`url(#${prefix}-market-side)`} stroke="#809fff" strokeWidth="2" />
    <path d="M503 217L498 460L469 533L456 249Z" fill="#081a52" opacity=".85" />
    <path d="M498 460L545 479M498 460L472 516" stroke="#487bff" strokeWidth="2" fill="none" />
    <path d="M155 212L457 248L469 533L102 487Z" fill={`url(#${prefix}-market-face)`} stroke="#bdd3ff" strokeWidth="3" strokeLinejoin="round" />
    <path d="M160 222L448 256L460 522L113 480Z" stroke="#d0dfff" strokeWidth="1.6" strokeDasharray="4 5" opacity=".7" fill="none" />
    <path d="M157 213L456 249L457 275L151 236Z" fill="#e0edff" opacity=".15" />
    <path d="M105 485L159 443L157 217L115 476ZM468 531L403 500L457 256Z" fill="#081b62" opacity=".32" />
    <g transform="matrix(1 .125 -.05 1 226 276)">
      <path fill="#f8fbff" fillRule="evenodd" d="M0 0H86C159 0 163 68 124 84C176 99 165 178 92 178H0ZM46 36V70H80C111 70 111 36 80 36ZM46 104V142H87C119 142 119 104 87 104Z" />
      <path d="M-15 69H66L38 94H-17Z" fill="#5084fc" />
    </g>
    <g className="icon-detail">
      {[197, 395].map(x => <circle key={x} cx={x} cy={x === 197 ? 249 : 273} r="16" fill="#071639" stroke={`url(#${prefix}-market-steel)`} strokeWidth="6" />)}
      <path d="M197 248V161C197 38 395 57 395 180V273" fill="none" stroke="#111e43" strokeWidth="25" />
      <path d="M197 248V161C197 38 395 57 395 180V273" fill="none" stroke={`url(#${prefix}-market-steel)`} strokeWidth="19" />
      <path d="M191 236V153C191 44 389 50 389 176V263" fill="none" stroke="white" strokeWidth="2" opacity=".85" />
    </g>
    <g className="icon-accent">
      <path d="M397 177Q485 119 485 260" fill="none" stroke="#cddeff" strokeWidth="5" />
      <g transform="rotate(23 483 248)">
        <path d="M431 292L467 243H500L536 292V416H431Z" fill="#0c1c46" stroke="#bcd5ff" strokeWidth="3" />
        <path d="M431 280L470 237H497L536 280V406H431Z" fill={`url(#${prefix}-market-steel)`} />
        <circle cx="483" cy="262" r="8" fill="#06143e" />
        <path d="M477 232Q469 260 483 262" fill="none" stroke="#e1ebff" strokeWidth="4" />
        <path d="M459 325L483 301L507 325V357H490V337H476V357H459Z" fill="#133379" />
        <path d="M448 382H518" stroke="#536990" strokeWidth="5" strokeDasharray="3 2 7 4" />
      </g>
    </g>
  </g>;
}

function ReceiptPrinter({ prefix }: { prefix: string }) {
  return <g transform="rotate(9 320 300)">
    <g className="icon-detail">
      <path d="M182 301V76L202 88L223 76L244 88L265 76L286 88L307 76L328 88L349 76L370 88L391 76L412 88L434 76V301Z"
        fill={`url(#${prefix}-ledger-steel)`} stroke="#d3dfef" strokeWidth="2" />
      <g fill="#25344b">
        <path d="M214 118H274L267 129H255Q261 134 262 142H275L268 152H262Q260 172 235 176L265 207H246L213 171V164H229Q244 164 246 152H212L219 142H246Q242 130 231 130H207Z" />
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x="302" y={121 + 19 * i} width={i % 2 ? 65 : 100} height="7" rx="2" />)}
        {Array.from({ length: 37 }, (_, i) => <rect key={i} x={209 + i * 5.3} y="225" width={i % 4 ? 2 : 4} height="39" />)}
      </g>
    </g>
    <path d="M170 274L465 274Q492 274 507 305L557 442V491Q557 526 520 526H126Q88 526 88 492V448L134 303Q143 274 170 274Z"
      fill={`url(#${prefix}-ledger-side)`} stroke="#fed6ad" strokeWidth="3" />
    <path d="M134 305Q141 274 174 274H467Q495 274 505 305L553 434Q561 468 519 468H124Q83 467 92 434Z"
      fill={`url(#${prefix}-ledger-face)`} stroke="#bac9df" strokeWidth="3" />
    <path d="M173 293H468M113 481H534" stroke="#16202f" strokeWidth="12" strokeLinecap="round" />
    <path d="M174 290H467M125 477H523" stroke="#9ab0d0" strokeWidth="2" />
    <path d="M168 322H469L494 443H134Z" fill="#101724" stroke="#91a4bf" strokeWidth="3" />
    <g className="icon-accent">
      {[0, 1, 2].map(row => <g key={row} transform={`translate(${177 - row * 9} ${333 + row * 36}) scale(${1 + row * .065} 1)`}>
        {[0, 1, 2, 3, 4].map(col => <g key={col} transform={`translate(${col * 57} 0)`}>
          <rect width="46" height="28" rx="6" y="3" fill="#25334a" />
          <rect width="46" height="23" rx="5" fill={col === 4 ? '#789bcc' : `url(#${prefix}-ledger-steel)`} />
          <path d="M18 11H28" stroke="#344763" strokeWidth="3" />
        </g>)}
      </g>)}
    </g>
    <circle cx="516" cy="501" r="6" fill="#b9d3f5" />
    <path d="M130 502H217" stroke="#91a5c1" strokeDasharray="4 6" strokeWidth="10" />
  </g>;
}

function PredictionHouse({ prefix }: { prefix: string }) {
  return <g>
    <g stroke="#a8cdda" strokeWidth="2" strokeLinejoin="round">
      <path d="M94 412L338 323L554 390L309 503Z" fill={`url(#${prefix}-house-side)`} />
      <path d="M114 407V235L250 105L376 249V472Z" fill={`url(#${prefix}-house-face)`} />
      <path d="M376 249L526 205V409L376 472Z" fill={`url(#${prefix}-house-side)`} />
      <path d="M196 427V283L286 299V450Z" fill="#111d29" />
      <path d="M210 429V303L273 313V445Z" fill="#304d64" />
      <circle cx="258" cy="376" r="4" fill="#c8e3f5" />
      <path d="M402 284L503 250V359L402 397Z" fill="#203a4d" />
      <path d="M453 267V378M402 340L503 304" fill="none" />
      <path d="M146 259L168 263V357L146 353ZM313 284L346 290V391L313 385Z" fill="#192e40" />
      <circle cx="250" cy="219" r="27" fill="#1c3140" />
      <path d="M223 219H277M250 192V246" />
      <g className="icon-detail">
        <path d="M248 89L414 61L557 216L380 264Z" fill={`url(#${prefix}-house-side)`} />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${258 + 14 * i} ${89 - i * 2.4}l132 ${169 - i * 1.9}`} opacity=".5" />)}
        <path d="M84 251L248 89L399 258L376 277L248 128L106 270Z" fill={`url(#${prefix}-house-steel)`} />
      </g>
    </g>
    <g className="icon-accent">
      <path d="M63 503L184 466L296 487L459 393L569 259" fill="none" stroke="#132634" strokeWidth="22" />
      <path className="price-line" pathLength="1" d="M63 503L184 466L296 487L459 393L569 259" fill="none" stroke="#9ec9ea" strokeWidth="9" />
      <path d="M513 268L576 251L570 315" fill="none" stroke="#9ec9ea" strokeLinejoin="round" strokeWidth="10" />
      {[[63,503],[184,466],[296,487],[459,393]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="12" stroke="#94bddc" strokeWidth="6" fill="#102735" />)}
    </g>
  </g>;
}

export function ProjectArtwork({ project }: { project: Project }) {
  const prefix = useId();
  const motif = projectMotif(project);
  if (motif === 'generic') {
    return <div className="generic-project-art"><ProjectCover project={project} variant={projectCoverVariants([project])[0]} /></div>;
  }
  const [light, mid, dark, shadow] = {
    market: ['#d7e5f7', '#6685b4', '#253f6a', '#111b2b'],
    ledger: ['#d7dee9', '#8a9bb5', '#35455e', '#141b27'],
    house: ['#cfdfed', '#719baa', '#294b60', '#112332'],
  }[motif];

  return <svg aria-hidden="true" className={`editorial-art art-${motif}`} viewBox="0 0 640 580">
    <defs>
      <linearGradient id={`${prefix}-${motif}-face`} x2="90%" y2="90%">
        <stop stopColor={light} /><stop offset=".24" stopColor={mid} /><stop offset=".68" stopColor={dark} /><stop offset="1" stopColor={mid} />
      </linearGradient>
      <linearGradient id={`${prefix}-${motif}-side`} x2="35%" y2="100%">
        <stop stopColor={dark} /><stop offset=".5" stopColor={shadow} /><stop offset="1" stopColor={dark} />
      </linearGradient>
      <linearGradient id={`${prefix}-${motif}-steel`} x2="100%" y2="40%">
        <stop stopColor={mid} /><stop offset=".24" stopColor={light} /><stop offset=".5" stopColor="#fff" />
        <stop offset=".76" stopColor={light} /><stop offset="1" stopColor={mid} />
      </linearGradient>
    </defs>
    {motif === 'market' ? <MarketBag prefix={prefix} /> : motif === 'ledger' ? <ReceiptPrinter prefix={prefix} /> : <PredictionHouse prefix={prefix} />}
  </svg>;
}
