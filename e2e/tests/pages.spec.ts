import { test, expect, Page } from '@playwright/test';
import { newPage, go, SLUGS, VIEWPORTS, record, scrollThrough } from './helpers';

test('AC-9 /projects columns per viewport', async ({ browser }) => {
  const res: any = {};
  for (const v of VIEWPORTS) {
    const { ctx, page } = await newPage(browser, { w: v.width, h: v.height });
    await go(page, '/projects');
    await scrollThrough(page);
    const cols = await page.evaluate(() => {
      const ul = document.querySelector('[role=status]')!.nextElementSibling as HTMLElement;
      const tracks = getComputedStyle(ul).gridTemplateColumns.split(' ').length;
      const lefts = new Set(Array.from(ul.children).map((c) => Math.round(c.getBoundingClientRect().left)));
      return { tracks, distinctLeft: lefts.size, items: ul.children.length };
    });
    res[v.name] = cols;
    await ctx.close();
  }
  console.log('columns:', JSON.stringify(res));
  expect.soft(res['360'].distinctLeft).toBe(1);
  expect.soft(res['768'].distinctLeft).toBe(2);
  expect.soft(res['1024'].distinctLeft).toBeGreaterThanOrEqual(2);
  expect.soft(res['1440'].distinctLeft).toBeGreaterThanOrEqual(2);
});

test('AC-9 filter chips, status line, cards content, Face Verification Concept', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const group = page.getByRole('group', { name: 'Filter projects' });
  const chips = await group.getByRole('button').allInnerTexts();
  console.log('chips:', JSON.stringify(chips));
  expect.soft(chips.map((c) => c.trim())).toEqual(['Featured', 'Identity', 'Platform', 'Internal Tools']);
  await expect(group.getByRole('button', { name: 'Featured' })).toHaveAttribute('aria-pressed', 'true');
  const report: any = {};
  for (const c of chips) {
    await group.getByRole('button', { name: c.trim(), exact: true }).click();
    await expect(group.getByRole('button', { name: c.trim(), exact: true })).toHaveAttribute('aria-pressed', 'true');
    for (const o of chips.filter((x) => x !== c)) await expect.soft(group.getByRole('button', { name: o.trim(), exact: true })).toHaveAttribute('aria-pressed', 'false');
    const info = await page.evaluate(() => {
      const ul = document.querySelector('[role=status]')!.nextElementSibling as HTMLElement | null;
      const cards = ul ? Array.from(ul.children).map((li) => (li.querySelector('h2,h3')?.textContent || '').trim()) : [];
      const status = (document.querySelector('[role=status]')?.textContent || '').trim();
      const empty = Array.from(document.querySelectorAll('p')).some((p) => /No case studies in this category/.test(p.textContent || ''));
      const fv = Array.from(document.querySelectorAll('h2,h3')).find((h) => /Face Verification/.test(h.textContent || ''));
      const explorerUl = document.querySelector('[role=status]')!.nextElementSibling as HTMLElement | null;
      const inGrid = !!(fv && explorerUl && explorerUl.contains(fv));
      return { cards, status, empty, fvVisible: !!fv && fv.getBoundingClientRect().height > 0, fvInGrid: inGrid };
    });
    report[c] = info;
    expect.soft(info.status, `status ${c}`).toContain(c.trim());
    const n = info.cards.length;
    expect.soft(info.status, `status count ${c}`).toMatch(new RegExp(n === 1 ? '^1 case study' : `^${n} case studies`));
    expect.soft(info.fvVisible, `Face Verification stays visible under chip ${c}`).toBe(true);
    expect.soft(info.fvInGrid, 'FV not in filtered grid').toBe(false);
  }
  console.log('chip report:', JSON.stringify(report, null, 1));
  record('ac9-chips', report);
  // Featured has 4 cards; Face Verification Concept block
  await group.getByRole('button', { name: 'Featured' }).click();
  expect.soft(report['Featured'].cards).toEqual(['myU', 'MyU ID', 'Events Platform', 'Hung Hau House']);
  // Cards content
  const cards = await page.evaluate(() => Array.from((document.querySelector('[role=status]')!.nextElementSibling as HTMLElement).children).map((li) => ({
    title: (li.querySelector('h2,h3')?.textContent || '').trim(),
    text: (li as HTMLElement).innerText.replace(/\n+/g, ' | '),
    caseLink: Array.from(li.querySelectorAll('a')).filter((a) => /\/projects\/[a-z-]+$/.test(a.getAttribute('href') || '')).map((a) => a.getAttribute('href')),
    tags: li.querySelectorAll('li, span').length,
  })));
  console.log('cards:', JSON.stringify(cards, null, 1));
  for (const c of cards) {
    expect.soft(c.caseLink.length, `${c.title} case study link`).toBeGreaterThan(0);
    const metricsPart = c.text.split('| Open case study')[0].split(/\+\d \|/).pop()!;
    expect.soft(/[a-z][A-Z][a-z]+\s*\|/.test(metricsPart.replace(/TypeScript|JavaScript|GitHub|TanStack|MyU/g, '')), `${c.title} camelCase metric labels: ${metricsPart}`).toBe(false);
  }
  // Concept block
  const concept = await page.evaluate(() => {
    const fv = Array.from(document.querySelectorAll('h2,h3')).find((h) => /Face Verification/.test(h.textContent || ''))!;
    const box = fv.closest('section, article, div')!.parentElement!;
    return { text: (box as HTMLElement).innerText.replace(/\n+/g, ' | ').slice(0, 400), links: Array.from(box.querySelectorAll('a')).map((a) => a.getAttribute('href')) };
  });
  console.log('concept:', JSON.stringify(concept));
  expect.soft(concept.text).toMatch(/Concept/);
  await ctx.close();
});

test('AC-9 each project card link navigates to the right slug; Open live has new-tab+noreferrer', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects');
  const map = await page.evaluate(() => Array.from((document.querySelector('[role=status]')!.nextElementSibling as HTMLElement).children).map((li) => ({ t: (li.querySelector('h2,h3')?.textContent || '').trim(), href: Array.from(li.querySelectorAll('a')).map((a) => a.getAttribute('href')).filter((h) => /^\/projects\//.test(h || ''))[0] })));
  expect(map.map((m) => m.href)).toEqual(['/projects/myu', '/projects/myu-id', '/projects/events', '/projects/hung-hau-house']);
  for (const m of map) {
    await go(page, '/projects');
    await page.locator('[role=status] + ul > li').filter({ has: page.getByRole('heading', { name: m.t, exact: true }) }).getByRole('link', { name: /Open case study/ }).click();
    await page.waitForURL('**' + m.href);
    await expect(page.locator('h1')).toContainText(m.t);
  }
  await ctx.close();
});

test('AC-10 five slugs 200, bad slug 404 with link to /projects, h1 count', async ({ browser, request }) => {
  for (const s of SLUGS) expect.soft((await request.get('/projects/' + s)).status(), s).toBe(200);
  expect((await request.get('/projects/nope')).status()).toBe(404);
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const resp = await page.goto('/projects/nope');
  expect(resp!.status()).toBe(404);
  const links = await page.locator('main a, #content a').evaluateAll((as) => as.map((a) => [a.textContent?.trim(), a.getAttribute('href')]));
  console.log('404 page links:', JSON.stringify(links), '| h1:', await page.locator('h1').allInnerTexts());
  expect.soft(links.some((l) => l[1] === '/projects')).toBe(true);
  expect.soft(await page.locator('h1').count()).toBe(1);
  // Other 404 (unknown top-level)
  const r2 = await page.goto('/nope-route'); expect.soft(r2!.status()).toBe(404);
  await ctx.close();
});

for (const w of [360, 1440]) {
  test(`AC-10 detail pages @${w}: anchor nav 6 items, anchors land un-obscured, scroll-spy, metrics, related, back-link, external links`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w, h: w === 360 ? 800 : 900 });
    const out: any = {};
    for (const s of SLUGS) {
      await go(page, '/projects/' + s);
      const nav = page.getByRole('navigation', { name: 'On this page' });
      const labels = (await nav.getByRole('link').allInnerTexts()).map((x) => x.trim());
      expect.soft(labels, `${s} anchor labels`).toEqual(['Overview', 'Problem', 'Architecture', 'Challenges', 'Trade-offs', 'Results']);
      expect.soft(await page.locator('h1').count(), `${s} h1 count`).toBe(1);
      // back-link
      const back = page.locator('a[href="/projects"]', { hasText: /All projects/ }).first();
      await expect.soft(back, `${s} back link`).toBeVisible();
      // Highlights placeholder gone
      expect.soft(/Highlights/.test(await page.evaluate(() => document.body.innerText)), `${s} Highlights`).toBe(false);
      // Related
      const related = await page.evaluate(() => { const h = Array.from(document.querySelectorAll('h2')).find((x) => /Related projects/.test(x.textContent || '')); if (!h) return null; const sec = h.closest('section')!; return Array.from(sec.querySelectorAll('a')).map((a) => a.getAttribute('href')); });
      expect.soft(related && related.length > 0, `${s} related`).toBeTruthy();
      expect.soft(related?.some((h) => h === '/projects/' + s), `${s} related should exclude self`).toBeFalsy();
      // metrics readable
      const metrics = await page.evaluate(() => { const h = Array.from(document.querySelectorAll('h2,h3,p')).find((x) => /By the numbers|Metrics/i.test(x.textContent || '')); if (!h) return null; const box = h.closest('section') || h.parentElement!; return (box as HTMLElement).innerText.replace(/\n+/g, ' | '); });
      console.log(`${s} metrics: ${metrics}`);
      if (s !== 'face-verification' && s !== 'hung-hau-house') expect.soft(metrics, `${s} metrics exist`).toBeTruthy();
      if (metrics) expect.soft(/[a-z][A-Z]/.test(metrics.replace(/(MyU|myU|OTPs|GitHub|JavaScript|TypeScript)/g, '')), `${s} camelCase in metrics: ${metrics}`).toBe(false);
      // Click each anchor
      const ids: any[] = [];
      for (const label of labels) {
        await nav.getByRole('link', { name: label, exact: true }).click();
        await page.waitForTimeout(900);
        const r = await page.evaluate((id) => {
          const target = document.getElementById(id)!;
          const h = (target.matches('h1,h2,h3') ? target : target.querySelector('h1,h2,h3')) as HTMLElement | null;
          const box = (h || target).getBoundingClientRect();
          const hdr = document.querySelector('header')!.getBoundingClientRect().bottom;
          const nv = document.querySelector('nav[aria-label="On this page"]') as HTMLElement;
          const nr = nv.getBoundingClientRect();
          const sticky = getComputedStyle(nv).position === 'sticky';
          const horizontal = nr.width > innerWidth * 0.6;
          const coverBottom = Math.max(hdr, sticky && horizontal ? nr.bottom : 0);
          const x = box.left + 10, y = box.top + Math.min(box.height / 2, 10);
          const top = document.elementFromPoint(Math.max(0, Math.min(innerWidth - 1, x)), Math.max(0, Math.min(innerHeight - 1, y)));
          const covered = !!top && !!top.closest('header, nav[aria-label="On this page"]');
          const active = Array.from(nv.querySelectorAll('[aria-current]')).map((a) => a.textContent?.trim());
          return { id, hash: location.hash, headingTop: Math.round(box.top), coverBottom: Math.round(coverBottom), covered, active, sy: Math.round(scrollY), maxScroll: Math.round(document.documentElement.scrollHeight - innerHeight) };
        }, label.toLowerCase());
        ids.push(r);
        expect.soft(r.hash, `${s} hash for ${label}`).toBe('#' + label.toLowerCase());
        expect.soft(r.covered, `${s} ${label} heading covered by sticky: ${JSON.stringify(r)}`).toBe(false);
        expect.soft(r.headingTop, `${s} ${label} heading top ${r.headingTop} < sticky bottom ${r.coverBottom}`).toBeGreaterThanOrEqual(r.coverBottom - 1);
        expect.soft(r.active, `${s} ${label} spy`).toEqual([label]);
      }
      out[s] = ids;
      // scroll-spy by scrolling (not clicking)
      await go(page, '/projects/' + s);
      const spy: any[] = [];
      for (const id of ['problem', 'architecture', 'challenges', 'trade-offs', 'results']) {
        await page.evaluate((i) => { const el = document.getElementById(i)!; window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' as ScrollBehavior }); }, id);
        await page.waitForTimeout(500);
        const act = await page.evaluate(() => Array.from(document.querySelectorAll('nav[aria-label="On this page"] [aria-current]')).map((a) => a.textContent?.trim()));
        spy.push([id, act]);
      }
      console.log(`${s}@${w} scroll-spy:`, JSON.stringify(spy));
      for (const [id, act] of spy) expect.soft(act, `${s}@${w} spy on scroll to ${id}`).toEqual([id === 'trade-offs' ? 'Trade-offs' : id[0].toUpperCase() + id.slice(1)]);
      // external links
      const ext = await page.evaluate(() => Array.from(document.querySelectorAll('a')).filter((a) => /^https?:/.test(a.getAttribute('href') || '') && new URL(a.href).origin !== location.origin).map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel, text: a.textContent?.trim() })));
      for (const e of ext) { expect.soft(e.target, `${s} ${e.href} target`).toBe('_blank'); expect.soft(e.rel, `${s} ${e.href} rel`).toMatch(/noreferrer/); }
      const nonHttp = await page.evaluate(() => Array.from(document.querySelectorAll('a')).filter((a) => /^(?!https?:|\/|#|mailto:)/.test(a.getAttribute('href') || '')).map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel, text: a.textContent?.trim() })));
      console.log(`${s} ext:`, JSON.stringify(ext), 'other-scheme:', JSON.stringify(nonHttp));
    }
    record(`ac10-anchors-${w}`, out);
    await ctx.close();
  });
}

test('AC-10 anchor nav works without JS (plain hash links)', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, js: false });
  await go(page, '/projects/myu');
  await page.locator('nav[aria-label="On this page"] a[href="#results"]').click();
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => location.hash)).toBe('#results');
  await ctx.close();
});

test('AC-11 timeline order new->old, single column on 360, no slug chip', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const t = await page.evaluate(() => document.body.innerText);
  const i = [t.indexOf('NOW'), t.search(/OCT 2024/i), t.search(/FEB 2022/i), t.indexOf('EDUCATION')];
  console.log('order idx', i);
  expect.soft(i.every((x) => x >= 0)).toBe(true);
  expect.soft([...i].sort((a, b) => a - b)).toEqual(i);
  expect.soft(/\bslug\b/i.test(t)).toBe(false);
  expect.soft(/Milestones from/i.test(t)).toBe(false);
  // case study links
  const links = await page.evaluate(() => Array.from(document.querySelectorAll('#content a[href^="/projects/"]')).map((a) => [a.textContent?.trim(), a.getAttribute('href')]));
  console.log('timeline case links:', JSON.stringify(links));
  expect.soft(links.map((l) => l[1])).toEqual(expect.arrayContaining(['/projects/myu', '/projects/hung-hau-house']));
  await ctx.close();
  for (const [w, cols] of [[360, 1], [768, 1]] as const) {
    const m = await newPage(browser, { w, h: 800 });
    await go(m.page, '/timeline');
    const geo = await m.page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('#content li, #content article')).filter((e) => /OCT 2024|FEB 2022|NOW/i.test((e as HTMLElement).innerText.slice(0, 40)));
      return items.map((e) => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), w: Math.round(r.width), t: Math.round(r.top + scrollY) }; });
    });
    console.log(`timeline geometry @${w}:`, JSON.stringify(geo));
    expect.soft(geo.length, `items @${w}`).toBeGreaterThanOrEqual(3);
    expect.soft(new Set(geo.map((g) => g.l)).size, `distinct left @${w}`).toBe(1);
    expect.soft(geo.every((g, k) => k === 0 || g.t > geo[k - 1].t), 'monotonic top').toBe(true);
    await m.ctx.close();
  }
});

test('AC-12 resume asset 200 application/pdf; Resume buttons Nav/Hero/Contact(/drawer) download; mailto & external', async ({ browser, request }) => {
  const url = '/resume/Le-Hoang-Thien-Fullstack-Developer.pdf';
  const head = await request.head(url); const get = await request.get(url);
  console.log('HEAD', head.status(), head.headers()['content-type'], '| GET', get.status(), get.headers()['content-type'], get.headers()['content-length'], (await get.body()).subarray(0, 5).toString());
  expect(head.status()).toBe(200); expect(get.status()).toBe(200);
  expect(get.headers()['content-type']).toContain('application/pdf');
  expect((await get.body()).subarray(0, 4).toString()).toBe('%PDF');
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const clickDownload = async (loc: ReturnType<Page['locator']>, label: string) => {
    await expect.soft(loc, label).toBeVisible();
    expect.soft(await loc.getAttribute('href'), label + ' href').toBe(url);
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), loc.click()]);
    const p = await dl.path();
    const size = (await import('fs')).statSync(p!).size;
    console.log(label, '=> download', dl.suggestedFilename(), size, 'bytes');
    expect.soft(dl.suggestedFilename(), label).toBe('Le-Hoang-Thien-Fullstack-Developer.pdf');
    expect.soft(size, label + ' size').toBeGreaterThan(1000);
    expect.soft(dl.url(), label).toContain(url);
  };
  await go(page, '/');
  await clickDownload(page.locator('header').getByRole('link', { name: /Resume/ }), 'Nav@Home');
  await clickDownload(page.locator('#content').getByRole('link', { name: /Download Resume/ }).first(), 'Hero@Home');
  await go(page, '/contact');
  await clickDownload(page.locator('header').getByRole('link', { name: /Resume/ }), 'Nav@Contact');
  await clickDownload(page.locator('#content').getByRole('link', { name: /Download Resume/ }).first(), 'Contact page');
  // every resume link in every page
  for (const r of ['/', '/projects', '/timeline', '/contact', '/projects/myu']) {
    await go(page, r);
    const hrefs = await page.evaluate(() => Array.from(document.querySelectorAll('a')).filter((a) => /resume|\.pdf/i.test(a.getAttribute('href') || '') ).map((a) => [a.textContent?.trim(), a.getAttribute('href'), a.hasAttribute('download')]));
    console.log(r, 'resume links', JSON.stringify(hrefs));
    for (const h of hrefs) expect.soft(h[1], r).toBe(url);
  }
  // Contacts
  await go(page, '/contact');
  const c = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>('#content a, footer a')).filter((a) => /^(mailto:|https?:)/.test(a.getAttribute('href') || '')).map((a) => ({ t: a.textContent?.trim(), href: a.getAttribute('href'), target: a.target, rel: a.rel, where: a.closest('footer') ? 'footer' : 'main' })));
  console.log('contact links:', JSON.stringify(c));
  for (const x of c) {
    if (x.href!.startsWith('mailto:')) expect.soft(x.href).toBe('mailto:lehollo09112000@gmail.com');
    else { expect.soft(x.target, x.href!).toBe('_blank'); expect.soft(x.rel, x.href!).toMatch(/noreferrer/); }
  }
  expect.soft(c.filter((x) => /linkedin/.test(x.href!)).map((x) => x.href)).toEqual(expect.arrayContaining(['https://www.linkedin.com/in/thien-le-hoang-074313208/']));
  expect.soft(c.filter((x) => /github/.test(x.href!)).map((x) => x.href).join()).toMatch(/github\.com\/ThienLe0911/);
  expect.soft(c.some((x) => x.where === 'footer'), 'footer contact links').toBe(true);
  // External links open in a new tab: click LinkedIn in contact main
  const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 5000 }), page.locator('#content').getByRole('link', { name: /linkedin/i }).first().click()]);
  console.log('new tab URL:', pop.url());
  expect.soft(pop.url()).toMatch(/linkedin\.com/);
  await ctx.close();
});

test('External links on every route have target=_blank + rel noreferrer (site-wide)', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const bad: any[] = []; const seen = new Set<string>();
  for (const r of ['/', '/projects', '/projects/myu', '/projects/myu-id', '/projects/events', '/projects/hung-hau-house', '/projects/face-verification', '/timeline', '/contact']) {
    await go(page, r);
    const ext = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).filter((a) => { const h = a.getAttribute('href')!; return /^(https?:|[a-z][a-z0-9+.-]*:)/i.test(h) && !h.startsWith('mailto:') && (!/^https?:/.test(h) || new URL(h).origin !== location.origin); }).map((a) => ({ href: a.getAttribute('href'), target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })));
    for (const e of ext) { seen.add(e.href!); if (e.target !== '_blank' || !/noreferrer/.test(e.rel) || !/noopener|noreferrer/.test(e.rel)) bad.push({ r, ...e }); }
  }
  console.log('external hrefs seen:', JSON.stringify(Array.from(seen)));
  expect(bad).toEqual([]);
  await ctx.close();
});
