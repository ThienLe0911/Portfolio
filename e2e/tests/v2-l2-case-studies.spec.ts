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

// ---- T4 / T5: trang chi tiết theo FR-2, số liệu (V-3.2), D3 và stack ----

const CS: Record<string, { title: string; keyResults: string[] }> = {
  myu: { title: 'myU — Payments & checkout', keyResults: ['3 → 1', '260+', '5', '317K+'] },
  'event-platform': { title: 'Campus event platform', keyResults: ['0 errors', '1.3 s → 0.23 s', '~6,500 → 8', '3×'] },
  'myu-id': { title: 'MyU ID — Identity', keyResults: ['223K+', '10K+', '309K+'] },
  'hung-hau-house': { title: 'Ngôi Nhà Hùng Hậu — Internal HRM', keyResults: ['100', '0'] },
};
const SECTIONS = ['Context', 'Problem', 'Decisions', 'Results', 'My role'];

test('V-1.1 four case studies return 200 with the approved titles', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  for (const [slug, cs] of Object.entries(CS)) {
    expect.soft((await request.get('/projects/' + slug)).status(), slug).toBe(200);
    await go(page, '/projects/' + slug);
    expect.soft((await page.locator('h1').allInnerTexts()).map((t) => t.trim()), slug).toEqual([cs.title]);
  }
  await ctx.close();
});

test('V-2.1 / V-2.5 / V-3.2 page structure, decisions and key results', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  for (const [slug, cs] of Object.entries(CS)) {
    await go(page, '/projects/' + slug);
    const info = await page.evaluate(() => {
      const h2 = Array.from(document.querySelectorAll('main h2')).map((h) => (h.textContent || '').trim());
      const header = document.querySelector('main article header') as HTMLElement;
      const dts = Array.from(header.querySelectorAll('dt')).map((d) => (d.textContent || '').trim());
      const eyebrow = (header.querySelector('p') ? Array.from(header.querySelectorAll('p')).map((p) => p.textContent || '').find((t) => /case study/i.test(t)) : '') || '';
      const kr = document.querySelector('[aria-labelledby="key-results-heading"]');
      const krValues = kr ? Array.from(kr.querySelectorAll('dd')).map((d) => (d.textContent || '').trim()) : [];
      const krLabels = kr ? Array.from(kr.querySelectorAll('dt')).map((d) => (d.textContent || '').trim()) : [];
      const dec = document.getElementById('decisions');
      const decisions = dec ? Array.from(dec.querySelectorAll('h3')).map((h) => {
        const box = h.parentElement as HTMLElement;
        return { title: (h.textContent || '').trim(), labels: Array.from(box.querySelectorAll('dt')).map((d) => (d.textContent || '').trim()), filled: Array.from(box.querySelectorAll('dd')).every((d) => (d.textContent || '').trim().length > 20) };
      }) : [];
      return { h2, dts, eyebrow, krValues, krLabels, decisions };
    });
    const want = ['Key results', ...SECTIONS, 'Related projects'];
    expect.soft(info.h2.filter((h) => want.includes(h)), `${slug} section order`).toEqual(want);
    expect.soft(info.dts, `${slug} header meta`).toEqual(['Role', 'Period', 'Stack']);
    expect.soft(info.eyebrow, `${slug} eyebrow`).toMatch(/CASE STUDY · FIG\. 0\d/i);
    expect.soft(info.krValues, `${slug} key results`).toEqual(cs.keyResults);
    expect.soft(info.krLabels.every((l) => l.length > 3), `${slug} key result labels`).toBe(true);
    expect.soft(info.decisions.length, `${slug} decisions count`).toBeGreaterThanOrEqual(2);
    expect.soft(info.decisions.length, `${slug} decisions count`).toBeLessThanOrEqual(4);
    for (const d of info.decisions) {
      expect.soft(d.labels, `${slug} ${d.title}`).toEqual(['Choice', 'Why', 'Trade-off']);
      expect.soft(d.filled, `${slug} ${d.title} filled`).toBe(true);
    }
  }
  await ctx.close();
});

const stackOf = (slug: string) => async ({ page }: { page: import('@playwright/test').Page }) => {
  await go(page, '/projects/' + slug);
  return page.evaluate(() => {
    const dt = Array.from(document.querySelectorAll('dt')).find((d) => /^stack$/i.test((d.textContent || '').trim()));
    return dt ? Array.from(dt.parentElement!.querySelectorAll('dd li')).map((l) => (l.textContent || '').trim()) : [];
  });
};

test('V-3.3 / V-3.4 stacks: HRM on SQL Server (D3), myU keeps Edge.js (L2-D1), no MSSQL anywhere', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const hh = await stackOf('hung-hau-house')({ page });
  expect.soft(hh).toContain('SQL Server');
  expect.soft(hh).not.toContain('MySQL');
  expect.soft(/MySQL/.test(await page.evaluate(() => document.body.innerText)), 'HRM page mentions MySQL').toBe(false);
  const myu = await stackOf('myu')({ page });
  for (const t of ['Edge.js', 'Flutter']) expect.soft(myu).toContain(t);
  const ev = await stackOf('event-platform')({ page });
  for (const t of ['Node.js', 'Express', 'React', 'MySQL', 'Redis']) expect.soft(ev, 'event-platform stack').toContain(t);
  const mssql: string[] = [];
  for (const r of [...OK_ROUTES, '/projects/event-platform']) { await go(page, r); if (/MSSQL/i.test(await page.evaluate(() => document.body.innerText))) mssql.push(r); }
  expect.soft(mssql).toEqual([]);
  await ctx.close();
});

// ---- T6: sơ đồ kiểu bản vẽ (AC-4) ----

test('V-4.1 each case study has one FIG. figure with role="img" and a full aria-label', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  for (const slug of Object.keys(CS)) {
    await go(page, '/projects/' + slug);
    const figs = await page.evaluate(() => Array.from(document.querySelectorAll('main figure')).map((f) => ({
      img: Array.from(f.querySelectorAll('[role="img"]')).map((e) => (e.getAttribute('aria-label') || '').length),
      caption: (f.querySelector('figcaption')?.textContent || '').trim(),
    })));
    expect.soft(figs.length, `${slug} figure count`).toBe(1);
    expect.soft(figs[0]?.img.length, `${slug} role=img`).toBe(1);
    expect.soft(figs[0]?.img[0] ?? 0, `${slug} aria-label length`).toBeGreaterThanOrEqual(40);
    expect.soft(figs[0]?.caption ?? '', `${slug} caption`).toMatch(/^FIG\. 0\d — /);
  }
  await ctx.close();
});

test('V-4.2 figure draw-in runs once and ends fully visible', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects/myu-id');
  const fig = page.locator('main figure').first();
  await fig.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const its = await fig.evaluate((f) => f.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().iterations));
  expect(its.length, 'figure has draw-in animations').toBeGreaterThan(0);
  for (const it of its) expect.soft(it).toBe(1);
  await page.waitForTimeout(2500);
  const state = await fig.evaluate((f) => ({
    unfinished: f.getAnimations({ subtree: true }).filter((a) => a.playState !== 'finished').length,
    infinite: document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity).length,
  }));
  expect.soft(state.unfinished).toBe(0);
  expect.soft(state.infinite).toBe(0);
  await ctx.close();
});

test('V-4.3 figures with reduced motion and without JS', async ({ browser }) => {
  const rm = await newPage(browser, { w: 1440, h: 900, reducedMotion: 'reduce' });
  for (const slug of Object.keys(CS)) {
    await go(rm.page, '/projects/' + slug);
    const long = await rm.page.evaluate(() => document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration) > 10).length);
    expect.soft(long, `${slug} no animation > 10ms`).toBe(0);
  }
  await rm.ctx.close();
  const nojs = await newPage(browser, { w: 360, h: 800, js: false });
  for (const slug of Object.keys(CS)) {
    await nojs.page.goto('/projects/' + slug);
    const fig = nojs.page.locator('main figure').first();
    await expect.soft(fig, `${slug} figure visible without JS`).toBeVisible();
    const op = await fig.evaluate((f) => getComputedStyle(f.closest('[data-reveal]') || f).opacity);
    expect.soft(op, `${slug} figure opacity without JS`).toBe('1');
  }
  await nojs.ctx.close();
});

test('V-4.4 figures do not overflow at 360', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
  for (const slug of Object.keys(CS)) {
    await go(page, '/projects/' + slug);
    const r = await page.locator('main figure').first().evaluate((f) => ({ right: f.getBoundingClientRect().right, sw: f.scrollWidth, cw: f.clientWidth, doc: document.documentElement.scrollWidth }));
    expect.soft(r.right, `${slug} figure right edge`).toBeLessThanOrEqual(360);
    expect.soft(r.sw, `${slug} figure inner overflow`).toBeLessThanOrEqual(r.cw + 1);
    expect.soft(r.doc, `${slug} page width`).toBeLessThanOrEqual(360);
  }
  await ctx.close();
});

// ---- T7: trang Work (AC-5) ----

const CARD_RESULTS: Record<string, string[]> = {
  myu: ['317K+', '3 → 1', '260+'],
  'event-platform': ['0 errors', '1.3 s → 0.23 s', '~6,500 → 8'],
  'myu-id': ['223K+', '10K+', '309K+'],
  'hung-hau-house': ['100', '0'],
};

test('V-5.2 cards under "All": order, tagline, impact, 2–3 results, stack, Read case study link', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const cards = await page.evaluate(() => Array.from((document.querySelector('[role=status]')!.nextElementSibling as HTMLElement).children).map((li) => ({
    title: (li.querySelector('h3')?.textContent || '').trim(),
    paras: Array.from(li.querySelectorAll('p')).map((p) => (p.textContent || '').trim()).filter(Boolean),
    results: Array.from(li.querySelectorAll('dl dd')).map((d) => (d.textContent || '').trim()),
    stack: li.querySelectorAll('ul[aria-label$="technologies"] li').length,
    read: Array.from(li.querySelectorAll('a')).filter((a) => /Read case study/.test(a.textContent || '')).map((a) => a.getAttribute('href')),
  })));
  expect(cards.map((c) => c.read[0])).toEqual(Object.keys(CS).map((s) => '/projects/' + s));
  cards.forEach((c, i) => {
    const slug = Object.keys(CS)[i];
    expect.soft(c.title, slug).toBe(CS[slug].title);
    expect.soft(c.paras.length, `${slug} tagline + impact`).toBeGreaterThanOrEqual(2);
    expect.soft(c.results, `${slug} card results`).toEqual(CARD_RESULTS[slug]);
    expect.soft(c.stack, `${slug} stack chips`).toBeGreaterThan(0);
  });
  await ctx.close();
});

test('V-5.3 More work section: Events Platform with 48 and 270K+, no detail link, not filtered', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const read = async () => page.evaluate(() => {
    const sec = document.getElementById('more-work');
    return sec ? { heading: (sec.querySelector('h2')?.textContent || '').trim(), text: (sec as HTMLElement).innerText, links: Array.from(sec.querySelectorAll('a')).map((a) => a.getAttribute('href')) } : null;
  });
  const mw = await read();
  expect(mw, 'section #more-work').not.toBeNull();
  expect.soft(mw!.heading).toBe('More work');
  expect.soft(mw!.text).toContain('Events Platform');
  expect.soft(mw!.text).toContain('48');
  expect.soft(mw!.text).toContain('270K+');
  expect.soft(mw!.links).not.toContain('/projects/events');
  await page.getByRole('group', { name: 'Filter projects' }).getByRole('button', { name: 'Identity', exact: true }).click();
  expect.soft((await read())?.text, 'More work unaffected by chips').toContain('Events Platform');
  await ctx.close();
});

test('V-1.3 (browser) /projects/events lands on #more-work, heading not under the header', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await page.goto('/projects/events');
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => {
    const h = document.querySelector('#more-work h2')!.getBoundingClientRect();
    const hdr = document.querySelector('header')!.getBoundingClientRect().bottom;
    return { path: location.pathname, hash: location.hash, top: h.top, hdr, inView: h.top < innerHeight };
  });
  expect(r.path).toBe('/projects');
  expect(r.hash).toBe('#more-work');
  expect.soft(r.top, JSON.stringify(r)).toBeGreaterThanOrEqual(r.hdr - 1);
  expect.soft(r.inView).toBe(true);
  await ctx.close();
});

// ---- CHG favicon (user duyệt 2026-12-14): app/icon.svg, monogram LHT ----

test('CHG-icon every route links an SVG icon that loads, and no /favicon.ico 404 is requested', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const bad: string[] = [];
  page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
  for (const r of ['/', '/projects', '/projects/myu', '/timeline', '/contact']) {
    await go(page, r);
    const href = await page.evaluate(() => document.querySelector('link[rel~="icon"][type="image/svg+xml"]')?.getAttribute('href') || '');
    expect.soft(href, `${r} icon link`).toMatch(/^\/icon\.svg/);
    if (href) {
      const res = await request.get(href);
      expect.soft(res.status(), `${r} icon status`).toBe(200);
      expect.soft(res.headers()['content-type'] || '', `${r} icon type`).toContain('image/svg+xml');
      expect.soft((await res.text()).includes('LHT'), `${r} icon monogram`).toBe(true);
    }
  }
  expect.soft(bad.filter((b) => /favicon/.test(b))).toEqual([]);
  await ctx.close();
});
