'use client';

import dynamic from 'next/dynamic';
import type { Project } from '@/lib/projects/types';
import { Arrow } from './Icon';
import { SkillChapters } from './SkillChapters';
import { ProjectRunway, ProjectTransition } from './ProjectRunway';
import { ProcessorMark } from './ProcessorMark';
import { ContactParticles } from './ContactParticles';

const Flight = dynamic(() => import('./Flight').then(m => m.Flight), { ssr: false });

export function FlightPortfolio({ projects, unavailable }: { projects: Project[]; unavailable: boolean }) {
  return <div className="processor-site">
    <main id="main">
      <div className="processor-story" data-projects={projects.length > 0}>
        <div className="processor-stage" aria-hidden="true">
          <div className="processor-backdrop" />
          <div className="processor-static"><ProcessorMark /></div>
          <Flight />
        </div>
        <section className="processor-hero">
          <h1>SHYAAM <span>P.</span></h1>
          <div className="hero-caption">
            <p>Software Systems student.<br />PSG College of Technology.</p>
            <a href="#work">Explore my work <Arrow diagonal /></a>
          </div>
          <div className="hero-bottom">
            <p>I like understanding how things work,<br />one layer at a time.</p>
            <a href="#about">Scroll to enter <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        <section id="about" className="processor-entry">
          <div>
            <h2>There's more<br />under the surface.</h2>
            <p>I'm Shyaam, a student interested in the systems behind everyday software. Come inside and explore what I've been learning.</p>
          </div>
        </section>
        <SkillChapters />
        <ProjectTransition projects={projects} />
      </div>
      <section id="work" className="portfolio-work" aria-label="Selected work">
        <ProjectRunway projects={projects} unavailable={unavailable} />
      </section>
      <section id="contact" className="portfolio-contact">
        <ContactParticles />
        <a className="contact-github" href="https://github.com/ShyaamPrakash" target="_blank" rel="noreferrer">Find me on GitHub <Arrow diagonal /></a>
        <footer><span>© {new Date().getFullYear()} Shyaam P</span><a href="#main">Back to top ↑</a></footer>
      </section>
    </main>
  </div>;
}
