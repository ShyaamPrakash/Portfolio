import { test, expect } from '@playwright/test';

test('reduced motion presents the name, five projects and working case-study routes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('SHYAAM P');
  await expect(page.getByText('Software Systems student', { exact: true })).toBeVisible();
  await expect(page.locator('.name-lockup').locator('h1, p')).toHaveCount(2);
  await expect(page.locator('.processor-stage').getByText(/Explore my work|Scroll to enter|I like understanding/)).toHaveCount(0);
  await expect(page.locator('.tunnel-layer')).toHaveCount(9);
  await expect(page.locator('.tunnel-captions')).toBeHidden();

  const cards = page.locator('.marvel-card');
  await expect(cards).toHaveCount(5);
  await expect(cards.locator('h3')).toHaveText(['BunkMart', 'CanteenLedger', 'House Price Estimator', 'MeowMic', 'Meridian']);
  const links = page.locator('.marvel-link');
  await expect(links).toHaveCount(5);
  await expect(links.nth(3)).toHaveAttribute('href', 'https://meowmic.onrender.com');
  await expect(links.nth(4)).toHaveAttribute('href', 'https://meridian.shyaamcompsci.workers.dev/login');

  const href = await links.first().getAttribute('href');
  await links.first().click();
  await expect(page).toHaveURL(new RegExp(`${href!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  await expect(page.getByRole('heading', { level: 1 })).toContainText('BunkMart');
  await expect(page.getByRole('link', { name: 'Read the source' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to selected work' }).click();
  await expect(page).toHaveURL(/#work$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('anonymous visitors cannot enter the console or unknown projects', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
  const response = await page.goto('/projects/never-published');
  expect(response?.status()).toBe(404);
});

test('the flight follows system motion preferences without a floating control', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const story = page.locator('.processor-story');
  const stage = page.locator('.processor-stage');
  const name = page.locator('.name-sequence');
  const control = page.getByRole('button', { name: /^(pause|resume) motion$/i });
  await expect(page.locator('.processor-static')).toBeHidden();
  await expect(story).toHaveCSS('height', /^\d+(\.\d+)?px$/);
  const storyHeight = await story.evaluate(node => node.getBoundingClientRect().height);
  const viewportHeight = page.viewportSize()!.height;
  expect(storyHeight).toBeGreaterThan(viewportHeight * 7.5);
  await expect(stage).toHaveCSS('position', 'sticky');
  await expect(control).toHaveCount(0);
  await expect(name.locator('.name-mark-fallback')).toHaveText('?');
  await expect(name).toHaveAttribute('data-phase', 'solid', { timeout: 12000 });
  await expect(name.locator('h1')).toHaveText('SHYAAM P');
  await expect(name.getByText('Software Systems student')).toBeVisible();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(stage).toHaveCSS('position', 'relative');
  await expect(page.locator('.processor-render')).toBeHidden();
  await expect(page.locator('.particle-title canvas')).toBeHidden();
  await expect(name).toHaveAttribute('data-phase', 'solid');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(stage).toHaveCSS('position', 'sticky');
  await expect(page.locator('.particle-title canvas')).toBeVisible();
  await expect(control).toHaveCount(0);
});

test('the chip travels into a long tunnel, zooms into a blue PROJECTS die and opens the credits', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const story = page.locator('.processor-story');
  const geometry = await story.evaluate(node => ({
    top: node.getBoundingClientRect().top + scrollY,
    height: node.getBoundingClientRect().height,
  }));
  const viewport = page.viewportSize()!;
  const travel = geometry.height - viewport.height;

  // The name fades before the cobalt chip fills the frame and the ASCII tunnel runs.
  await page.evaluate(y => window.scrollTo(0, y), geometry.top + travel * .035);
  await expect.poll(async () => Number(await story.evaluate(node => getComputedStyle(node).getPropertyValue('--intro-out')))).toBeGreaterThan(.98);
  await page.evaluate(y => window.scrollTo(0, y), geometry.top + travel * .2);
  await expect.poll(async () => Number(await story.evaluate(node => getComputedStyle(node).getPropertyValue('--inside')))).toBeGreaterThan(.95);
  await expect.poll(async () => Number(await page.locator('.processor-ascii').evaluate(node => getComputedStyle(node).opacity))).toBeGreaterThan(.9);
  const firstLayer = page.locator('.tunnel-layer').first();
  await expect.poll(() => firstLayer.getAttribute('data-active')).toBe('true');
  await expect.poll(async () => Number(await firstLayer.evaluate(node => getComputedStyle(node).getPropertyValue('--on')))).toBeGreaterThan(.45);
  await page.evaluate(y => window.scrollTo(0, y), geometry.top + travel * .56);
  await expect.poll(async () => Number(await story.evaluate(node => getComputedStyle(node).getPropertyValue('--inside')))).toBeGreaterThan(.95);
  await page.evaluate(y => window.scrollTo(0, y), geometry.top + travel * .995);
  await expect.poll(async () => Number(await story.evaluate(node => getComputedStyle(node).getPropertyValue('--inside')))).toBeLessThan(.05);
  await expect.poll(async () => Number(await page.locator('.processor-ascii').evaluate(node => getComputedStyle(node).opacity))).toBeLessThan(.05);

  // Project credits: the PROJECTS title hands off to five full-frame cards.
  const work = await page.locator('#work').evaluate(node => ({
    top: node.getBoundingClientRect().top + scrollY,
    height: node.getBoundingClientRect().height,
  }));
  const workTravel = work.height - viewport.height;
  await page.evaluate(y => window.scrollTo(0, y), work.top);
  const title = page.locator('.marvel-title');
  await expect(title).toBeInViewport();
  await expect(title).toHaveCSS('opacity', '1');
  const cards = page.locator('.marvel-card');
  await expect(cards).toHaveCount(5);
  const centers = [.19, .38, .56, .75, .94];
  for (let index = 0; index < centers.length; index++) {
    await page.evaluate(({ y }) => window.scrollTo(0, y), { y: work.top + workTravel * centers[index] });
    await expect.poll(() => cards.nth(index).getAttribute('data-active')).toBe('true');
    await expect(cards.nth(index).locator('.marvel-link')).toBeInViewport();
    if (index === 0) await expect(title).toHaveCSS('opacity', /^0(\.0)?/);
  }
  await expect(cards.nth(4).locator('.marvel-link')).toHaveAttribute('href', 'https://meridian.shyaamcompsci.workers.dev/login');
  await expect(cards.nth(3).locator('.marvel-link')).toHaveAttribute('href', 'https://meowmic.onrender.com');

  // Contact keeps the particle heading and places both links beneath it.
  await page.locator('#contact').evaluate(node => node.scrollIntoView());
  await expect(page.locator('.particle-title')).toBeInViewport();
  const contact = page.getByRole('heading', { level: 2, name: /Contact Me\./ });
  await expect(contact).toHaveAttribute('data-particles-ready', 'true');
  const contactLinks = page.locator('.contact-link');
  await expect(contactLinks).toHaveCount(2);
  await expect(contactLinks.nth(0)).toHaveAttribute('href', 'https://www.linkedin.com/in/shyaam-p-975a08365');
  await expect(contactLinks.nth(1)).toHaveAttribute('href', 'https://github.com/ShyaamPrakash');
  await expect(contactLinks.nth(0)).toBeInViewport();
  const contactBox = await page.locator('.particle-title').boundingBox();
  const linksBox = await page.locator('.contact-links').boundingBox();
  expect(linksBox!.y).toBeGreaterThan(contactBox!.y + contactBox!.height * .5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
