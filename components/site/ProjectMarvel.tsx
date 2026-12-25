'use client';

import { Fragment, useEffect, useRef, type CSSProperties } from 'react';
import type { Project } from '@/lib/projects/types';
import { showcaseProjects } from '@/lib/projects/showcase';
import { Arrow } from './Icon';
import { ShowcaseArtwork } from './ShowcaseArtwork';
import { AsciiField } from './AsciiField';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// Offer soft breaks at camel-case seams so long single-word names like
// CanteenLedger stack cleanly instead of breaking mid-syllable.
function titleParts(title: string) {
  return title.split(/(?<=[a-z])(?=[A-Z])/).map((part, index) => (
    <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>
  ));
}

export function ProjectMarvel({ projects }: { projects: Project[] }) {
  const section = useRef<HTMLElement>(null);
  const items = showcaseProjects(projects);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.marvel-card'));
    if (!cards.length) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const titleStart = .07;
    let frame = 0;

    const clearMotion = () => {
      cards.forEach(card => {
        card.style.removeProperty('--in');
        card.style.removeProperty('--out');
        card.removeAttribute('inert');
        card.dataset.active = 'true';
      });
      root.style.removeProperty('--marvel');
      root.style.removeProperty('--title-out');
      root.style.removeProperty('--active-rgb');
    };

    const update = () => {
      frame = 0;
      if (preference.matches) {
        clearMotion();
        root.dataset.ready = 'true';
        return;
      }

      const height = innerHeight;
      const rect = root.getBoundingClientRect();
      const scrollable = Math.max(1, root.offsetHeight - height);
      const progress = clamp(-rect.top / scrollable);
      root.style.setProperty('--marvel', progress.toFixed(4));
      root.style.setProperty('--title-out', smoothstep(.014, .106, progress).toFixed(4));

      // One pass across the reel: each project enters on its own segment, overlaps
      // the outgoing card at the seam, and the last card remains until contact.
      const travel = clamp((progress - titleStart) / (1 - titleStart));
      let activeIndex = -1;
      cards.forEach((card, index) => {
        const position = travel * cards.length - index;
        const enter = smoothstep(0, .28, position);
        const exit = index === cards.length - 1 ? 0 : smoothstep(.78, 1.28, position);
        const active = position >= .16 && (index === cards.length - 1 || position <= 1.12);
        card.style.setProperty('--in', enter.toFixed(4));
        card.style.setProperty('--out', exit.toFixed(4));
        if (card.dataset.active !== String(active)) {
          card.dataset.active = String(active);
          card.toggleAttribute('inert', !active);
        }
        if (active) activeIndex = index;
      });
      if (activeIndex >= 0) {
        // Keep the space and shutter transition cobalt across every project;
        // the individual artwork and links retain their own project accents.
        root.style.setProperty('--active-rgb', '75 122 255');
      }
      root.dataset.ready = 'true';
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

  return <section ref={section} id="work" className="marvel" aria-label="Selected projects">
    <div className="marvel-sticky">
      <div className="marvel-ambient" aria-hidden="true" />
      <AsciiField variant="credits" className="marvel-field" />
      <h2 className="marvel-title"><span>PROJECTS</span></h2>
      <div className="marvel-cards">
        {items.map((item, index) => {
          const link = <a
            className="marvel-link"
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            aria-label={`${item.linkLabel} — ${item.title}${item.external ? ' (opens in a new tab)' : ''}`}
          >{item.linkLabel} <Arrow diagonal /></a>;
          return <article
            key={item.id}
            className="marvel-card"
            data-art={item.art}
            data-accent-rgb={item.accentRgb}
            style={{ '--accent': item.accent, '--accent-rgb': item.accentRgb } as CSSProperties}
          >
            <div className="marvel-copy">
              <div className="marvel-count">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <i aria-hidden="true" />
                <b>{String(items.length).padStart(2, '0')}</b>
              </div>
              <h3>{titleParts(item.title)}</h3>
              <p>{item.description}</p>
              {link}
            </div>
            <div className="marvel-art" aria-hidden="true">
              <ShowcaseArtwork item={item} />
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
