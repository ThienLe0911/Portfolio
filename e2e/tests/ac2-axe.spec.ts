import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ROUTES, SCHEMES, newPage, go, scrollThrough, record } from './helpers';

const all: any = {};
for (const r of ROUTES) for (const s of SCHEMES) for (const w of [360, 1440]) {
  test(`AC-2 axe wcag2a+aa ${r} ${s} ${w}`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w, h: w === 360 ? 800 : 900, scheme: s });
    await go(page, r);
    await scrollThrough(page);
    await page.waitForTimeout(500);
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const v = res.violations.map((x) => ({ id: x.id, impact: x.impact, help: x.help, nodes: x.nodes.slice(0, 6).map((n) => ({ target: n.target, summary: n.failureSummary?.split('\n').slice(0, 3).join(' | ') })), count: x.nodes.length }));
    record(`axe__${r.replace(/\//g, '_')}__${s}__${w}`, { passes: res.passes.length, violations: v, incomplete: res.incomplete.map((i) => ({ id: i.id, n: i.nodes.length })) });
    expect.soft(v, JSON.stringify(v, null, 1)).toEqual([]);
    await ctx.close();
  });
}
