import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';
import path from 'path';
import { newPage, go, OK_ROUTES, SHOTS, toggleTheme } from './helpers';

// Portfolio v2 — lát L1 `visual-shell`. Mã ca theo Docs/features/portfolio-v2/visual-shell/validation.md.

const LIGHT = { bg: 'rgb(244, 241, 234)', fg: 'rgb(28, 27, 25)' };
const DARK = { bg: 'rgb(14, 26, 43)', fg: 'rgb(233, 238, 245)' };
const MISSING = ['/khong-ton-tai', '/projects/nope'];
const PHONE = /\+?84[\s.]?847|0?847[\s.]?766|766[\s.]?839/;

test('V-1.1 / V-1.2 light "paper" and dark "blueprint" tokens on every route', async ({ browser }) => {
  for (const [scheme, want] of [['light', LIGHT], ['dark', DARK]] as const) {
    const { ctx, page } = await newPage(browser, { scheme });
    for (const r of [...OK_ROUTES, ...MISSING]) {
      await go(page, r);
      const got = await page.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, fg: getComputedStyle(document.body).color }));
      expect.soft(got, `${scheme} ${r}`).toEqual(want);
    }
    await ctx.close();
  }
});

test('V-1.3 toggle switches theme, survives reload and navigation', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { scheme: 'light' });
  await go(page, '/');
  await toggleTheme(page);
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe(DARK.bg);
  await expect(page.locator('header').getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  await page.reload();
  expect(await bg()).toBe(DARK.bg);
  await go(page, '/projects');
  expect(await bg()).toBe(DARK.bg);
  await ctx.close();
});

test('V-2.2 graph-paper grid background in both themes', async ({ browser }) => {
  for (const scheme of ['light', 'dark'] as const) {
    const { ctx, page } = await newPage(browser, { scheme });
    await go(page, '/');
    const img = await page.evaluate(() => getComputedStyle(document.body).backgroundImage);
    expect.soft(img, scheme).toContain('linear-gradient');
    await ctx.close();
  }
});

test('V-2.3 buttons, cards and chips are square with a border; buttons ≥ 44px', async ({ browser }) => {
  const { ctx, page } = await newPage(browser);
  for (const r of ['/', '/projects', '/projects/myu', '/timeline', '/contact']) {
    await go(page, r);
    const items = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-ui]')).filter((e) => e.offsetParent).map((e) => {
        const cs = getComputedStyle(e);
        return { ui: e.dataset.ui, variant: e.dataset.variant ?? '', radius: cs.borderTopLeftRadius, border: parseFloat(cs.borderTopWidth), h: e.getBoundingClientRect().height };
      }),
    );
    expect.soft(items.length, `${r} has primitives`).toBeGreaterThan(0);
    for (const it of items) {
      expect.soft(it.radius, `${r} ${it.ui} radius`).toBe('0px');
      if (it.variant !== 'ghost') expect.soft(it.border, `${r} ${it.ui}/${it.variant} border`).toBeGreaterThanOrEqual(1);
      if (it.ui === 'button') expect.soft(it.h, `${r} button height`).toBeGreaterThanOrEqual(44);
    }
  }
  await ctx.close();
});

test('V-3.1 desktop header: monogram, name → /, Work/Experience/Contact, remote label, toggle, Resume', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const header = page.locator('header');
  await expect(header.getByText('LHT', { exact: true })).toBeVisible();
  await expect(header.getByRole('link', { name: /Le Hoang Thien/ })).toHaveAttribute('href', '/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  const labels = (await nav.locator('ul a').allInnerTexts()).map((t) => t.trim());
  expect(labels).toEqual(['Work', 'Experience', 'Contact']);
  for (const [label, href] of [['Work', '/projects'], ['Experience', '/timeline'], ['Contact', '/contact']]) {
    await expect.soft(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
  }
  await expect(header.getByText('Remote · GMT+7')).toBeVisible();
  await expect(header.getByRole('switch')).toBeVisible();
  await expect(header.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', '/resume/Le-Hoang-Thien-Fullstack-Developer.pdf');
  await ctx.close();
});

test('V-3.2 / V-3.3 aria-current maps routes; home and 404 have none', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const want: Record<string, string[]> = {
    '/': [], '/projects': ['Work'], '/projects/myu': ['Work'], '/projects/myu-id': ['Work'], '/projects/events': ['Work'],
    '/projects/hung-hau-house': ['Work'], '/projects/face-verification': ['Work'], '/timeline': ['Experience'], '/contact': ['Contact'],
    '/khong-ton-tai': [], '/projects/nope': [],
  };
  for (const [r, exp] of Object.entries(want)) {
    await go(page, r);
    const cur = (await page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]').allInnerTexts()).map((t) => t.trim());
    expect.soft(cur, r).toEqual(exp);
  }
  await ctx.close();
});

test('V-3.4 mobile drawer has the same links and remote label', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
  await go(page, '/projects/myu');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const d = page.getByRole('dialog');
  const labels = (await d.getByRole('navigation').getByRole('link').allInnerTexts()).map((t) => t.trim());
  expect(labels).toEqual(['Work', 'Experience', 'Contact']);
  await expect(d.locator('[aria-current="page"]')).toHaveText('Work');
  await expect(d.getByText('Remote · GMT+7')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(d).toHaveCount(0);
  await ctx.close();
});

test('V-3.6 footer: contact links, remote label, no phone number', async ({ browser }) => {
  const { ctx, page } = await newPage(browser);
  for (const r of [...OK_ROUTES, '/khong-ton-tai']) {
    await go(page, r);
    const f = page.locator('footer');
    await expect.soft(f.getByRole('link', { name: 'Email' }), r).toHaveAttribute('href', 'mailto:lehollo09112000@gmail.com');
    await expect.soft(f.getByRole('link', { name: 'LinkedIn' }), r).toHaveAttribute('href', 'https://www.linkedin.com/in/thien-le-hoang-074313208/');
    await expect.soft(f.getByRole('link', { name: 'GitHub' }), r).toHaveAttribute('href', 'https://github.com/ThienLe0911');
    await expect.soft(f.getByText(/Remote · GMT\+7/), r).toBeVisible();
    expect.soft(await page.content(), `${r} phone`).not.toMatch(PHONE);
  }
  await ctx.close();
});

test('V-4.1 / V-4.2 / V-4.3 not-found pages: 404, FIG. 404, links back, no overflow, axe clean', async ({ browser }) => {
  for (const r of MISSING) {
    for (const [w, h] of [[360, 800], [1440, 900]]) {
      for (const scheme of ['light', 'dark'] as const) {
        const { ctx, page } = await newPage(browser, { w, h, scheme });
        const resp = await go(page, r);
        expect.soft(resp?.status(), `${r} status`).toBe(404);
        const main = page.locator('#content');
        await expect.soft(main.getByRole('heading', { level: 1 }), r).toBeVisible();
        await expect.soft(main.getByText('FIG. 404'), r).toBeVisible();
        await expect.soft(main.getByRole('link', { name: /home/i }), r).toHaveAttribute('href', '/');
        await expect.soft(main.locator('a[href="/projects"]').first(), r).toBeVisible();
        const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        expect.soft(over, `${r} @${w} ${scheme} overflow`).toBe(false);
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
        expect.soft(axe.violations.map((v) => v.id), `${r} @${w} ${scheme} axe`).toEqual([]);
        await ctx.close();
      }
    }
  }
});

test('V-5.1 titles follow the template', async ({ browser }) => {
  const { ctx, page } = await newPage(browser);
  await go(page, '/');
  expect(await page.title()).toBe('Le Hoang Thien — Full-stack Developer (Remote, GMT+7)');
  for (const r of OK_ROUTES.filter((x) => x !== '/')) {
    await go(page, r);
    const t = await page.title();
    expect.soft(t, r).toMatch(/^.+ \| Le Hoang Thien$/);
    expect.soft((t.match(/Le Hoang Thien/g) || []).length, `${r} not doubled`).toBe(1);
  }
  await ctx.close();
});

test('V-5.2 / V-5.3 / V-5.4 Open Graph + Twitter tags; OG image is a 1200×630 PNG', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser);
  let imageUrl = '';
  for (const r of OK_ROUTES) {
    await go(page, r);
    const meta = await page.evaluate(() => {
      const get = (sel: string) => document.querySelector(sel)?.getAttribute('content') ?? null;
      return {
        title: get('meta[property="og:title"]'), desc: get('meta[property="og:description"]'), image: get('meta[property="og:image"]'),
        card: get('meta[name="twitter:card"]'), twImage: get('meta[name="twitter:image"]'),
      };
    });
    expect.soft(meta.title, `${r} og:title`).toBeTruthy();
    expect.soft(meta.desc, `${r} og:description`).toBeTruthy();
    expect.soft(meta.image ?? '', `${r} og:image absolute`).toMatch(/^https?:\/\//);
    expect.soft(meta.card, `${r} twitter:card`).toBe('summary_large_image');
    expect.soft(meta.twImage, `${r} twitter:image`).toBeTruthy();
    if (r === '/') imageUrl = meta.image ?? '';
  }
  expect(imageUrl).not.toBe('');
  const u = new URL(imageUrl);
  const res = await request.get(u.pathname + u.search);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
  const buf = await res.body();
  expect([buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([1200, 630]);
  fs.mkdirSync(SHOTS, { recursive: true });
  fs.writeFileSync(path.join(SHOTS, 'og-image.png'), buf); // V-5.4: xem bằng mắt
  await ctx.close();
});

test('V-6.1 draw-in frame on the 404 page animates once and ends fully visible', async ({ browser }) => {
  const { ctx, page } = await newPage(browser);
  await go(page, '/khong-ton-tai');
  const el = page.locator('[data-draw-in]').first();
  await expect(el).toBeVisible();
  const info = await el.evaluate((e) => {
    const anims = e.getAnimations({ subtree: true });
    return { count: anims.length, iterations: anims.map((a) => a.effect?.getComputedTiming().iterations) };
  });
  expect(info.count, 'draw-in has animations').toBeGreaterThan(0);
  for (const it of info.iterations) expect(it).toBe(1);
  await page.waitForTimeout(1500);
  const done = await el.evaluate((e) => e.getAnimations({ subtree: true }).every((a) => a.playState === 'finished'));
  expect(done).toBe(true);
  await ctx.close();
});

test('V-6.3 / V-6.4 404 page with reduced motion and without JS', async ({ browser }) => {
  const rm = await newPage(browser, { reducedMotion: 'reduce' });
  await go(rm.page, '/khong-ton-tai');
  const long = await rm.page.evaluate(() =>
    document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration) > 10).length,
  );
  expect(long, 'no animation > 10ms with reduced motion').toBe(0);
  await rm.ctx.close();
  const nojs = await newPage(browser, { js: false });
  await nojs.page.goto('/khong-ton-tai');
  await expect(nojs.page.locator('[data-draw-in]').first()).toBeVisible();
  await expect(nojs.page.getByText('FIG. 404')).toBeVisible();
  await nojs.ctx.close();
});
