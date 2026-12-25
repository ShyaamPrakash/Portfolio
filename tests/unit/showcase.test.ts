import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Project } from '../../lib/projects/types.ts';
import { externalProjects, showcaseProject, showcaseProjects } from '../../lib/projects/showcase.ts';

const project = (id: number, changes: Partial<Project> = {}): Project => ({
  github_repo_id: id, name: 'Example', description: '', html_url: 'https://github.com/ShyaamPrakash/example',
  language: 'TypeScript', pushed_at: '2026-01-01T00:00:00Z', is_public: true, is_visible: true,
  is_fork: false, is_archived: false, is_featured: false, sort_order: 100,
  slug: `project-${id}`, display_title: '', tagline: '', tech_tags: [], art_direction: 'topology',
  demo_url: '', case_study_markdown: '', ...changes,
});

test('showcase keeps curated GitHub work first and appends the two live products', () => {
  const items = showcaseProjects([
    project(1478730355, { name: 'BunkMart', description: 'Campus marketplace' }),
    project(1458433471, { name: 'CanteenLedger' }),
    project(1261963863, { name: 'MLHousePricesEstimator' }),
  ]);
  assert.deepEqual(items.map(item => item.title), ['BunkMart', 'CanteenLedger', 'House Price Estimator', 'MeowMic', 'Meridian']);
  assert.deepEqual(items.map(item => item.art), ['market', 'ledger', 'house', 'meowmic', 'meridian']);
  assert.equal(items[0].href, '/projects/project-1478730355');
  assert.equal(items[0].external, false);
  assert.equal(items[3].href, 'https://meowmic.onrender.com');
  assert.equal(items[4].href, 'https://meridian.shyaamcompsci.workers.dev/login');
  assert.deepEqual(items.slice(3).map(item => item.external), [true, true]);
});

test('showcase falls back gracefully for unknown repositories and keeps authored copy', () => {
  const unknown = showcaseProject(project(42, { display_title: 'Custom title', tagline: 'Short pitch' }));
  assert.equal(unknown.title, 'Custom title');
  assert.equal(unknown.description, 'Short pitch');
  assert.equal(unknown.art, 'generic');
  assert.equal(showcaseProject(project(42)).description, 'Selected work and experiments by Shyaam P.');
  assert.equal(externalProjects[0].description, 'A fun multiplayer voice-based game.');
  assert.match(externalProjects[1].description, /placement-training platform used by about 50 people/);
});
