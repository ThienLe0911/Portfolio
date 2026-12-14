import { test, expect } from '@playwright/test';
import { newPage, go, effectiveTheme, toggleTheme, watch } from './helpers';

const switchLoc = (page: any) => page.locator('header').getByRole('switch');

test('AC-1 first visit follows colorScheme (dark & light), no stored value', async ({ browser }) => {
  for (const s of ['dark', 'light'] as const) {
    const { ctx, page } = await newPage(browser, { scheme: s });
    await go(page, '/');
    expect(await effectiveTheme(page)).toBe(s);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
    await expect(switchLoc(page)).toHaveAttribute('aria-checked', s === 'dark' ? 'true' : 'false');
    await ctx.close();
  }
});

test('AC-1 role=switch + aria-checked sync, toggle changes theme, reload keeps choice', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { scheme: 'light' });
  await go(page, '/');
  const sw = switchLoc(page);
  await expect(sw).toHaveAttribute('role', 'switch');
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.click();
  expect(await effectiveTheme(page)).toBe('dark');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');
  await page.reload();
  await page.waitForLoadState('networkidle');
  expect(await effectiveTheme(page)).toBe('dark');
  await expect(switchLoc(page)).toHaveAttribute('aria-checked', 'true');
  // navigating client-side and to other route keeps it
  await page.getByRole('link', { name: 'Work', exact: true }).first().click(); // v2 L1: nhãn nav 'Projects' → 'Work'
  await page.waitForURL('**/projects');
  expect(await effectiveTheme(page)).toBe('dark');
  await go(page, '/contact');
  expect(await effectiveTheme(page)).toBe('dark');
  // toggle back to light, persists
  await switchLoc(page).click();
  expect(await effectiveTheme(page)).toBe('light');
  await page.reload();
  expect(await effectiveTheme(page)).toBe('light');
  await expect(switchLoc(page)).toHaveAttribute('aria-checked', 'false');
  // keyboard activation
  await switchLoc(page).focus();
  await page.keyboard.press('Space');
  expect(await effectiveTheme(page)).toBe('dark');
  await page.keyboard.press('Enter');
  expect(await effectiveTheme(page)).toBe('light');
  await ctx.close();
});

test('AC-1 stored choice overrides OS (stored dark + OS light, and stored light + OS dark)', async ({ browser }) => {
  for (const [stored, os] of [['dark', 'light'], ['light', 'dark']] as const) {
    const { ctx, page } = await newPage(browser, { scheme: os, init: `try{localStorage.setItem('theme','${stored}')}catch(e){}` });
    await go(page, '/projects');
    expect(await effectiveTheme(page)).toBe(stored);
    await expect(switchLoc(page)).toHaveAttribute('aria-checked', stored === 'dark' ? 'true' : 'false');
    await ctx.close();
  }
});

test('AC-1 no wrong-theme frame before/at first paint (stored dark on OS light; OS dark no stored)', async ({ browser }) => {
  const rec = `
    window.__frames = [];
    (function loop(){
      try {
        const de = document.documentElement;
        if (de) {
          const bodyBg = document.body ? getComputedStyle(document.body).backgroundColor : null;
          window.__frames.push({ rs: document.readyState, theme: de.getAttribute('data-theme'), htmlBg: getComputedStyle(de).backgroundColor, bodyBg, scheme: getComputedStyle(de).colorScheme });
        }
      } catch(e) {}
      if (window.__frames.length < 400) requestAnimationFrame(loop);
    })();
  `;
  const cases = [
    { stored: 'dark', os: 'light', expectBg: 'rgb(14, 26, 43)' },
    { stored: 'light', os: 'dark', expectBg: 'rgb(244, 241, 234)' },
    { stored: null, os: 'dark', expectBg: 'rgb(14, 26, 43)' },
    { stored: null, os: 'light', expectBg: 'rgb(244, 241, 234)' },
  ] as const;
  for (const c of cases) {
    const init = (c.stored ? `try{localStorage.setItem('theme','${c.stored}')}catch(e){}` : '') + rec;
    const { ctx, page } = await newPage(browser, { scheme: c.os, init });
    await page.goto('/projects/myu', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const frames: any[] = await page.evaluate(() => (window as any).__frames);
    const withBody = frames.filter((f) => f.bodyBg);
    expect(withBody.length, 'frames with body').toBeGreaterThan(0);
    const wrong = withBody.filter((f) => f.bodyBg !== c.expectBg);
    expect.soft(wrong, `${JSON.stringify(c)} wrong-theme frames: ${wrong.length}/${withBody.length}`).toEqual([]);
    // html background / canvas colour-scheme frames too
    const wrongHtml = frames.filter((f) => f.htmlBg !== 'rgba(0, 0, 0, 0)' && f.htmlBg !== c.expectBg);
    expect.soft(wrongHtml.length, 'html bg').toBe(0);
    await ctx.close();
  }
});

test('AC-1 data-theme attribute set by inline script before DOMContentLoaded (static HTML check)', async ({ request }) => {
  const html = await (await request.get('/')).text();
  const iScript = html.indexOf("localStorage.getItem('theme')");
  const iBody = html.indexOf('<body');
  const iCss = html.indexOf('.css');
  expect(iScript).toBeGreaterThan(0);
  expect(iScript, 'script in <head> before <body>').toBeLessThan(iBody);
  console.log(`inline theme script at ${iScript}, first .css at ${iCss}, body at ${iBody}`);
});

test('AC-1 storage blocked: page renders, toggle works for session, no page errors', async ({ browser }) => {
  const init = `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError')}});`;
  const { ctx, page } = await newPage(browser, { scheme: 'light', init });
  const w = watch(page);
  await go(page, '/');
  await expect(page.locator('h1')).toBeVisible();
  expect(await effectiveTheme(page)).toBe('light');
  await switchLoc(page).click();
  expect(await effectiveTheme(page)).toBe('dark');
  await expect(switchLoc(page)).toHaveAttribute('aria-checked', 'true');
  expect.soft(w.errors, 'console/page errors with storage blocked').toEqual([]);
  // dark OS with blocked storage
  const b = await newPage(browser, { scheme: 'dark', init });
  await go(b.page, '/contact');
  expect(await effectiveTheme(b.page)).toBe('dark');
  await ctx.close(); await b.ctx.close();
});

test('AC-1 OS scheme change at runtime is followed when no explicit choice', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { scheme: 'light' });
  await go(page, '/');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(300);
  expect(await effectiveTheme(page)).toBe('dark');
  await expect(switchLoc(page)).toHaveAttribute('aria-checked', 'true');
  await ctx.close();
});

test('AC-1 mobile drawer toggle also works and syncs', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800, scheme: 'light' });
  await go(page, '/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const sw = page.getByRole('dialog').getByRole('switch');
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  expect(await effectiveTheme(page)).toBe('dark');
  await ctx.close();
});
