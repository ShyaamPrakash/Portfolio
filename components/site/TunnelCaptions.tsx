'use client';

import { useEffect, useRef } from 'react';
import { journeyLayers } from '@/lib/story/layers';

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

// Reads the flight's `--layer` position every frame and reveals one caption per
// tunnel gate. Keeping the captions in the DOM (and hiding them for reduced
// motion) preserves the full journey copy without tying it to WebGL.
export function TunnelCaptions() {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = root.current;
    const story = list?.closest<HTMLElement>('.processor-story');
    if (!list || !story) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>('.tunnel-layer'));
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;

    const reset = () => {
      items.forEach(item => {
        item.style.removeProperty('--on');
        item.dataset.active = 'false';
      });
    };

    const update = () => {
      if (preference.matches || !visible) {
        reset();
        return;
      }
      const styles = getComputedStyle(story);
      const position = Number.parseFloat(styles.getPropertyValue('--layer')) || 0;
      const inside = Number.parseFloat(styles.getPropertyValue('--inside')) || 0;
      const globalIn = smoothstep(-.08, .12, position);
      const globalOut = 1 - smoothstep(8.7, 8.96, position);
      const blend = smoothstep(0, .35, inside);

      items.forEach((item, index) => {
        let on = 0;
        if (position >= index && position < index + 1) {
          const local = position - index;
          on = smoothstep(0, .14, local) * (1 - smoothstep(.84, .99, local));
        }
        on *= globalIn * globalOut * blend;
        item.style.setProperty('--on', on.toFixed(3));
        const active = on > .45;
        if (item.dataset.active !== String(active)) item.dataset.active = String(active);
      });
    };

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (visible) update();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
    });
    intersection.observe(list);
    preference.addEventListener('change', update);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      preference.removeEventListener('change', update);
    };
  }, []);

  return <ol ref={root} className="tunnel-captions" aria-label="Journey layers">
    {journeyLayers.map(layer => <li key={layer.index} className="tunnel-layer" data-layer={layer.index} data-active="false">
      <span className="tunnel-meta">
        <b>{layer.index}</b>
        <span aria-hidden="true">/ {String(journeyLayers.length).padStart(2, '0')}</span>
        <i aria-hidden="true" />
        {layer.kicker}
      </span>
      <strong className="tunnel-title">{layer.title}</strong>
      <span className="tunnel-detail">{layer.detail}</span>
    </li>)}
  </ol>;
}
