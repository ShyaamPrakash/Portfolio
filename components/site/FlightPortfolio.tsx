'use client';

import dynamic from 'next/dynamic';
import type { Project } from '@/lib/projects/types';
import { Arrow } from './Icon';
import { ProcessorMark } from './ProcessorMark';
import { ContactParticles } from './ContactParticles';
import { NameSequence } from './NameSequence';
import { ProjectMarvel } from './ProjectMarvel';
import { TunnelCaptions } from './TunnelCaptions';
import { AsciiField } from './AsciiField';

const Flight = dynamic(() => import('./Flight').then(m => m.Flight), { ssr: false });

const GITHUB_URL = 'https://github.com/ShyaamPrakash';
const LINKEDIN_URL = 'https://www.linkedin.com/in/shyaam-p-975a08365';

export function FlightPortfolio({ projects, unavailable }: { projects: Project[]; unavailable: boolean }) {
  return <div className="processor-site" data-projects={projects.length || 'extras'} data-feed={unavailable ? 'unavailable' : 'ready'}>
    <main id="main">
      <div className="processor-story">
        <div className="processor-stage">
          <div className="processor-backdrop" />
          <AsciiField variant="stage" className="ascii-stage-field" />
          <div className="processor-static"><ProcessorMark /></div>
          <Flight />
          <NameSequence />
          <div className="flight-projects-title" aria-hidden="true">
            <span>PROJECTS</span>
            <small>SELECTED WORK / SHYAAM P</small>
          </div>
          <TunnelCaptions />
          <span className="scroll-cue" aria-hidden="true" />
        </div>
      </div>
      <ProjectMarvel projects={projects} />
      <div className="contact-bridge" aria-hidden="true">
        <div className="contact-bridge-glow" />
        <AsciiField variant="bridge" className="ascii-bridge-field" />
        <span className="contact-bridge-line" />
      </div>
      <section id="contact" className="portfolio-contact">
        <AsciiField variant="contact" className="ascii-contact-field" />
        <ContactParticles />
        <div className="contact-links">
          <a className="contact-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn <span>linkedin.com/in/shyaam-p-975a08365</span> <Arrow diagonal />
          </a>
          <a className="contact-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub <span>github.com/ShyaamPrakash</span> <Arrow diagonal />
          </a>
        </div>
        <footer><span>© {new Date().getFullYear()} Shyaam P</span><a href="#main">Back to top ↑</a></footer>
      </section>
    </main>
  </div>;
}
