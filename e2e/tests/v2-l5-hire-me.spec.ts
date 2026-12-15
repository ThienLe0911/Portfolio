import { test, expect, type Page } from '@playwright/test';
import { createHash } from 'crypto';
import { newPage, go, scrollThrough, ROUTES } from './helpers';

// v2 L5 `hire-me` — Docs/features/portfolio-v2/hire-me/validation.md.

const H1 = "Hiring for a remote team? Let's talk.";
const LEDE =
  "I'm a full-stack developer in Ho Chi Minh City (GMT+7), open to remote full-time roles. Email is the fastest way to reach me; I reply in writing with what I need to move forward.";
const H2S = ['Working with me', 'Get in touch', 'What to include'];
const INCLUDE = [
  'The role and the team: stack, size, and who I would work with.',
  'Your timezone and how the team communicates (async, meetings, overlap you expect).',
  'The next step you have in mind: a call, a take-home, or a written exchange.',
];
const DESC =
  'Contact Le Hoang Thien, a full-stack developer in Ho Chi Minh City (GMT+7) open to remote full-time roles. Email, LinkedIn, GitHub and resume.';
const MAIL = 'mailto:lehollo09112000@gmail.com';
const RESUME = '/resume/Le-Hoang-Thien-Fullstack-Developer.pdf';
const OLD_PDF_SHA256 = '5b1175f0efb0e211faa3921a920383733bc5dc5c5cdd2548f5ff5e7431fddfd9';
// T4 (L5-D1): CV PDF mới đã thay (2026-12-15).
const NEW_RESUME_IN_PLACE = true;

const h2 = (page: Page, name: string) => page.locator('#content h2', { hasText: name });
// `has` được tìm tương đối trong từng khối, nên dùng 'h2' (không kèm #content).
const block = (page: Page, name: string) => page.locator('#content [data-contact-block]').filter({ has: page.locator('h2', { hasText: name }) });

test('V-1.1 /contact: h1, eyebrow, lede, h2 order', async ({ browser, request }) => {
  expect((await request.get('/contact')).status()).toBe(200);
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(H1);
  const eyebrow = await page.evaluate(() => (document.querySelector('h1')!.previousElementSibling?.textContent || '').trim());
  expect(eyebrow).toBe('Contact');
  await expect(page.locator('#content p', { hasText: LEDE.slice(0, 40) })).toHaveText(LEDE);
  expect((await page.locator('#content h2').allInnerTexts()).map((t) => t.trim())).toEqual(H2S);
  await ctx.close();
});

test('V-1.2 V-1.3 two columns at 1440, one column in order at 360', async ({ browser }) => {
  for (const w of [1440, 360]) {
    const { ctx, page } = await newPage(browser, { w, h: 900 });
    await go(page, '/contact');
    const geo = await Promise.all(['h1', ...H2S.map((n) => `#content h2:text-is("${n}")`)].map((s) => page.locator(s).first().evaluate((e) => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top + scrollY) }; })));
    const width = await page.locator('#content').evaluate((e) => e.getBoundingClientRect().width);
    console.log(w, JSON.stringify(geo));
    if (w === 1440) {
      expect.soft(geo[2].l - geo[1].l, 'Get in touch is in the right column').toBeGreaterThan(width / 3);
      expect.soft(geo[1].t, 'Working with me below h1').toBeGreaterThan(geo[0].t);
    } else {
      expect.soft(new Set(geo.map((g) => g.l)).size, 'same left edge').toBe(1);
      expect.soft(geo.every((g, k) => k === 0 || g.t > geo[k - 1].t), 'top-to-bottom order').toBe(true);
    }
    await ctx.close();
  }
});

test('V-2.1 V-2.2 working-with-me rows match profile and Home', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const dl = block(page, 'Working with me').locator('dl');
  await expect(dl).toHaveCount(1);
  const dts = (await dl.locator('dt').allTextContents()).map((t) => t.trim());
  const dds = (await dl.locator('dd').allTextContents()).map((t) => t.replace(/\s+/g, ' ').trim());
  expect(dts).toEqual(['Based in', 'Timezone', 'Open to', 'Working style', 'Resume']);
  expect(dds[0]).toBe('Ho Chi Minh City, Vietnam');
  expect(dds[1]).toBe('GMT+7 (UTC+7)');
  expect(dds[2]).toBe('Remote · full-time');
  expect(dds[3]).toContain('Async-first');
  expect(dds[4]).toBe('Updated Dec 2026 · PDF');
  const how = dl.locator('dd').nth(3).getByRole('link', { name: /How I work/ });
  await expect(how).toHaveAttribute('href', '/timeline#how-i-work');

  await go(page, '/');
  const home = await page.evaluate(() => {
    const out: Record<string, string> = {};
    document.querySelectorAll('[data-title-block] dl > div').forEach((d) => { out[d.querySelector('dt')!.textContent!.trim()] = d.querySelector('dd')!.textContent!.trim(); });
    return out;
  });
  console.log('home title block', JSON.stringify(home));
  expect.soft(dds[0]).toBe(home['Based in']);
  expect.soft(dds[2]).toBe(home['Open to']);
  expect.soft(dds[1].startsWith(home['Timezone'])).toBe(true);
  await ctx.close();
});

test('V-2.3 How I work link lands on the section', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  await block(page, 'Working with me').getByRole('link', { name: /How I work/ }).click();
  await page.waitForURL('**/timeline#how-i-work');
  await page.waitForTimeout(700);
  const top = await page.locator('#how-i-work h2').evaluate((h) => h.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(64);
  expect(top).toBeLessThan(900);
  await ctx.close();
});

test('V-2.4 no overlap hours, clock times or contract', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const t = (await page.locator('#content').textContent()) || '';
  // "overlap you expect" là lời mời người tuyển nêu mong đợi (FR-4), không phải cam kết giờ chồng lấp.
  const own = t.replace(INCLUDE[1], '');
  expect.soft(/overlap|working hours/i.test(own), 'overlap/hours').toBe(false);
  expect.soft(/\b\d{1,2}(:\d{2})?\s?(am|pm)\b/i.test(t), 'am/pm time').toBe(false);
  expect.soft(/\b\d{1,2}:\d{2}\b/.test(t), 'clock time').toBe(false);
  expect.soft(/contract/i.test(t), 'contract').toBe(false);
  await ctx.close();
});

test('V-3.1 one primary CTA (email); resume is secondary download', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const primary = page.locator('#content [data-ui=button][data-variant=primary]');
  await expect(primary).toHaveCount(1);
  await expect(primary).toHaveText(/Send an email/);
  await expect(primary).toHaveAttribute('href', MAIL);
  const resume = page.locator('#content [data-ui=button]', { hasText: 'Download Resume' });
  await expect(resume).toHaveCount(1);
  expect(await resume.getAttribute('data-variant')).not.toBe('primary');
  await expect(resume).toHaveAttribute('href', RESUME);
  expect(await resume.getAttribute('download')).not.toBeNull();
  await ctx.close();
});

test('V-3.2 channels: email, LinkedIn, GitHub', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const list = block(page, 'Get in touch').locator('ul[aria-label="Contact channels"] a');
  await expect(list).toHaveCount(3);
  const got = await list.evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') || '' })));
  expect(got.map((x) => x.href)).toEqual([MAIL, 'https://www.linkedin.com/in/thien-le-hoang-074313208/', 'https://github.com/ThienLe0911']);
  for (const x of got.slice(1)) {
    expect.soft(x.target, x.href!).toBe('_blank');
    expect.soft(x.rel, x.href!).toMatch(/noreferrer/);
  }
  await ctx.close();
});

test('V-3.3 resume meta and status line', async ({ browser }) => {
  const { cv } = { cv: await import('../../app/lib/cv') };
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const t = ((await page.locator('#content').textContent()) || '').replace(/\s+/g, ' ');
  expect(t).toContain(`PDF · ${cv.resumeMeta.pages} pages · Updated Dec 2026`);
  expect(t).toContain('Open to remote full-time roles');
  expect(t).not.toContain('Available for work');
  await ctx.close();
});

test('V-3.4 targets ≥ 44px and no overflow at 360', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
  await go(page, '/contact');
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    document.querySelectorAll<HTMLElement>('#content a').forEach((a) => {
      const r = a.getBoundingClientRect();
      if (r.height < 44) out.push(`${a.textContent?.trim()} h=${r.height}`);
      if (r.right > innerWidth + 0.5) out.push(`${a.textContent?.trim()} right=${r.right}`);
    });
    return out;
  });
  expect(bad).toEqual([]);
  await ctx.close();
});

test('V-4.1 what to include: 3 items', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  const li = block(page, 'What to include').locator('li');
  expect((await li.allTextContents()).map((t) => t.replace(/\s+/g, ' ').trim())).toEqual(INCLUDE);
  await ctx.close();
});

test('V-5.1 no cartoon avatar on /contact; images have alt and load', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  await scrollThrough(page);
  const imgs = await page.evaluate(() => Array.from(document.images).map((i) => ({ src: i.currentSrc || i.src, alt: i.alt, w: i.naturalWidth })));
  expect(imgs.filter((i) => /avatar/i.test(i.src))).toEqual([]);
  for (const i of imgs) {
    expect.soft(i.alt.trim(), i.src).not.toBe('');
    expect.soft(i.w, i.src).toBeGreaterThan(0);
  }
  await ctx.close();
});

test('V-5.2 no phone number on any route', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const phone = /(?<![\w/-])(\+?84|0)\s?\d{2,3}[\s.]?\d{3}[\s.]?\d{3,4}\b/; // bỏ qua số trong slug (vd LinkedIn …-074313208)
  for (const r of ROUTES) {
    await go(page, r);
    // Chữ hiển thị + mọi href (tel:, mailto:…). HTML thô có hash/chunk id dễ khớp nhầm.
    const t = await page.evaluate(() => (document.body.textContent || '') + ' ' + Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href')).join(' '));
    expect.soft(phone.exec(t)?.[0] ?? null, r).toBeNull();
    expect.soft(/tel:/i.test(t), `${r} tel:`).toBe(false);
  }
  await ctx.close();
});

test('V-6.1 V-6.2 new resume PDF in place', async ({ request }) => {
  test.skip(!NEW_RESUME_IN_PLACE, 'chờ PDF mới (L5-D1, T4)');
  const res = await request.get(RESUME);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
  const body = await res.body();
  expect(body.subarray(0, 4).toString()).toBe('%PDF');
  expect(body.length).toBeGreaterThan(1000);
  expect(body.length).toBeLessThanOrEqual(1024 * 1024);
  expect(createHash('sha256').update(body).digest('hex')).not.toBe(OLD_PDF_SHA256);
});

test('V-7.1 V-7.2 draw-in once; reduced motion ≤ 10ms', async ({ browser }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    const { ctx, page } = await newPage(browser, { w: 1440, h: 900, reducedMotion });
    await go(page, '/contact');
    await scrollThrough(page);
    const anims = await page.evaluate(() => document.getAnimations().map((a) => { const t = (a.effect as KeyframeEffect).getTiming(); return { it: t.iterations, d: Number(t.duration) }; }));
    expect.soft(anims.filter((a) => a.it === Infinity), `${reducedMotion} infinite`).toEqual([]);
    if (reducedMotion === 'reduce') expect.soft(anims.filter((a) => a.d > 10), 'reduce long').toEqual([]);
    else {
      expect.soft(await block(page, 'Working with me').locator('[data-draw-in]').count(), 'draw-in frame').toBe(1);
      expect.soft(anims.filter((a) => a.it !== 1).length, 'iterations = 1').toBe(0);
    }
    await ctx.close();
  }
});

test('V-7.3 no-JS: every block readable', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, js: false });
  await page.goto('/contact', { waitUntil: 'load' });
  await page.waitForTimeout(900);
  const hidden = await page.evaluate(() => {
    const bad: string[] = [];
    document.querySelectorAll('#content *').forEach((e) => { const cs = getComputedStyle(e); if (cs.display !== 'none' && (parseFloat(cs.opacity) < 0.99 || cs.visibility === 'hidden')) bad.push(e.tagName); });
    return bad;
  });
  expect(hidden).toEqual([]);
  const t = await page.locator('#content').innerText();
  for (const s of [H1, ...H2S, 'GMT+7 (UTC+7)', 'Send an email', 'Download Resume', INCLUDE[2]]) expect.soft(t, s).toContain(s);
  await ctx.close();
});

test('V-8.4 metadata', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/contact');
  expect(await page.title()).toMatch(/^Contact/);
  expect(await page.locator('meta[name=description]').getAttribute('content')).toBe(DESC);
  expect(await page.locator('meta[property="og:image"]').count()).toBeGreaterThan(0);
  await ctx.close();
});
