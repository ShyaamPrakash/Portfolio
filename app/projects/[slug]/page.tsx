import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedProjects } from '@/lib/projects/queries';
import { safeUrl } from '@/lib/projects/types';
import { ProjectArtwork } from '@/components/site/ProjectArtwork';
import { Arrow } from '@/components/site/Icon';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects } = await getPublishedProjects();
  const project = projects.find(p => p.slug === slug);
  return { title: project ? project.display_title || project.name : 'Project not found' };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects } = await getPublishedProjects();
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();

  return <main id="main" className="portfolio-case">
    <Link className="case-back" href="/#work">← Back to selected work</Link>
    <h1>{project.display_title || project.name}</h1>
    <p className="case-intro">{project.tagline || project.description || 'Explore the project and its source code.'}</p>
    <p className="gallery-tech">{project.tech_tags.join(' / ') || project.language || 'Software'}</p>
    <div className="case-preview"><ProjectArtwork project={project} /></div>
    {project.case_study_markdown && <div className="case-description">{project.case_study_markdown}</div>}
    <div className="case-actions">
      <a href={safeUrl(project.html_url)} target="_blank" rel="noreferrer">Read the source <Arrow diagonal /></a>
      {safeUrl(project.demo_url) && <a href={safeUrl(project.demo_url)} target="_blank" rel="noreferrer">Open live demo <Arrow diagonal /></a>}
    </div>
  </main>;
}
