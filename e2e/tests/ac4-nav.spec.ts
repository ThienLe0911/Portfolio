import { test, expect, Page } from '@playwright/test';
import { newPage, go, OK_ROUTES, ROUTES, record, scrollThrough } from './helpers';

const expectedActive: Record<string, string | null> = {
  '/': 'Home', '/projects': 'Projects', '/projects/myu': 'Projects', '/projects/myu-id': 'Projects', '/projects/events': 'Projects',
  '/projects/hung-hau-house': 'Projects', '/projects/face-verification': 'Projects', '/timeline': 'Timeline', '/contact': 'Contact',
};

test('AC-4 desktop nav: links, active state aria-current, toggle, Resume CTA', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  for (const r of Object.keys(expectedActive)) {
    await go(page, r);
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav).toBeVisible();
    const labels = await nav.getByRole('link').allInnerTexts();
    const current = await nav.locator('[aria-current="page"]').allInnerTexts();
    expect.soft(labels.map((l) => l.trim()), `${r} links`).toEqual(expect.arrayContaining(['Home', 'Projects', 'Timeline', 'Contact']));
    const want = expectedActive[r];
    expect.soft(current.map((c) => c.trim()), `${r} aria-current`).toEqual(want ? [want] : []);
    await expect.soft(nav.getByRole('switch')).toBeVisible();
    const resume = nav.getByRole('link', { name: /Resume/ });
    await expect.soft(resume).toBeVisible();
    expect.soft(await resume.getAttribute('href')).toBe('/resume/Le-Hoang-Thien-Fullstack-Developer.pdf');
    // menu button hidden on desktop
    await expect.soft(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
  }
  // visible active styling differs from inactive on /timeline
  await go(page, '/timeline');
  const styles = await page.evaluate(() => {
    const a = Array.from(document.querySelectorAll('header nav[aria-label=Primary] ul a')) as HTMLElement[];
    return a.map((x) => ({ t: x.textContent, color: getComputedStyle(x).color, after: getComputedStyle(x, '::after').height + '/' + getComputedStyle(x, '::after').backgroundColor, cur: x.getAttribute('aria-current') }));
  });
  console.log(JSON.stringify(styles));
  const act = styles.find((s) => s.cur)!; const inact = styles.find((s) => !s.cur)!;
  expect.soft(act.color !== inact.color || act.after !== inact.after, 'active visually distinct').toBe(true);
  // tablet 768/1024 show desktop nav
  for (const w of [768, 1024]) {
    await page.setViewportSize({ width: w, height: 900 });
    await expect.soft(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Timeline' })).toBeVisible();
  }
  // keyboard tab order through header: skip link first
  await page.setViewportSize({ width: 1440, height: 900 });
  await go(page, '/');
  const order: string[] = [];
  for (let i = 0; i < 9; i++) { await page.keyboard.press('Tab'); order.push(await page.evaluate(() => { const a = document.activeElement as HTMLElement; return (a.getAttribute('aria-label') || a.textContent || a.tagName).trim().slice(0, 30); })); }
  console.log('tab order:', JSON.stringify(order));
  expect.soft(order[0]).toMatch(/Skip/);
  // focus ring visible on first nav link
  await page.keyboard.press('Shift+Tab'); 
  const ring = await page.evaluate(() => { const a = document.activeElement as HTMLElement; const cs = getComputedStyle(a); return cs.outlineStyle + ' ' + cs.outlineWidth; });
  console.log('focus ring:', ring);
  expect.soft(ring).not.toMatch(/^none/);
  await ctx.close();
});

// Lỗi đã biết (validation.md m-1): isActivePath dùng startsWith nên 404 vẫn active "Projects". Chưa sửa.
test.fixme('AC-4 [minor] 404 page (/projects/nope) should not mark a nav item as the current page', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects/nope');
  const current = await page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]').allInnerTexts();
  expect(current).toEqual([]);
  await ctx.close();
});

test.describe('mobile drawer 360', () => {
  const open = async (page: Page) => { await page.getByRole('button', { name: 'Open menu' }).click(); await expect(page.getByRole('dialog')).toBeVisible(); };

  test('opens with button, aria-expanded, focus moves in, scroll locked; desktop nav hidden', async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
    await go(page, '/projects');
    const btn = page.getByRole('button', { name: 'Open menu' });
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Timeline' })).toBeHidden();
    await open(page);
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    const d = page.getByRole('dialog');
    await expect(d).toHaveAttribute('aria-modal', 'true');
    expect(await page.evaluate(() => (document.activeElement as HTMLElement).getAttribute('aria-label'))).toBe('Close menu');
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    // active link in drawer
    await expect(d.locator('[aria-current="page"]')).toHaveText(/Projects/);
    await expect(d.getByRole('link', { name: /Download Resume/ })).toBeVisible();
    await expect(d.getByRole('switch')).toBeVisible();
    // scroll lock: try wheel scroll, y stays
    const y0 = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 600); await page.waitForTimeout(300);
    expect(await page.evaluate(() => scrollY)).toBe(y0);
    await ctx.close();
  });

  test('closes with Close button, Esc; focus returns to opener; scroll unlocked', async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
    await go(page, '/');
    await open(page);
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(await page.evaluate(() => (document.activeElement as HTMLElement).getAttribute('aria-label'))).toBe('Open menu');
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    await open(page);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(await page.evaluate(() => (document.activeElement as HTMLElement).getAttribute('aria-label'))).toBe('Open menu');
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
    // activate opener by keyboard
    await page.getByRole('button', { name: 'Open menu' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await ctx.close();
  });

  test('route change via drawer link closes drawer; every nav link works', async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
    await go(page, '/');
    for (const [label, url] of [['Projects', '/projects'], ['Timeline', '/timeline'], ['Contact', '/contact'], ['Home', '/']] as const) {
      await open(page);
      await page.getByRole('dialog').getByRole('link', { name: label, exact: true }).click();
      await page.waitForURL('**' + url);
      await expect(page.getByRole('dialog')).toHaveCount(0);
      expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
    }
    // Resume in drawer downloads
    await open(page);
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('dialog').getByRole('link', { name: /Download Resume/ }).click()]);
    expect(dl.suggestedFilename()).toBe('Le-Hoang-Thien-Fullstack-Developer.pdf');
    await ctx.close();
  });

  test('focus trap: Tab / Shift+Tab stay inside dialog', async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
    await go(page, '/');
    await open(page);
    const inside = () => page.evaluate(() => !!document.activeElement && !!document.activeElement.closest('[role=dialog]'));
    const seq: string[] = [];
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab');
      seq.push(await page.evaluate(() => { const a = document.activeElement as HTMLElement; return (a.getAttribute('aria-label') || a.textContent || a.tagName).trim().slice(0, 20); }));
      expect.soft(await inside(), `Tab #${i + 1}: ${seq[i]}`).toBe(true);
    }
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Shift+Tab');
      expect.soft(await inside(), `Shift+Tab #${i + 1}`).toBe(true);
    }
    console.log('drawer tab seq:', JSON.stringify(seq));
    await ctx.close();
  });

  test('viewport enlarging to desktop closes drawer', async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
    await go(page, '/');
    await open(page);
    await page.setViewportSize({ width: 1024, height: 800 });
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await ctx.close();
  });
});

for (const w of [360, 768]) {
  test(`AC-4 tap targets >= 44x44 at ${w}`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w, h: 800 });
    const small: any[] = [];
    for (const r of ROUTES) {
      await go(page, r);
      await scrollThrough(page);
      const list = await page.evaluate(() => {
        const out: any[] = [];
        document.querySelectorAll('a[href], button, [role=switch], [role=button], input, select, summary').forEach((el) => {
          const h = el as HTMLElement;
          if (h.getAttribute('href') === '#content') return; // skip link (sr-only until focus)
          const cs = getComputedStyle(h);
          if (cs.display === 'none' || cs.visibility === 'hidden') return;
          const r = h.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          const inPara = !!h.closest('p, li > p') && h.tagName === 'A' && getComputedStyle(h).display === 'inline';
          const after = getComputedStyle(h, '::after'); const stretched = after.position === 'absolute' && after.content !== 'none';
          if (stretched) { const cardR = (h.closest('li, article, div[class*="relative"]') as HTMLElement | null)?.getBoundingClientRect(); if (cardR && cardR.width >= 44 && cardR.height >= 44) return; }
          const w = Math.round(r.width * 10) / 10, hh = Math.round(r.height * 10) / 10;
          if (w < 44 || hh < 44) out.push({ tag: h.tagName, text: (h.getAttribute('aria-label') || h.textContent || '').trim().slice(0, 40), href: h.getAttribute('href'), w, h: hh, inPara, inline: cs.display === 'inline', parent: h.parentElement?.tagName + '.' + String(h.parentElement?.className).slice(0, 30) });
        });
        return out;
      });
      for (const x of list) small.push({ route: r, ...x });
    }
    record(`tap-targets__${w}`, small);
    console.log(`tap<44 @${w}: ${small.length}\n` + small.map((s) => `${s.route} | ${s.tag} "${s.text}" ${s.w}x${s.h} inPara=${s.inPara} ${s.href ?? ''}`).join('\n'));
    const offenders = small.filter((s) => !s.inPara);
    expect.soft(offenders.map((s) => `${s.route} ${s.tag} "${s.text}" ${s.w}x${s.h}`), 'elements < 44px (excluding in-paragraph links)').toEqual([]);
    await ctx.close();
  });
}
