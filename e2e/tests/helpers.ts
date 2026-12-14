import { Browser, BrowserContext, Page, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export const ROUTES = ['/', '/projects', '/projects/myu', '/projects/event-platform', '/projects/myu-id', '/projects/hung-hau-house', '/projects/nope', '/timeline', '/contact'];
export const OK_ROUTES = ROUTES.filter((r) => r !== '/projects/nope');
// v2 L2: bỏ `events` (More work) và `face-verification` (D4); thêm `event-platform`.
export const SLUGS = ['myu', 'event-platform', 'myu-id', 'hung-hau-house'];
export const VIEWPORTS = [
  { name: '360', width: 360, height: 800 },
  { name: '768', width: 768, height: 1024 },
  { name: '1024', width: 1024, height: 768 },
  { name: '1440', width: 1440, height: 900 },
];
export const SCHEMES = ['light', 'dark'] as const;
export const RESULTS = path.resolve(__dirname, '..', 'results');
export const SHOTS = path.resolve(__dirname, '..', 'shots');
export const slugOf = (r: string) => (r === '/' ? 'home' : r.slice(1).replace(/\//g, '_'));

export function record(name: string, data: unknown) {
  fs.mkdirSync(RESULTS, { recursive: true });
  fs.writeFileSync(path.join(RESULTS, name + '.json'), JSON.stringify(data, null, 2));
}

export async function newPage(browser: Browser, o: { w?: number; h?: number; scheme?: 'light' | 'dark'; reducedMotion?: 'reduce' | 'no-preference'; js?: boolean; init?: string } = {}) {
  const ctx = await browser.newContext({
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3100',
    viewport: { width: o.w ?? 1440, height: o.h ?? 900 },
    colorScheme: o.scheme ?? 'light',
    reducedMotion: o.reducedMotion ?? 'no-preference',
    javaScriptEnabled: o.js ?? true,
    acceptDownloads: true,
  });
  if (o.init) await ctx.addInitScript(o.init);
  const page = await ctx.newPage();
  return { ctx, page };
}

export function watch(page: Page) {
  const errors: string[] = [];
  const bad: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()} @ ${m.location().url}`);
  });
  page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  page.on('requestfailed', (r) => bad.push(`FAILED ${r.url()} ${r.failure()?.errorText}`));
  return { errors, bad };
}

// Cuộn hết trang để kích hoạt reveal, rồi về đầu trang.
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const jump = (y: number) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y <= h; y += Math.max(200, innerHeight / 2)) {
      jump(y);
      await new Promise((r) => setTimeout(r, 120));
    }
    jump(document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 600));
    jump(0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

export async function go(page: Page, route: string) {
  const resp = await page.goto(route, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  return resp;
}

// Theme hiệu lực suy từ màu nền thực tế của body.
export async function effectiveTheme(page: Page) {
  return page.evaluate(() => {
    const c = getComputedStyle(document.body).backgroundColor;
    return c === 'rgb(244, 241, 234)' ? 'light' : c === 'rgb(14, 26, 43)' ? 'dark' : 'unknown:' + c;
  });
}

export async function toggleTheme(page: Page) {
  const vw = page.viewportSize()!.width;
  if (vw >= 768) {
    await page.locator('header').getByRole('switch').click();
  } else {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('dialog').getByRole('switch').click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
}

export async function visibleText(page: Page) {
  return page.evaluate(() => document.body.innerText);
}
