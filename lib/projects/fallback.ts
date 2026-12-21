import type { Project } from './types';

const approvedIds = [1478730355, 1458433471, 1261963863];
type Repository = Pick<Project, 'github_repo_id' | 'name' | 'description' | 'html_url' | 'language' | 'pushed_at' | 'is_fork' | 'is_archived'>;

export function curatedFallback(repositories: Repository[]): Project[] {
  return approvedIds.flatMap((id, index) => {
    const repo = repositories.find(item => item.github_repo_id === id && !item.is_fork && !item.is_archived);
    if (!repo) return [];
    return [{ ...repo, is_public: true, is_visible: true, is_featured: index === 0, sort_order: index,
      slug: `project-${id}`, display_title: '', tagline: '', tech_tags: [], art_direction: 'topology',
      demo_url: '', case_study_markdown: '' }];
  });
}
