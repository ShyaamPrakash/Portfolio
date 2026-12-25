import type { Project } from './types';

export type ShowcaseArt = 'market' | 'ledger' | 'house' | 'meowmic' | 'meridian' | 'generic';

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  href: string;
  external: boolean;
  linkLabel: string;
  art: ShowcaseArt;
  accent: string;
  accentRgb: string;
  project?: Project;
};

export const externalProjects: ShowcaseProject[] = [
  {
    id: 'meowmic',
    title: 'MeowMic',
    description: 'A fun multiplayer voice-based game.',
    href: 'https://meowmic.onrender.com',
    external: true,
    linkLabel: 'Open live project',
    art: 'meowmic',
    accent: '#ff9277',
    accentRgb: '255 146 119',
  },
  {
    id: 'meridian',
    title: 'Meridian',
    description: 'An academic tracking and placement-training platform used by about 50 people.',
    href: 'https://meridian.shyaamcompsci.workers.dev/login',
    external: true,
    linkLabel: 'Open live project',
    art: 'meridian',
    accent: '#5f93e8',
    accentRgb: '95 147 232',
  },
];

const presentation: Record<number, { art: ShowcaseArt; accent: string; accentRgb: string; title?: string; description?: string }> = {
  1478730355: { art: 'market', accent: '#86a9ff', accentRgb: '134 169 255' },
  1458433471: {
    art: 'generic', accent: '#86a9ff', accentRgb: '134 169 255', title: 'NotesBot',
    description: 'A RAG system for students, built around searchable notes and semantic retrieval.',
  },
  1261963863: { art: 'house', accent: '#8bd3e8', accentRgb: '139 211 232', title: 'House Price Estimator' },
};

export function showcaseProject(project: Project): ShowcaseProject {
  const look = presentation[project.github_repo_id] ?? {
    art: 'generic' as const,
    accent: '#86a9ff',
    accentRgb: '134 169 255',
  };
  return {
    id: `repo-${project.github_repo_id}`,
    title: look.title || project.display_title || project.name,
    description: look.description || project.tagline || project.description || 'Selected work and experiments by Shyaam P.',
    href: `/projects/${project.slug}`,
    external: false,
    linkLabel: 'View project',
    art: look.art,
    accent: look.accent,
    accentRgb: look.accentRgb,
    project,
  };
}

// Published work keeps its curated order; the two live products follow it.
export function showcaseProjects(projects: Project[]): ShowcaseProject[] {
  return [...projects.map(showcaseProject), ...externalProjects];
}
