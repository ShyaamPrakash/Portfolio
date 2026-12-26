'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = ' .,:;+*#%@';
const COLORS = ['#477dff', '#6f9cff', '#aab6c9', '#d0d6df'];

export function AsciiParticleText({ text, className }: { text: string; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const context = surface.getContext('2d');
    if (!context) return;

    const paint = () => {
      const bounds = surface.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));
      const ratio = Math.min(devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const mask = document.createElement('canvas');
      mask.width = width;
      mask.height = height;
      const ink = mask.getContext('2d');
      if (!ink) return;
      let fontSize = height * .78;
      ink.font = `800 ${fontSize}px Arial, sans-serif`;
      const maxWidth = width * .96;
      fontSize *= Math.min(1, maxWidth / Math.max(1, ink.measureText(text).width));
      ink.font = `800 ${fontSize}px Arial, sans-serif`;
      ink.textAlign = 'center';
      ink.textBaseline = 'middle';
      ink.fillStyle = '#fff';
      ink.fillText(text, width / 2, height / 2, maxWidth);

      const pixels = ink.getImageData(0, 0, width, height).data;
      const step = text.length > 8 ? 4.2 : 3.2;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${step * .92}px 'IBM Plex Mono', monospace`;
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const alpha = pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];
          if (alpha < 80) continue;
          const seed = (Math.floor(x / step) * 17 + Math.floor(y / step) * 31) % 97;
          const density = Math.max(1, Math.min(GLYPHS.length - 1,
            Math.floor((1 - alpha / 255) * 5) + 1 + seed % 6));
          context.fillStyle = COLORS[seed % COLORS.length];
          context.fillText(GLYPHS[density], x, y);
        }
      }
    };

    const observer = new ResizeObserver(paint);
    observer.observe(surface);
    paint();
    return () => observer.disconnect();
  }, [text]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
