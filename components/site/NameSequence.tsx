'use client';

import { useEffect, useRef } from 'react';

type Point = [number, number];

type Particle = {
  sx: number;
  sy: number;
  mx: number;
  my: number;
  gx: number;
  gy: number;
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
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = root.current;
    const title = heading.current;
    const lock = lockup.current;
    const canvas = surface.current;
    const context = canvas?.getContext('2d');
    const mask = document.createElement('canvas');
    const ink = mask.getContext('2d', { willReadFrequently: true });
    if (!stage || !title || !lock || !canvas || !context || !ink) return;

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
      const drawMark = () => {
        ink.textAlign = 'center';
        ink.textBaseline = 'middle';
        if ('letterSpacing' in ink) (ink as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
        ink.font = `800 ${markSize}px ${style.fontFamily}`;
        ink.fillStyle = '#fff';
        ink.fillText('?', centerX, centerY);
      };

      const namePoints = sampleDrawing(drawName, target, rng);
      const markPoints = sampleDrawing(drawMark, Math.round(target * .3), rng);
      if (!namePoints.length) return;

      // Shuffle name samples so the particles leaving the question mark distribute across the whole name.
      for (let i = namePoints.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [namePoints[i], namePoints[j]] = [namePoints[j], namePoints[i]];
      }

      const markCount = Math.min(markPoints.length, namePoints.length);
      const minRadius = Math.min(width, height);
      particles = namePoints.map(([tx, ty], i): Particle => {
        const tone = Math.floor(rng() * BLUE_PARTICLES.length);
        const size = (small ? 1.08 : 1.3) + rng() * (small ? .86 : 1.02);
        const seed = rng();
        if (i < markCount) {
          const [mxBase, myBase] = markPoints[i];
          const mx = mxBase + (rng() - .5) * 2;
          const my = myBase + (rng() - .5) * 2;
          const corner = i % 4;
          const sx = (corner === 0 || corner === 3 ? 0 : width) + (rng() - .5) * width * .035;
          const sy = (corner < 2 ? 0 : height) + (rng() - .5) * height * .035;
          const dx = mx - sx;
          const dy = my - sy;
          const bend = (corner % 2 ? 1 : -1) * (.08 + rng() * .08);
          const gx = (sx + mx) * .5 - dy * bend;
          const gy = (sy + my) * .5 + dx * bend;
          const awayAngle = Math.atan2(my - centerY, mx - centerX) - .55 - rng() * .55;
          const reach = (Math.hypot(tx - centerX, ty - centerY) + Math.hypot(sx - centerX, sy - centerY)) * .32 + 34;
          return {
            sx, sy, mx, my, gx, gy, tx, ty,
            cx: centerX + Math.cos(awayAngle) * reach,
            cy: centerY + Math.sin(awayAngle) * reach * .8,
            orbitAngle: 0, orbitRx: 0, orbitRy: 0, orbitSpin: 0, orbitPhase: 0,
            fromS: true, size, tone, seed,
          };
        }
        const angle = i * 2.3999632297 + (rng() - .5) * .7;
        const spread = .72 + rng() * .56;
        const orbitRx = Math.max(minRadius * (small ? .27 : .27), markSize * .95) * (1.05 + spread);
        const orbitRy = Math.min(height * .43, orbitRx * (.74 + rng() * .25));
        const orbitSpin = (rng() < .5 ? -1 : 1) * (.55 + rng() * .75);
        const orbitPhase = rng() * Math.PI * 2;
        const baseAngle = angle + orbitSpin * MORPH_START * .00038;
        const sx = centerX + Math.cos(baseAngle) * orbitRx;
        const sy = centerY + Math.sin(baseAngle) * orbitRy;
        const swirlAngle = baseAngle + orbitSpin * (.55 + rng() * .45) * Math.PI * .86;
        const reach = (orbitRx + orbitRy) * .32 + Math.hypot(tx - centerX, ty - centerY) * .18;
        return {
          sx, sy, mx: sx, my: sy, gx: sx, gy: sy, tx, ty,
          cx: centerX + Math.cos(swirlAngle) * reach,
          cy: centerY + Math.sin(swirlAngle) * reach * .82,
          orbitAngle: angle, orbitRx, orbitRy, orbitSpin, orbitPhase,
          fromS: false, size, tone, seed,
        };
      }).sort((a, b) => a.tone - b.tone);
    };

    const drawFrame = (now: number) => {
      frame = 0;
      if (cancelled) return;
      const elapsed = now - startedAt;
      const cornerPower = smoothstep(0, 520, elapsed) * (1 - smoothstep(1150, 1900, elapsed));
      stage.style.setProperty('--corner-power', cornerPower.toFixed(3));
      const morph = clamp01((elapsed - MORPH_START) / MORPH_TIME);
      const eased = easeInOutCubic(morph);
      const fade = 1 - smoothstep(MORPH_END, MORPH_END + FADE_TIME, elapsed);
      const sOpacity = smoothstep(0, MARK_IN, elapsed);
      const entering = elapsed < MORPH_START;

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);

      let currentTone: number | undefined;
      for (const particle of particles) {
        let x: number;
        let y: number;
        let alpha: number;

        if (entering) {
          if (particle.fromS) {
            const gather = smoothstep(380, MARK_IN, elapsed);
            const rest = 1 - gather;
            x = rest * rest * particle.sx + 2 * rest * gather * particle.gx + gather * gather * particle.mx;
            y = rest * rest * particle.sy + 2 * rest * gather * particle.gy + gather * gather * particle.my;
            x += Math.sin(elapsed * .002 + particle.seed * 20) * .24 * gather;
            y += Math.cos(elapsed * .002 + particle.seed * 17) * .24 * gather;
            alpha = smoothstep(300, 980, elapsed) * (.48 + particle.seed * .11);
          } else {
            const angle = particle.orbitAngle + particle.orbitSpin * elapsed * .00038;
            const breathe = 1 + Math.sin(elapsed * .0011 + particle.orbitPhase) * .035;
            x = centerX + Math.cos(angle) * particle.orbitRx * breathe;
            y = centerY + Math.sin(angle) * particle.orbitRy * breathe;
            alpha = sOpacity * (.3 + particle.seed * .38 + Math.sin(elapsed * .0024 + particle.orbitPhase) * .08);
          }
        } else {
          const inv = 1 - eased;
          const settle = Math.sin(Math.PI * eased);
          const startX = particle.fromS ? particle.mx : particle.sx;
          const startY = particle.fromS ? particle.my : particle.sy;
          x = inv * inv * startX + 2 * inv * eased * particle.cx + eased * eased * particle.tx;
          y = inv * inv * startY + 2 * inv * eased * particle.cy + eased * eased * particle.ty;
          x += Math.sin(particle.seed * 31 + elapsed * .004) * settle * 2.2;
          y += Math.cos(particle.seed * 23 + elapsed * .0036) * settle * 2.2;
          const baseAlpha = particle.fromS ? .62 : .48 + particle.seed * .22;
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
    };
  }, []);

  return <div ref={root} className="name-sequence" data-phase="mark">
    <canvas ref={surface} className="name-canvas" aria-hidden="true" />
    <span className="name-mark-fallback" aria-hidden="true">?</span>
    <div ref={lockup} className="name-lockup">
      <h1 ref={heading}>SHYAAM P</h1>
      <p className="name-role">Software Systems student</p>
    </div>
  </div>;
}
