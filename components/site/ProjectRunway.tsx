'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { Project } from '@/lib/projects/types';
import { Arrow } from './Icon';
import { ProjectArtwork, projectMotif } from './ProjectArtwork';

function ease(start: number, end: number, position: number) {
  const t = Math.max(0, Math.min(1, (position - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function ProjectTransition({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const progress = preference.matches ? 1 : ease(.04, .95, 1 - top / innerHeight);
      section.style.setProperty('--reveal', String(progress));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, []);
  if (!projects.length) return null;
  return <section ref={ref} className="project-transition">
    <div className="project-transition-portal">
      <h2>Projects</h2>
    </div>
  </section>;
}

function useProjectScroll(projects: Project[]) {
  const gallery = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gallery.current) return;
    const root = gallery.current;
    const panels = Array.from(root.querySelectorAll<HTMLElement>('.project-panel'));
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('.project-frame'));
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      panels.forEach((panel, i) => {
        // Long content must stay readable when a visitor enlarges the text.
        panel.toggleAttribute('data-oversized', scenes[i].offsetHeight > height + 2);
      });
      const bounds = panels.map(panel => panel.getBoundingClientRect());
      root.toggleAttribute('data-entered', bounds[0].top <= 0);
      panels.forEach((panel, i) => {
        const { top, bottom } = bounds[i];
        if (preference.matches || panel.hasAttribute('data-oversized') || top > height || bottom < 0) {
          panel.removeAttribute('style');
          return;
        }

        // The frame stays at the top of the viewport for the middle of its
        // scroll range, then continues the original transition at either end.
        const distance = (top > 0 ? top : Math.min(0, bottom - height)) / height;
        const entering = distance > 0;
        const closing = !entering && i === panels.length - 1;
        const progress = 1 - Math.abs(distance);
        // Offset the natural scroll only near the center. Adjacent panels travel
        // together, with the opposite edges bending away from the viewer.
        const bend = ease(.12, .88, Math.abs(distance));
        const target = closing ? distance : Math.sign(distance) * bend;
        const curve = closing ? 0 : Math.sin(bend * Math.PI);
        const arrival = entering ? ease(.24, .87, progress) : 1;
        const exit = entering ? 0 : ease(.12, .92, -distance);
        const style = panel.style;
        style.setProperty('--shift', `${(target - distance) * height}px`);
        style.setProperty('--bend', `${curve * 8}%`);
        style.setProperty('--tilt', `${Math.sign(distance) * curve * 10}deg`);
        style.setProperty('--scale', String(1 - curve * .055));
        style.setProperty('--arrival', String(arrival));
        style.setProperty('--exit', String(exit));
        style.setProperty('--detail', String(entering ? ease(.4, .9, progress) : 1 - exit));
        style.setProperty('--copy', String(entering ? ease(.48, .86, progress) : 1 - exit));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    scenes.forEach(scene => observer.observe(scene));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, [projects]);
  return gallery;
}

export function ProjectRunway({ projects, unavailable }: { projects: Project[]; unavailable: boolean }) {
  const gallery = useProjectScroll(projects);
  if (!projects.length) return <div className="work-empty">
    <h2>{unavailable ? 'The project feed is temporarily unavailable.' : 'More work is on the way.'}</h2>
    <p>{unavailable ? 'You can still explore my repositories on GitHub.' : 'I’m curating the projects I want to share here.'}</p>
    <a href="https://github.com/ShyaamPrakash" target="_blank" rel="noreferrer">Explore GitHub <Arrow diagonal /></a>
  </div>;

  return <div className="project-gallery" ref={gallery}>
    {projects.map(project => {
      const motif = projectMotif(project);
      const title = project.display_title || (motif === 'house' ? 'House Price Estimator' : project.name);
      return <article className="project-panel" data-motif={motif} key={project.github_repo_id}>
        <div className="project-frame">
          <div className="project-visual">
            <ProjectArtwork project={project} />
          </div>
          <div className="project-caption">
            <h2>{title}</h2>
            <Link className="gallery-link" href={`/projects/${project.slug}`}
              aria-label={`View project — ${title}`}
              onFocus={event => {
                if (event.currentTarget.matches(':focus-visible')) {
                  event.currentTarget.closest('article')?.scrollIntoView({ block: 'start' });
                }
              }}>
              View project <Arrow diagonal />
            </Link>
          </div>
        </div>
      </article>;
    })}
  </div>;
}
