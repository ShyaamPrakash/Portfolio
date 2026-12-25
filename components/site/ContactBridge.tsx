'use client';

import { useEffect, useRef } from 'react';
import { AsciiField } from './AsciiField';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function ContactBridge() {
  const bridge = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bridge.current;
    if (!element) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const progress = clamp01((innerHeight - bounds.top) / (innerHeight + bounds.height));
      const blackout = preference.matches ? 0 : clamp01((progress - .08) / .72);
      element.style.setProperty('--bridge-out', blackout.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, []);

  return <div ref={bridge} className="contact-bridge" aria-hidden="true">
    <div className="contact-bridge-glow" />
    <AsciiField variant="bridge" className="ascii-bridge-field" />
    <span className="contact-bridge-line" />
  </div>;
}
