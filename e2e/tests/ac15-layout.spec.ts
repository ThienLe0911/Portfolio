import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { ROUTES, VIEWPORTS, SCHEMES, SHOTS, slugOf, newPage, watch, go, scrollThrough, effectiveTheme, toggleTheme, record } from './helpers';

const overflowInfo = () => {
  const iw = innerWidth;
  const culprits: string[] = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > iw + 1) culprits.push(`${el.tagName.toLowerCase()}.${String((el as HTMLElement).className).slice(0, 60)} right=${Math.round(r.right)}`);
  });
  return { sw: document.documentElement.scrollWidth, bsw: document.body.scrollWidth, iw, culprits: culprits.slice(0, 5) };
};

for (const r of ROUTES) for (const v of VIEWPORTS) for (const s of SCHEMES) {
  test(`AC-15 overflow+console+shot ${r} ${v.name} ${s}`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: v.width, h: v.height, scheme: s });
    const w = watch(page);
    const resp = await go(page, r);
    expect(resp!.status()).toBe(r === '/projects/nope' ? 404 : 200);
    expect(await effectiveTheme(page)).toBe(s);
    const before = await page.evaluate(overflowInfo);
    await scrollThrough(page);
    const after = await page.evaluate(overflowInfo);
    expect.soft(after.sw, JSON.stringify(after)).toBeLessThanOrEqual(after.iw);
    expect.soft(before.sw, 'before scroll ' + JSON.stringify(before)).toBeLessThanOrEqual(before.iw);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `${slugOf(r)}__${v.name}__${s}.png`), fullPage: true });
    const errs = w.errors.filter((e) => !(r === '/projects/nope' && /404/.test(e)));
    const bad = w.bad.filter((e) => !(r === '/projects/nope' && e.startsWith('404') && e.endsWith(r)));
    expect.soft(errs, 'console').toEqual([]);
    expect.soft(bad, 'network 4xx/5xx').toEqual([]);
    await ctx.close();
  });
}

for (const r of ROUTES) for (const v of VIEWPORTS) {
  test(`AC-15/AC-1 overflow after TOGGLE light->dark ${r} ${v.name}`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: v.width, h: v.height, scheme: 'light' });
    await go(page, r);
    await toggleTheme(page);
    expect(await effectiveTheme(page)).toBe('dark');
    await scrollThrough(page);
    const o = await page.evaluate(overflowInfo);
    expect.soft(o.sw, JSON.stringify(o)).toBeLessThanOrEqual(o.iw);
    await ctx.close();
  });
}
