'use client';

import { useEffect, useRef } from 'react';

type Point = [number, number];

type Particle = {
  sx: number;
  sy: number;
  mx: number;
  my: number;
  delay: number;
  tx: number;
  ty: number;
  cx: number;
  cy: number;
  orbitAngle: number;
  orbitRx: number;
  orbitRy: number;
  orbitSpin: number;
  orbitPhase: number;
  fromS: boolean;
  size: number;
  tone: number;
  seed: number;
};

const BLUE_PARTICLES = ['#376ce8', '#5c8df0', '#86adfa', '#c0d5ff'] as const;

const MARK_IN = 2200;
const MORPH_START = 3600;
const MORPH_TIME = 4200;
const MORPH_END = MORPH_START + MORPH_TIME;
const FADE_TIME = 820;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (value: number) => value < .5
  ? 4 * value * value * value
  : 1 - Math.pow(-2 * value + 2, 3) / 2;

function seededRandom(seed = 47031) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function NameSequence() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lockup = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = root.current;
    const title = heading.current;
    const lock = lockup.current;
    const markElement = mark.current;
    const canvas = surface.current;
    const context = canvas?.getContext('2d');
    const mask = document.createElement('canvas');
    const ink = mask.getContext('2d', { willReadFrequently: true });
    if (!stage || !title || !lock || !markElement || !canvas || !context || !ink) return;

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let particles: Particle[] = [];
    let frame = 0;
    let cancelled = false;
    let started = false;
    let startedAt = 0;
    let firstFrame = true;
    let lastWidth = 0;
    let lastHeight = 0;
    let width = 1;
    let height = 1;
    let ratio = 1;
    let markSize = 240;
    let centerX = 0;
    let centerY = 0;
    let solidAnnounced = false;

    const announceSolid = () => {
      stage.dataset.phase = 'solid';
      stage.dataset.ready = 'true';
      solidAnnounced = true;
    };

    const sampleMask = (data: Uint8ClampedArray, step: number, rng: () => number): Point[] => {
      const points: Point[] = [];
      const half = step / 2;
      for (let y = half; y < height; y += step) {
        for (let x = half; x < width; x += step) {
          const px = Math.min(width - 1, Math.max(0, Math.round(x + (rng() - .5) * step * .8)));
          const py = Math.min(height - 1, Math.max(0, Math.round(y + (rng() - .5) * step * .8)));
          if (data[(py * width + px) * 4 + 3] > 128) points.push([px, py]);
        }
      }
      return points;
    };

    const sampleDrawing = (draw: () => void, target: number, rng: () => number): Point[] => {
      const coarseStep = width < 600 ? 3 : 4;
      ink.clearRect(0, 0, width, height);
      draw();
      let data = ink.getImageData(0, 0, width, height).data;
      const coarse = sampleMask(data, coarseStep, () => .5).length;
      if (!coarse) return [];

      let step = coarseStep * Math.sqrt(coarse / target);
      step = Math.min(22, Math.max(1.15, step));
      ink.clearRect(0, 0, width, height);
      draw();
      data = ink.getImageData(0, 0, width, height).data;
      let points = sampleMask(data, step, rng);

      // One correction keeps the cloud dense enough on very light or very heavy faces.
      if (points.length > target * 1.45 || points.length < target * .58) {
        step = Math.min(24, Math.max(1, step * Math.sqrt(Math.max(1, points.length) / target)));
        ink.clearRect(0, 0, width, height);
        draw();
        data = ink.getImageData(0, 0, width, height).data;
        points = sampleMask(data, step, rng);
      }
      return points;
    };

    const buildParticles = () => {
      const style = getComputedStyle(title);
      width = Math.max(1, Math.round(stage.clientWidth));
      height = Math.max(1, Math.round(stage.clientHeight));
      if (!width || !height) return;
      ratio = Math.min(2.25, devicePixelRatio || 1, Math.sqrt(7200000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      mask.width = width;
      mask.height = height;
      ink.imageSmoothingEnabled = true;

      const lockWidth = lock.offsetWidth;
      const lockHeight = lock.offsetHeight;
      const lockLeft = (width - lockWidth) / 2;
      const lockTop = (height - lockHeight) / 2;
      centerX = lockLeft + title.offsetLeft + title.offsetWidth / 2;
      centerY = lockTop + title.offsetTop + title.offsetHeight / 2;

      const rng = seededRandom(47031);
      const small = width < 700;
      const target = small ? 2200 : width < 1100 ? 4000 : 5600;

      const drawName = () => {
        ink.textAlign = 'center';
        ink.textBaseline = 'middle';
        if ('letterSpacing' in ink) (ink as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = style.letterSpacing;
        ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        ink.fillStyle = '#fff';
        ink.fillText('SHYAAM P', centerX, centerY);
      };

      markSize = Math.min(340, Math.max(122, Math.min(width, height) * (small ? .38 : .37)));
      markElement.style.left = `${centerX}px`;
      markElement.style.top = `${centerY}px`;
      markElement.style.fontSize = `${markSize}px`;
      const drawMark = () => {
        ink.textAlign = 'center';
        ink.textBaseline = 'middle';
        if ('letterSpacing' in ink) (ink as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
        ink.font = `800 ${markSize}px ${style.fontFamily}`;
        ink.fillStyle = '#fff';
        ink.fillText('?', centerX, centerY);
      };

      const namePoints = sampleDrawing(drawName, target, rng);
      const markPoints = sampleDrawing(drawMark, Math.round(target * .7), rng);
      if (!namePoints.length || !markPoints.length) return;

      // Shuffle name samples so the particles leaving the question mark distribute across the whole name.
      for (let i = namePoints.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [namePoints[i], namePoints[j]] = [namePoints[j], namePoints[i]];
      }

      // Randomize the question-mark samples before assigning the four feeder
      // rails, so every corner contributes to the whole glyph.
      for (let i = markPoints.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [markPoints[i], markPoints[j]] = [markPoints[j], markPoints[i]];
      }
      particles = namePoints.map(([tx, ty], i): Particle => {
        const tone = Math.floor(rng() * BLUE_PARTICLES.length);
        const size = (small ? 1.08 : 1.3) + rng() * (small ? .86 : 1.02);
        const seed = rng();
        const [mxBase, myBase] = markPoints[i % markPoints.length];
        const mx = mxBase + (rng() - .5) * 2.4;
        const my = myBase + (rng() - .5) * 2.4;
        const rail = i % 4;
        const along = .08 + rng() * .84;
        const sx = rail === 0 || rail === 2 ? width * along : rail === 1 ? width * .975 : width * .025;
        const sy = rail === 1 || rail === 3 ? height * along : rail === 0 ? height * .025 : height * .975;
        const delay = 260 + along * 900 + rail * 110;
        const awayAngle = Math.atan2(my - centerY, mx - centerX) - .48 - rng() * .45;
        const reach = (Math.hypot(tx - centerX, ty - centerY) + Math.hypot(mx - centerX, my - centerY)) * .28 + 28;
        return {
          sx, sy, mx, my, delay, tx, ty,
          cx: centerX + Math.cos(awayAngle) * reach,
          cy: centerY + Math.sin(awayAngle) * reach * .8,
          orbitAngle: 0, orbitRx: 0, orbitRy: 0, orbitSpin: 0, orbitPhase: 0,
          fromS: true, size, tone, seed,
        };
      }).sort((a, b) => a.tone - b.tone);
    };

    const drawFrame = (now: number) => {
      frame = 0;
      if (cancelled) return;
      const elapsed = now - startedAt;
      const cornerPower = smoothstep(0, 520, elapsed) * (1 - smoothstep(1150, 1900, elapsed));
      stage.style.setProperty('--corner-power', cornerPower.toFixed(3));
      stage.style.setProperty('--mark-shadow', (1 - smoothstep(MORPH_START - 450, MORPH_START + 500, elapsed)).toFixed(3));
      const charge = smoothstep(260, 2650, elapsed);
      stage.style.setProperty('--mark-glow', `${10 + charge * 68}px`);
      stage.style.setProperty('--mark-ink', `${Math.round(charge * 72)}%`);
      const morph = clamp01((elapsed - MORPH_START) / MORPH_TIME);
      const eased = easeInOutCubic(morph);
      const fade = 1 - smoothstep(MORPH_END, MORPH_END + FADE_TIME, elapsed);
      const entering = elapsed < MORPH_START;

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);

      let currentTone: number | undefined;
      for (const particle of particles) {
        let x: number;
        let y: number;
        let alpha: number;

        if (entering) {
          const travel = smoothstep(particle.delay, particle.delay + 1120, elapsed);
          x = particle.sx + (particle.mx - particle.sx) * travel;
          y = particle.sy + (particle.my - particle.sy) * travel;
          const visible = smoothstep(particle.delay - 120, particle.delay + 160, elapsed);
          alpha = visible * (.35 + travel * .3 + particle.seed * .08);
        } else {
          const inv = 1 - eased;
          const settle = Math.sin(Math.PI * eased);
          const startX = particle.fromS ? particle.mx : particle.sx;
          const startY = particle.fromS ? particle.my : particle.sy;
          x = inv * inv * startX + 2 * inv * eased * particle.cx + eased * eased * particle.tx;
          y = inv * inv * startY + 2 * inv * eased * particle.cy + eased * eased * particle.ty;
          x += Math.sin(particle.seed * 31 + elapsed * .004) * settle * 2.2;
          y += Math.cos(particle.seed * 23 + elapsed * .0036) * settle * 2.2;
          const baseAlpha = .62;
          alpha = (baseAlpha + (1 - baseAlpha) * eased) * fade;
        }

        if (alpha <= .01) continue;
        if (particle.tone !== currentTone) {
          context.fillStyle = BLUE_PARTICLES[particle.tone];
          currentTone = particle.tone;
        }
        const size = Math.max(1, Math.round(particle.size * ratio));
        context.globalAlpha = Math.min(1, alpha);
        context.fillRect(Math.round(x * ratio - size / 2), Math.round(y * ratio - size / 2), size, size);
      }
      context.globalAlpha = 1;

      if (firstFrame) {
        firstFrame = false;
        stage.dataset.ready = 'true';
      }
      if (!solidAnnounced && elapsed >= MORPH_END) {
        announceSolid();
        firstFrame = false;
      }
      if (elapsed >= MORPH_END + FADE_TIME) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      frame = requestAnimationFrame(drawFrame);
    };

    const restart = () => {
      if (cancelled || preference.matches) return;
      if (frame) cancelAnimationFrame(frame);
      started = true;
      firstFrame = true;
      solidAnnounced = false;
      lastWidth = stage.clientWidth;
      lastHeight = stage.clientHeight;
      stage.dataset.phase = 'mark';
      buildParticles();
      startedAt = performance.now();
      frame = requestAnimationFrame(drawFrame);
    };

    const onPreference = () => {
      if (preference.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        announceSolid();
        return;
      }
      // Once solidified, the lockup stays static if motion is re-enabled later.
      if (!solidAnnounced) restart();
    };

    const onResize = () => {
      if (!started || cancelled || preference.matches) return;
      if (stage.dataset.phase === 'solid') return;
      const nextWidth = stage.clientWidth;
      const nextHeight = stage.clientHeight;
      if (Math.abs(nextWidth - lastWidth) < 48 && Math.abs(nextHeight - lastHeight) < 90) return;
      restart();
    };

    const observer = new ResizeObserver(onResize);
    observer.observe(stage);
    preference.addEventListener('change', onPreference);

    if (preference.matches) {
      announceSolid();
    } else {
      const waitForFonts = document.fonts?.ready ?? Promise.resolve();
      let began = false;
      const begin = () => {
        if (began || cancelled || preference.matches) return;
        began = true;
        restart();
      };
      Promise.race([
        waitForFonts.catch(() => undefined),
        new Promise(resolve => setTimeout(resolve, 1100)),
      ]).then(begin);
      waitForFonts.then(() => {
        if (!cancelled && began && startedAt && performance.now() - startedAt < 600 && stage.dataset.phase !== 'solid') restart();
      }).catch(() => undefined);
      // If the font promise resolved synchronously with an unavailable FontFaceSet, start anyway.
      if (!document.fonts) begin();
    }

    return () => {
      cancelled = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change', onPreference);
      stage.style.removeProperty('--corner-power');
      stage.style.removeProperty('--mark-shadow');
      stage.style.removeProperty('--mark-glow');
      stage.style.removeProperty('--mark-ink');
    };
  }, []);

  return <div ref={root} className="name-sequence" data-phase="mark">
    <canvas ref={surface} className="name-canvas" aria-hidden="true" />
    <span ref={mark} className="name-mark-fallback" aria-hidden="true">?</span>
    <div ref={lockup} className="name-lockup">
      <h1 ref={heading}>SHYAAM P</h1>
      <p className="name-role">Software Systems student</p>
    </div>
  </div>;
}
