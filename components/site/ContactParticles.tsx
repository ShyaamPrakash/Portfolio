'use client';

import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  seedX: number;
  seedY: number;
  tone: number;
};

const CONTACT_BLUE = [
  [36, 88, 220],
  [58, 113, 252],
  [103, 159, 255],
  [172, 205, 255],
] as const;

export function ContactParticles() {
  const title = useRef<HTMLHeadingElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const heading = title.current;
    const canvas = surface.current;
    const context = canvas?.getContext('2d');
    const mask = document.createElement('canvas');
    const ink = mask.getContext('2d', { willReadFrequently: true });
    if (!heading || !canvas || !context || !ink) return;

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let points: Particle[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let pixels: ImageData | undefined;
    let visible = false;
    let hasStarted = false;
    let startedAt = 0;
    let lastTime = 0;
    const pointer = { x: -500, y: -500 };

    function schedule() {
      if (visible && !frame && !preference.matches) frame = requestAnimationFrame(paint);
    }

    // Sample the actual two lines after font loading and whenever the title resizes.
    const sample = () => {
      if (preference.matches) {
        heading.removeAttribute('data-particles-ready');
        return;
      }
      const bounds = canvas.getBoundingClientRect();
      width = mask.width = Math.round(bounds.width);
      height = mask.height = Math.round(bounds.height);
      if (!width || !height) return;

      // Limit the particle buffer on large or high-density displays.
      ratio = Math.min(2, devicePixelRatio, Math.sqrt(1800000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      pixels = context.createImageData(canvas.width, canvas.height);
      const font = getComputedStyle(heading);
      ink.font = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
      ink.letterSpacing = font.letterSpacing;
      ink.textBaseline = 'alphabetic';
      ink.fillStyle = '#fff';
      heading.querySelectorAll('span').forEach(line => {
        const box = line.getBoundingClientRect();
        const text = line.textContent || '';
        const metrics = ink.measureText(text);
        const baseline = (box.height + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
        ink.fillText(text, box.left - bounds.left, box.top - bounds.top + baseline);
      });

      const letters = ink.getImageData(0, 0, width, height).data;
      const step = Math.max(2.5, Math.ceil(Math.sqrt(width * height / 95000)));
      points = [];
      for (let y = step; y < height; y += step) {
        for (let x = step; x < width; x += step) {
          const px = Math.round(x + (Math.random() - .5) * .7 * step);
          const py = Math.round(y + (Math.random() - .5) * .7 * step);
          if (letters[(py * width + px) * 4 + 3] < 145) continue;
          points.push({
            x: px, y: py, size: step * (.48 + Math.random() * .34),
            dx: 0, dy: 0,
            seedX: (Math.random() - .5) * width * .16,
            seedY: (Math.random() - .5) * height * .28,
            tone: Math.floor(Math.random() * CONTACT_BLUE.length),
          });
        }
      }
      schedule();
    };

    const paint = (now: number) => {
      frame = 0;
      if (!visible || preference.matches || !pixels || !points.length) return;
      const reveal = Math.max(0, Math.min(1, (now - startedAt) / 2300));
      const eased = reveal * reveal * (3 - 2 * reveal);
      const scatter = 1 - eased;
      // Write all the points in one upload instead of thousands of draw calls.
      const { data, width: stride, height: rows } = pixels;
      data.fill(0);
      const damping = Math.exp(-Math.min(60, now - lastTime) / 155);
      lastTime = now;
      let settling = reveal < 1;
      const radius = Math.min(145, width * .23);

      for (const point of points) {
        const dx = point.x - pointer.x;
        const dy = point.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const force = Math.max(0, 1 - distance / radius);
        const displacement = force * force * 170 / Math.max(1, distance);
        const targetX = displacement * dx;
        const targetY = displacement * dy;
        point.dx = targetX + (point.dx - targetX) * damping;
        point.dy = targetY + (point.dy - targetY) * damping;
        if (Math.abs(point.dx - targetX) + Math.abs(point.dy - targetY) > .1) settling = true;
        const blue = CONTACT_BLUE[point.tone];
        const spread = scatter;
        const x = Math.round((point.x + point.dx + point.seedX * spread) * ratio);
        const y = Math.round((point.y + point.dy + point.seedY * spread) * ratio);
        const size = Math.max(1, Math.round(point.size * ratio));
        if (x < 0 || y < 0 || x + size > stride || y + size > rows) continue;
        for (let row = y; row < y + size; row++) {
          for (let col = x; col < x + size; col++) {
            const offset = (row * stride + col) * 4;
            data[offset] = blue[0];
            data[offset + 1] = blue[1];
            data[offset + 2] = blue[2];
            data[offset + 3] = 255 * (.78 + force * .22);
          }
        }
      }
      context.putImageData(pixels, 0, 0);
      heading.dataset.particlesReady = 'true';
      if (settling) schedule();
    };

    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      schedule();
    };
    const reset = () => {
      pointer.x = pointer.y = -500;
      schedule();
    };
    const resize = new ResizeObserver(sample);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !hasStarted) {
        hasStarted = true;
        startedAt = performance.now();
        lastTime = startedAt;
      }
      schedule();
    });
    resize.observe(heading);
    intersection.observe(canvas);
    document.fonts.addEventListener('loadingdone', sample);
    preference.addEventListener('change', sample);
    heading.addEventListener('pointermove', move);
    heading.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', reset, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.fonts.removeEventListener('loadingdone', sample);
      preference.removeEventListener('change', sample);
      heading.removeEventListener('pointermove', move);
      heading.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', reset);
    };
  }, []);

  return <h2 ref={title} className="particle-title">
    <span>Contact</span>{' '}<span>Me.</span>
    <canvas ref={surface} aria-hidden="true" />
  </h2>;
}
