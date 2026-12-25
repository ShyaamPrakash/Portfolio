const GLYPHS = '01/\\|<>[]{}()#%&@$?+=-:;.,*~^';

type Variant = 'stage' | 'credits' | 'contact' | 'bridge';

const CONFIG: Record<Variant, { seed: number; rows: number; cols: number; density: number }> = {
  stage: { seed: 0x51a7, rows: 60, cols: 156, density: .54 },
  credits: { seed: 0xc0de, rows: 58, cols: 156, density: .52 },
  contact: { seed: 0xc047, rows: 58, cols: 156, density: .56 },
  bridge: { seed: 0xb21d, rows: 24, cols: 156, density: .68 },
};

// A deterministic, server-safe bed of glyphs. The same seed always draws the
// same field, so hydration never produces mismatched text.
export function AsciiField({ variant, className }: { variant: Variant; className?: string }) {
  const { seed, rows, cols, density } = CONFIG[variant];
  let state = seed >>> 0;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  let text = '';
  for (let row = 0; row < rows; row++) {
    const rowDensity = density * (.72 + .28 * Math.sin(row * .52 + seed));
    let line = '';
    for (let col = 0; col < cols; col++) {
      line += next() > rowDensity ? ' ' : GLYPHS[Math.floor(next() * GLYPHS.length)];
    }
    text += row + 1 < rows ? `${line}\n` : line;
  }
  const lines = text.split('\n');
  // The bridge sits between two dark sections, so fade its rows directly. This
  // reads consistently even where CSS masks are unavailable or expensive.
  const content = variant === 'bridge'
    ? lines.map((line, index) => {
      const fade = Math.pow(Math.sin(Math.PI * (index + .5) / lines.length), 1.35);
      return <span key={index} style={{ opacity: Number(fade.toFixed(3)) }}>{line}</span>;
    })
    : text;
  return <div className={`ascii-field ascii-${variant}-field${className ? ` ${className}` : ''}`} aria-hidden="true">
    <pre>{content}</pre>
  </div>;
}
