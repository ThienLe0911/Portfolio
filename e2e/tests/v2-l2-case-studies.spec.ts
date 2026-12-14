import { test, expect } from '@playwright/test';
import { newPage, go, OK_ROUTES } from './helpers';

// v2 L2 `case-studies` — Docs/features/portfolio-v2/case-studies/validation.md.
// Ca được thêm dần theo task: T2–T3 (chuyển hướng, gỡ Face Verification, chip lọc).

test('V-1.2 /projects/face-verification redirects 308 to /projects', async ({ request }) => {
  const r = await request.get('/projects/face-verification', { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers()['location']).toBe('/projects');
});

test('V-1.3 /projects/events redirects 308 to /projects#more-work', async ({ request }) => {
  const r = await request.get('/projects/events', { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers()['location']).toBe('/projects#more-work');
});

test('V-1.4 unknown or mis-cased slugs stay 404', async ({ request }) => {
  for (const s of ['nope', 'event', 'MYU']) {
    expect.soft((await request.get('/projects/' + s)).status(), s).toBe(404);
  }
});

test('V-5.1 filter chips: All, Payments, Identity, Real-time & performance, Internal tools', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const group = page.getByRole('group', { name: 'Filter projects' });
  const chips = (await group.getByRole('button').allInnerTexts()).map((c) => c.trim());
  expect(chips).toEqual(['All', 'Payments', 'Identity', 'Real-time & performance', 'Internal tools']);
  await expect(group.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
  for (const c of chips) {
    await group.getByRole('button', { name: c, exact: true }).click();
    for (const o of chips) {
      await expect.soft(group.getByRole('button', { name: o, exact: true })).toHaveAttribute('aria-pressed', String(o === c));
    }
    const status = (await page.getByRole('status').first().innerText()).trim();
    expect.soft(status, `status for ${c}`).toMatch(new RegExp(`case stud(y|ies) · ${c.replace(/[&]/g, '\\$&')}$`));
  }
  await ctx.close();
});

test('V-3.5 / V-5.4 Face Verification is gone from every route (with and without JS)', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const found: string[] = [];
  for (const r of OK_ROUTES.filter((x) => !/face-verification|\/projects\/events/.test(x))) {
    await go(page, r);
    if (/Face Verification/i.test(await page.evaluate(() => document.body.innerText))) found.push(r);
  }
  expect(found).toEqual([]);
  await ctx.close();
  const nojs = await newPage(browser, { w: 1440, h: 900, js: false });
  await nojs.page.goto('/projects');
  expect(await nojs.page.evaluate(() => document.body.innerText)).not.toMatch(/Face Verification/i);
  await nojs.ctx.close();
});
