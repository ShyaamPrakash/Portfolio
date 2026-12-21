import 'server-only';
import { database, isConfigured } from '@/lib/supabase/server';
import type { Project } from './types';
import { publishedProjects } from './types';
import { curatedFallback } from './fallback';
import { fetchRepositories } from '@/lib/github/client';
import { unstable_cache } from 'next/cache';

const publicRepositoryFeed = unstable_cache(fetchRepositories, ['public-github-runway'], { revalidate: 900 });

export async function getPublishedProjects(): Promise<{ projects: Project[]; unavailable: boolean }> {
  if (!isConfigured()) {
    try {
      const repos = await publicRepositoryFeed();
      return { projects: curatedFallback(repos), unavailable: false };
    } catch { return { projects: [], unavailable: true }; }
  }
  try {
    const db = await database();
    const { data, error } = await db.from('published_projects').select('*');
    if (error) throw error;
    return { projects: publishedProjects(data as Project[]), unavailable: false };
  } catch {
    return { projects: [], unavailable: true };
  }
}
