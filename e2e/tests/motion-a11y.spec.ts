import { test, expect } from '@playwright/test';
import { newPage, go, OK_ROUTES, ROUTES, VIEWPORTS, scrollThrough, record } from './helpers';

test('AC-14 reduced motion: content visible immediately, no reveal hidden state, no transition/animation durations', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, reducedMotion: 'reduce' });
  const report: any = {};
  for (const r of ROUTES) {
    await page.goto(r, { waitUntil: 'load' });
    await page.waitForTimeout(150); // right after hydration, WITHOUT scrolling
    const res = await page.evaluate(() => {
      const hidden = document.querySelectorAll('[data-reveal="hidden"]').length;
      const lowOpacity: string[] = [];
      document.querySelectorAll('#content *').forEach((e) => { const cs = getComputedStyle(e); if (parseFloat(cs.opacity) < 0.99 && cs.display !== 'none') lowOpacity.push(e.tagName + '.' + String((e as HTMLElement).className).slice(0, 40)); });
      const slow: string[] = [];
      const secs = (v: string) => Math.max(...v.split(',').map((x) => (x.trim().endsWith('ms') ? parseFloat(x) / 1000 : parseFloat(x)) || 0));
      document.querySelectorAll('*').forEach((e) => { const cs = getComputedStyle(e); const d = Math.max(secs(cs.transitionDuration), secs(cs.animationDuration)); if (d > 0.011) slow.push(`${e.tagName}.${String((e as HTMLElement).className).slice(0, 40)} ${d}s`); });
      const anims = document.getAnimations().map((a) => ({ n: (a as any).animationName || (a as any).transitionProperty, d: a.effect?.getComputedTiming().duration, state: a.playState }));
      const reveals = document.querySelectorAll('[data-reveal]').length;
      return { hidden, reveals, lowOpacity: lowOpacity.slice(0, 5), slow: Array.from(new Set(slow)).slice(0, 8), anims, scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior };
    });
    report[r] = res;
    expect.soft(res.hidden, `${r} data-reveal=hidden`).toBe(0);
    expect.soft(res.lowOpacity, `${r} low-opacity elements`).toEqual([]);
    expect.soft(res.slow, `${r} elements with transition/animation >10ms`).toEqual([]);
    expect.soft(res.anims.filter((a) => (a.d as number) > 20 && a.state === 'running'), `${r} running animations`).toEqual([]);
  }
  record('ac14-reduced', report);
  console.log('reduced-motion scroll-behavior:', report['/'].scrollBehavior);
  // client-side nav under reduced motion: no page-in animation
  await go(page, '/');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' }).click(); // v2 L1: nhãn nav 'Projects' → 'Work'
  await page.waitForURL('**/projects');
  const anims = await page.evaluate(() => document.getAnimations().filter((a) => (a.effect?.getComputedTiming().duration as number) > 20).map((a) => (a as any).animationName));
  expect.soft(anims, 'animations after client nav (reduce)').toEqual([]);
  // drawer under reduced motion
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole('button', { name: 'Open menu' }).click();
  const dur = await page.evaluate(() => getComputedStyle(document.getElementById('mobile-menu')!).animationDuration);
  console.log('drawer animationDuration (reduce):', dur);
  expect.soft(parseFloat(dur) * (dur.endsWith('ms') ? 0.001 : 1)).toBeLessThan(0.02);
  await ctx.close();
});

test('AC-14/AC-10 default motion (no-preference): reveal works, ends in visible state, does not hide content permanently', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const before = await page.evaluate(() => document.querySelectorAll('[data-reveal="hidden"]').length);
  await scrollThrough(page);
  const after = await page.evaluate(() => ({ hidden: document.querySelectorAll('[data-reveal="hidden"]').length, shown: document.querySelectorAll('[data-reveal="shown"]').length }));
  console.log('reveal hidden before scroll:', before, '-> after scroll', JSON.stringify(after));
  expect.soft(after.hidden).toBe(0);
  const durs = await page.evaluate(() => { const e = document.querySelector('[data-reveal="shown"]'); if (!e) return null; const cs = getComputedStyle(e); return { dur: cs.transitionDuration, ease: cs.transitionTimingFunction, props: cs.transitionProperty }; });
  console.log('reveal transition:', JSON.stringify(durs));
  await ctx.close();
});

test('AC-14 JS disabled: Home content fully visible (no reveal hiding), all sections present', async ({ browser }) => {
  for (const r of ['/', '/projects', '/projects/myu', '/timeline', '/contact']) {
    const { ctx, page } = await newPage(browser, { w: 1440, h: 900, js: false, scheme: 'dark' });
    await page.goto(r, { waitUntil: 'load' });
    await page.waitForTimeout(900); // CSS entrance animation (0.36s) must have ended
    const res = await page.evaluate(() => {
      const bad: string[] = [];
      document.querySelectorAll('#content *').forEach((e) => { const cs = getComputedStyle(e); if (cs.display !== 'none' && (parseFloat(cs.opacity) < 0.99 || cs.visibility === 'hidden')) bad.push(e.tagName + '.' + String((e as HTMLElement).className).slice(0, 40)); });
      return { bad: bad.slice(0, 5), text: document.body.innerText, bg: getComputedStyle(document.body).backgroundColor };
    });
    expect.soft(res.bad, `${r} hidden elements w/o JS`).toEqual([]);
    expect.soft(res.bg, `${r} dark via CSS w/o JS`).toBe('rgb(14, 26, 43)');
    if (r === '/') for (const t of ['I build payment, identity and event systems that stay correct under load.', 'GMT+7', 'Remote · full-time', 'Measured in production', '0 errors', '1.3 s → 0.23 s', '260+', '3 → 1', '223K+', '317K+', 'Case studies', 'Campus event platform', 'How I work remotely', 'Async by default', 'Get in touch', 'Download Resume'])
      expect.soft(res.text, `Home (no JS) contains ${t}`).toContain(t);
    // v2 L4: /timeline đọc đủ khi tắt JS (V-6.3). textContent vì nhãn nhóm skills viết hoa bằng CSS.
    if (r === '/timeline') {
      const raw = await page.evaluate(() => (document.body.textContent || '').replace(/\s+/g, ' '));
      for (const t of ['From front-end foundations to owning payment, identity and event systems', 'HungHau Holdings', 'DXC Technology Vietnam', 'Spec before code', 'AI agents, with review', 'Safe rollouts', 'Measured, not guessed', 'Async by default', 'Languages', 'Backend', 'Frontend', 'Mobile', 'Data', 'Integrations', 'DevOps & QA', 'Master of Computer Science', 'AWS Certified Cloud Practitioner'])
        expect.soft(raw, `/timeline (no JS) contains ${t}`).toContain(t);
    }
    if (r === '/projects') for (const t of ['myU — Payments & checkout', 'Campus event platform', 'MyU ID — Identity', 'Ngôi Nhà Hùng Hậu — Internal HRM']) expect.soft(res.text, `/projects (no JS) ${t}`).toContain(t);
    await ctx.close();
  }
});

test('A11y structure: one h1, heading order, landmarks, skip link target, img alt, nav aria', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const out: any = {};
  for (const r of ROUTES) {
    await go(page, r);
    const s = await page.evaluate(() => {
      const hs = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) => +h.tagName[1]);
      const skips: number[] = []; hs.forEach((l, i) => { if (i > 0 && l > hs[i - 1] + 1) skips.push(i); });
      const skip = document.querySelector('a[href="#content"]');
      return { h1: hs.filter((x) => x === 1).length, order: hs.join(''), skipsAt: skips, main: document.querySelectorAll('main').length, header: document.querySelectorAll('body > header').length, footer: document.querySelectorAll('footer').length, navs: Array.from(document.querySelectorAll('nav')).map((n) => n.getAttribute('aria-label')), contentEl: !!document.getElementById('content'), mainRole: document.querySelectorAll('[role=main]').length, noAlt: Array.from(document.images).filter((i) => i.getAttribute('alt') === null).length, lang: document.documentElement.lang, hasSkip: !!skip };
    });
    out[r] = s;
    expect.soft(s.h1, `${r} h1`).toBe(1);
    expect.soft(s.skipsAt, `${r} heading level skips (order ${s.order})`).toEqual([]);
    expect.soft(s.main + s.mainRole, `${r} <main> landmark count`).toBe(1);
    expect.soft(s.header, `${r} header`).toBe(1); expect.soft(s.footer, `${r} footer`).toBe(1);
    expect.soft(s.contentEl && s.hasSkip, `${r} skip link + #content`).toBe(true);
    expect.soft(s.noAlt).toBe(0);
    expect.soft(s.lang).toBe('en');
  }
  record('a11y-structure', out);
  console.log('nav labels per route:', JSON.stringify(Object.fromEntries(Object.entries(out).map(([k, v]: any) => [k, v.navs]))));
  // skip link works
  await go(page, '/');
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement?.textContent);
  expect.soft(focused).toMatch(/Skip to content/);
  const box = await page.evaluate(() => { const r = document.activeElement!.getBoundingClientRect(); return [r.width, r.height, r.top]; });
  expect.soft(box[0], 'skip link visible on focus').toBeGreaterThan(40);
  await page.keyboard.press('Enter');
  expect.soft(await page.evaluate(() => location.hash)).toBe('#content');
  await ctx.close();
});

test('AC-15 strict: no element extends past viewport (ignoring inner scrollers) on all routes x 4 widths', async ({ browser }) => {
  test.setTimeout(400_000);
  const bad: any[] = [];
  for (const v of VIEWPORTS) {
    const { ctx, page } = await newPage(browser, { w: v.width, h: v.height });
    for (const r of ROUTES) {
      await go(page, r);
      await scrollThrough(page);
      const c = await page.evaluate(() => {
        const iw = innerWidth; const out: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return;
          if (r.right <= iw + 1 && r.left >= -1) return;
          // ignore descendants of horizontal scrollers and sr-only
          let p: HTMLElement | null = el.parentElement; while (p) { const cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowX) && p.scrollWidth > p.clientWidth) return; p = p.parentElement; }
          const cs = getComputedStyle(el); if (cs.position === 'absolute' && (el.className + '').includes('sr-only')) return;
          if (r.width <= 1 && r.height <= 1) return;
          out.push(`${el.tagName}.${String((el as HTMLElement).className).slice(0, 50)} L${Math.round(r.left)} R${Math.round(r.right)}`);
        });
        return out.slice(0, 5);
      });
      if (c.length) bad.push({ vp: v.name, r, c });
    }
    await ctx.close();
  }
  console.log('strict overflow offenders:', JSON.stringify(bad, null, 1));
  expect(bad).toEqual([]);
});
