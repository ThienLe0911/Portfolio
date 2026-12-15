import { test, expect, type Page } from '@playwright/test';
import { newPage, go, scrollThrough } from './helpers';
import { projectStories } from '../../app/lib/caseStudies';

// v2 L3 `first-impression` — Docs/features/portfolio-v2/first-impression/validation.md.
// Số liệu không chép vào test: so trực tiếp với keyResults/cardResults của L2 (L3-BR-1).

const CS = ['myu', 'event-platform', 'myu-id', 'hung-hau-house'];
const CS_TITLES: Record<string, string> = {
  myu: 'myU — Payments & checkout',
  'event-platform': 'Campus event platform',
  'myu-id': 'MyU ID — Identity',
  'hung-hau-house': 'Ngôi Nhà Hùng Hậu — Internal HRM',
};
const H1 = 'I build payment, identity and event systems that stay correct under load.';
const H2S = ['Measured in production', 'Case studies', 'How I work remotely', 'Hiring for a remote team?'];
const PROOF = [
  { slug: 'event-platform', i: 0, fig: '02' },
  { slug: 'event-platform', i: 1, fig: '02' },
  { slug: 'myu', i: 1, fig: '01' },
  { slug: 'myu', i: 0, fig: '01' },
];
const HOW = ['Spec before code', 'AI agents, with review', 'Async by default', 'Measured, not guessed'];
const TITLE_BLOCK = [
  ['Name', 'Le Hoang Thien'],
  ['Role', 'Full-stack Developer'],
  ['Based in', 'Ho Chi Minh City, Vietnam'],
  ['Timezone', 'GMT+7'],
  ['Open to', 'Remote · full-time'],
  ['Owns', 'Payments · Identity · Event systems'],
];
const kr = (slug: string, i: number) => projectStories[slug].keyResults![i].value;
const section = (page: Page, h2: string) => page.locator('section').filter({ has: page.getByRole('heading', { level: 2, name: h2, exact: true }) });

test('V-1.1 / V-1.3 Home: one h1, four h2 in order, Contact CTA last', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(H1);
  const h2 = (await page.locator('#content h2').allInnerTexts()).map((t) => t.trim());
  expect(h2).toEqual(H2S);
  const last = page.locator('#content section').last();
  await expect(last.getByRole('heading', { level: 2 })).toHaveText('Hiring for a remote team?');
  await expect(last.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '/contact');
  await ctx.close();
});

test('V-1.2 V-4.5 V-3.2 Home has no v1 blocks, no 270K, no overlap hours, no phone', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const t = await page.evaluate(() => document.body.innerText);
  for (const gone of ['Growing from front end', 'Work that runs in production', 'What I work with', 'How I got here', 'What I am working on next', 'Featured projects'])
    expect.soft(t, `no "${gone}"`).not.toContain(gone);
  for (const gone of ['270K+', '270,524', '184,908']) expect.soft(t, `no ${gone}`).not.toContain(gone);
  expect.soft(/revenue|\$|VND/i.test(t), 'no revenue').toBe(false);
  expect.soft(/overlap|\bUTC\b|\bPST\b|\bCET\b|\bEST\b|\b\d{1,2}(:\d{2})?\s?(am|pm)\b/i.test(t), 'no overlap / hours').toBe(false);
  const html = await page.content();
  expect.soft(/\+84|0847|tel:/.test(html), 'no phone').toBe(false);
  await ctx.close();
});

test('V-2.1 above the fold at 1440×900: h1, primary CTA, title block GMT+7 + Remote', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const inView = async (sel: string, name?: string) => {
    const loc = name ? page.getByRole('link', { name, exact: true }).first() : page.locator(sel).first();
    const b = await loc.boundingBox();
    return !!b && b.y >= 0 && b.y + b.height <= 900;
  };
  expect.soft(await inView('h1'), 'h1').toBe(true);
  expect.soft(await inView('', 'View case studies'), 'primary CTA').toBe(true);
  for (const v of ['GMT+7', 'Remote · full-time']) {
    const b = await page.locator('dl dd', { hasText: v }).first().boundingBox();
    expect.soft(!!b && b.y + b.height <= 900, `${v} above fold`).toBe(true);
  }
  await ctx.close();
});

test('V-2.2 above the fold at 390×844: h1 and primary CTA', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 390, h: 844 });
  await go(page, '/');
  for (const loc of [page.locator('h1'), page.getByRole('link', { name: 'View case studies', exact: true })]) {
    const b = await loc.boundingBox();
    expect.soft(!!b && b.y >= 0 && b.y + b.height <= 844).toBe(true);
  }
  await ctx.close();
});

test('V-2.3 V-2.4 one primary CTA; Download Resume downloads the PDF', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const primaries = await page.locator('#content [data-ui="button"][data-variant="primary"]').evaluateAll((els) =>
    els.map((e) => ({ t: (e.textContent || '').trim(), href: e.getAttribute('href'), sec: e.closest('section')?.querySelector('h1,h2')?.textContent?.trim() })),
  );
  // BR-4: một CTA chính cho trang (hero); nút "Get in touch" ở khối Contact cuối trang là CTA chuyển đổi của khối đó.
  const hero = primaries.filter((p) => p.sec === H1);
  expect.soft(hero).toEqual([{ t: 'View case studies', href: '/projects', sec: H1 }]);
  expect.soft(primaries.filter((p) => p.sec !== H1 && p.sec !== 'Hiring for a remote team?'), 'no other primary').toEqual([]);
  const dl = page.locator('#content').getByRole('link', { name: 'Download Resume' }).first();
  await expect(dl).toHaveAttribute('href', '/resume/Le-Hoang-Thien-Fullstack-Developer.pdf');
  await expect(dl).toHaveAttribute('download', /.*/);
  await ctx.close();
});

test('V-3.1 title block is a dl with 7 rows in order', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const rows = await page.locator('[data-title-block] dl > div').evaluateAll((ds) =>
    ds.map((d) => [(d.querySelector('dt')?.textContent || '').trim(), (d.querySelector('dd')?.textContent || '').trim()]),
  );
  expect(rows.length).toBe(7);
  expect(rows.slice(0, 6).map(([l, v]) => [l.toLowerCase(), v])).toEqual(TITLE_BLOCK.map(([l, v]) => [l.toLowerCase(), v]));
  expect(rows[6][0].toLowerCase()).toBe('rev.');
  expect(rows[6][1]).toMatch(/^[A-Z][a-z]{2} \d{4}$/);
  await ctx.close();
});

test('V-3.3 title block at 360 sits below CTA without overflow', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
  await go(page, '/');
  const cta = await page.getByRole('link', { name: 'View case studies', exact: true }).boundingBox();
  const tb = await page.locator('[data-title-block]').boundingBox();
  expect(cta && tb && tb.y > cta.y).toBeTruthy();
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(ov).toBeLessThanOrEqual(0);
  await ctx.close();
});

test('V-4.1 → V-4.4 proof: 4 values from L2 keyResults, FIG links, scale line', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const sec = section(page, 'Measured in production');
  const items = sec.locator('ol > li');
  await expect(items).toHaveCount(4);
  for (const [n, p] of PROOF.entries()) {
    const li = items.nth(n);
    await expect.soft(li.locator('[data-proof-value]'), `proof ${n} value`).toHaveText(kr(p.slug, p.i));
    const a = li.getByRole('link');
    await expect.soft(a).toHaveAttribute('href', `/projects/${p.slug}`);
    await expect.soft(a).toContainText(`FIG. ${p.fig}`);
    expect.soft(await a.getAttribute('aria-label'), `proof ${n} accessible name`).toContain(CS_TITLES[p.slug]);
  }
  const scale = (await sec.locator('[data-scale]').innerText()).trim();
  expect.soft(scale).toContain(kr('myu-id', 0));
  expect.soft(scale).toContain(kr('myu', 3));
  expect.soft(scale).toMatch(/223K\+.*317K\+/);
  await a11yClick(page, sec.getByRole('link').first(), '/projects/event-platform');
  await ctx.close();
});

async function a11yClick(page: Page, link: ReturnType<Page['locator']>, url: string) {
  await link.click();
  await page.waitForURL('**' + url);
  await expect(page.locator('h1')).toBeVisible();
}

test('V-5.1 → V-5.3 selected work: 4 case studies in order, FIG labels, card results, links', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const sec = section(page, 'Case studies');
  const items = sec.locator('ul[data-work] > li');
  await expect(items).toHaveCount(4);
  for (const [n, slug] of CS.entries()) {
    const li = items.nth(n);
    await expect.soft(li.locator('h3')).toHaveText(CS_TITLES[slug]);
    await expect.soft(li).toContainText(`FIG. 0${n + 1}`);
    await expect.soft(li).toContainText(projectStories[slug].tagline);
    for (const r of (projectStories[slug].cardResults ?? []).slice(0, 2)) {
      await expect.soft(li, `${slug} result ${r.value}`).toContainText(r.value);
      await expect.soft(li, `${slug} label ${r.label}`).toContainText(r.label);
    }
    const chips = await li.locator('[data-stack] li').allInnerTexts();
    const tech = projectStories[slug].tech ?? [];
    expect.soft(chips.slice(0, 4), `${slug} stack`).toEqual(tech.slice(0, 4));
    if (tech.length > 4) expect.soft(chips[4]).toBe(`+${tech.length - 4}`);
    await expect.soft(li.getByRole('link', { name: /Read case study/ })).toHaveAttribute('href', `/projects/${slug}`);
  }
  const all = sec.getByRole('link', { name: /All work/ });
  await expect(all).toHaveAttribute('href', '/projects');
  expect(await all.getAttribute('data-variant')).not.toBe('primary');
  await items.nth(1).getByRole('link', { name: /Read case study/ }).click();
  await page.waitForURL('**/projects/event-platform');
  await expect(page.locator('h1')).toHaveText(CS_TITLES['event-platform']);
  await ctx.close();
});

test('V-6.1 V-6.2 how I work: 4 items in order, one link to the full section (L4)', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const sec = section(page, 'How I work remotely');
  expect((await sec.locator('h3').allInnerTexts()).map((t) => t.trim())).toEqual(HOW);
  // L4-BR-3: L4 thêm đúng một link tới mục How I work đầy đủ.
  await expect(sec.locator('a')).toHaveCount(1);
  await expect(sec.locator('a')).toHaveAttribute('href', '/timeline#how-i-work');
  await expect(sec).toContainText('Written spec, ADR and impact analysis');
  await ctx.close();
});

test('V-7.1 V-7.2 no cartoon avatar; any img has alt and loads', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  await scrollThrough(page);
  const imgs = await page.evaluate(() => Array.from(document.querySelectorAll('#content img')).map((i) => ({ src: (i as HTMLImageElement).currentSrc || i.getAttribute('src') || '', alt: i.getAttribute('alt'), ok: (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0 })));
  expect.soft(imgs.filter((i) => /avatar/i.test(i.src)), 'no avatar').toEqual([]);
  expect.soft(imgs.filter((i) => i.alt === null || !i.ok), 'img alt + loaded').toEqual([]);
  await ctx.close();
});

test('V-8.1 Home draw-in runs once and finishes', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const tb = page.locator('[data-title-block]');
  const its = await tb.evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.effect?.getComputedTiming().iterations));
  expect(its.length, 'title block draws in').toBeGreaterThan(0);
  for (const it of its) expect.soft(it).toBe(1);
  await scrollThrough(page);
  await page.waitForTimeout(2500);
  const st = await page.evaluate(() => ({
    unfinished: document.getAnimations().filter((a) => a.playState === 'running').length,
    infinite: document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity).length,
  }));
  expect.soft(st.infinite).toBe(0);
  expect.soft(st.unfinished).toBe(0);
  await ctx.close();
});

test('V-8.2 reduced motion: no animation longer than 10 ms', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, reducedMotion: 'reduce' });
  await go(page, '/');
  await scrollThrough(page);
  const long = await page.evaluate(() => document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration) > 10).length);
  expect(long).toBe(0);
  await ctx.close();
});

test('V-8.3 without JS: every block readable', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, js: false });
  await page.goto('/');
  const t = await page.evaluate(() => document.body.innerText);
  const want = [H1, ...TITLE_BLOCK.map((r) => r[1]), ...PROOF.map((p) => kr(p.slug, p.i)), kr('myu-id', 0), kr('myu', 3), ...Object.values(CS_TITLES), ...HOW, 'Get in touch', 'Download Resume'];
  for (const w of want) expect.soft(t, `no-JS contains ${w}`).toContain(w);
  await ctx.close();
});
