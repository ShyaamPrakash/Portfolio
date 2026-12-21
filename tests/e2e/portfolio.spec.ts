import { test, expect } from '@playwright/test';

test('portfolio exposes the story and projects without horizontal overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('SHYAAM');
  await expect(page.locator('[data-system-part]')).toHaveCount(4);
  await page.getByRole('link', { name: 'Explore my work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('#work')).toBeInViewport();
  const cards = page.locator('.gallery-link');
  if (await cards.count()) {
    const href = await cards.first().getAttribute('href');
    await cards.first().click();
    await expect(page).toHaveURL(new RegExp(href! + '$'));
    await expect(page.getByRole('link', { name: 'Read the source' })).toBeVisible();
    await page.getByRole('link', { name: 'Back to selected work' }).click();
    await expect(page).toHaveURL(/#work$/);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('anonymous visitors cannot enter the console or unknown projects', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
  const response = await page.goto('/projects/never-published');
  expect(response?.status()).toBe(404);
});

test('the processor follows system motion preferences without a floating control', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const stage = page.locator('.processor-stage');
  const control = page.getByRole('button', { name: /^(pause|resume) motion$/i });
  await expect(stage).toHaveCSS('position', 'sticky');
  await expect(control).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(stage).toHaveCSS('position', 'absolute');
  await expect(page.locator('.particle-title canvas')).toBeHidden();
  await expect(control).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(stage).toHaveCSS('position', 'sticky');
  await expect(page.locator('.particle-title canvas')).toBeVisible();
});

test('project frames fill the viewport in both scroll directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore my work' }).click();
  const panels = page.locator('.project-panel');
  const count = await panels.count();
  if (!count) {
    await expect(page.locator('.work-empty')).toBeInViewport();
    return;
  }
  const introduction = page.locator('.project-transition');
  await introduction.evaluate(node => node.scrollIntoView({ block: 'start' }));
  await expect(introduction.getByRole('heading', { name: 'Projects', exact: true })).toBeInViewport();
  await expect(introduction.locator('svg, a, .project-visual')).toHaveCount(0);
  const { width, height } = page.viewportSize()!;
  await introduction.evaluate((node, offset) => window.scrollTo(0, node.getBoundingClientRect().top + scrollY + offset), height * .8);
  await expect(introduction.locator('.project-transition-portal')).toBeInViewport({ ratio: .99 });
  await expect(introduction.getByRole('heading', { name: 'Projects', exact: true })).toHaveCSS('opacity', '1');
  await page.locator('#work').evaluate(node => node.scrollIntoView({ block: 'start' }));
  for (const index of [0, count - 1, 0]) {
    const panel = panels.nth(index);
    await panel.evaluate(node => node.scrollIntoView({ block: 'start' }));
    await expect(panel.locator('.project-frame')).toBeInViewport({ ratio: .99 });
    await expect(panel.locator('.gallery-link')).toBeInViewport();
    const rect = await panel.locator('.project-frame').boundingBox();
    expect(rect?.width).toBeCloseTo(width, 0);
    expect(rect?.height).toBeCloseTo(height, 0);
    const panelRect = await panel.boundingBox();
    expect(panelRect?.height).toBeGreaterThanOrEqual(height * 1.9);
    await panel.evaluate((node, offset) => window.scrollTo(0, node.getBoundingClientRect().top + scrollY + offset), height * .8);
    await expect(panel.locator('.project-frame')).toBeInViewport({ ratio: .99 });
    await expect(panel.locator('.project-caption')).toHaveCSS('opacity', '1');
    await expect(panel.locator('.gallery-link')).toBeInViewport();
  }
  await page.locator('#contact').evaluate(node => node.scrollIntoView());
  await expect(page.locator('.particle-title')).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Contact Me.' })).toHaveAttribute('data-particles-ready', 'true');
  await expect(page.locator('.particle-title span').first()).toHaveCSS('color', 'rgba(0, 0, 0, 0)');
  await expect.poll(() => page.locator('.particle-title canvas').evaluate(canvas => {
    const ctx = (canvas as HTMLCanvasElement).getContext('2d')!;
    return ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height).data.some(value => value > 0);
  })).toBe(true);
});
