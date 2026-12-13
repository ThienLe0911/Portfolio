import { test, expect } from '@playwright/test';
import { newPage, go, OK_ROUTES, record } from './helpers';

test('AC-3 computed fonts per role on all routes (v2: Space Grotesk / Inter / JetBrains Mono), no v1 fonts', async ({ browser }) => {
  const { ctx, page } = await newPage(browser);
  const report: any = {};
  for (const r of OK_ROUTES) {
    await go(page, r);
    const res = await page.evaluate(() => {
      const fam = (el: Element) => getComputedStyle(el).fontFamily;
      const first = (sel: string) => document.querySelector(sel);
      const all = new Map<string, number>();
      document.querySelectorAll('body *').forEach((el) => { const f = fam(el); all.set(f, (all.get(f) || 0) + 1); });
      const mono = Array.from(document.querySelectorAll('.font-mono')).slice(0, 3).map(fam);
      return {
        h1: fam(first('h1')!), h2: first('h2') ? fam(first('h2')!) : null, h3: first('h3') ? fam(first('h3')!) : null,
        body: fam(document.body), p: (() => { const ps = Array.from(document.querySelectorAll('main p')).filter((e) => (e.textContent || '').length > 80); return ps[0] ? fam(ps[0]) : null; })(),
        mono, distinct: Array.from(all.entries()),
        faces: Array.from(document.fonts).filter((f) => f.status === 'loaded').map((f) => f.family),
      };
    });
    report[r] = res;
    expect.soft(res.h1, `${r} h1`).toMatch(/space[_ ]grotesk/i);
    if (res.h2) expect.soft(res.h2, `${r} h2`).toMatch(/space[_ ]grotesk/i);
    expect.soft(res.body, `${r} body`).toMatch(/inter/i);
    if (res.p) expect.soft(res.p, `${r} p`).toMatch(/inter/i);
    for (const m of res.mono) expect.soft(m, `${r} mono`).toMatch(/jetbrains/i);
    for (const [f] of res.distinct) expect.soft(f, `${r} family`).not.toMatch(/sora|manrope/i);
  }
  // CSS source grep
  const css: string[] = await page.evaluate(async () => {
    const urls = Array.from(document.querySelectorAll('link[rel=stylesheet]')).map((l) => (l as HTMLLinkElement).href);
    return Promise.all(urls.map((u) => fetch(u).then((r) => r.text())));
  });
  const hasV1 = css.some((t) => /font-family:[^;}]*\b(Sora|Manrope)\b/i.test(t));
  report.cssHasV1Fonts = hasV1;
  expect.soft(hasV1, 'stylesheets mention v1 fonts').toBe(false);
  record('ac3-fonts', report);
  await ctx.close();
});
