import { test, expect } from '@playwright/test';
import { newPage, go, ROUTES, OK_ROUTES, record, scrollThrough } from './helpers';

test('AC-5 Home section order, hero content, no emoji, no infinite animations', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const heads = await page.evaluate(() => Array.from(document.querySelectorAll('main h1, main h2, #content h1, #content h2')).map((h) => `${h.tagName}:${(h.textContent || '').trim()}`));
  console.log('Home headings:', JSON.stringify(heads));
  const idx = (re: RegExp) => heads.findIndex((h) => re.test(h));
  // v2 L3 (L3-BR-3): Home còn 5 khối — Hero > Proof > Case studies > How I work > Contact.
  const positions = [idx(/H1:/), idx(/Measured in production/), idx(/H2:Case studies/), idx(/How I work remotely/), idx(/remote team/)];
  expect.soft(positions.every((p) => p >= 0), 'all sections found ' + positions).toBe(true);
  expect.soft([...positions].sort((a, b) => a - b), 'order Hero>Proof>Case studies>How I work>Contact').toEqual(positions);
  // Contact CTA is last section before footer
  const ctaLast = await page.evaluate(() => { const s = Array.from(document.querySelectorAll('#content section, main section')); const last = s[s.length - 1]; return last ? (last.textContent || '').slice(0, 200) : null; });
  console.log('last section:', ctaLast);
  expect.soft(ctaLast).toMatch(/talk|Contact|touch|build/i);
  // Above the fold: role, positioning, CTA primary within first viewport
  const fold = await page.evaluate(() => {
    const vis = (sel: string) => Array.from(document.querySelectorAll(sel)).filter((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }).map((e) => (e.textContent || '').trim());
    return { h1: vis('h1'), links: vis('a'), role: document.body.innerText.slice(0, 500) };
  });
  console.log('above fold h1/links:', JSON.stringify(fold.h1), JSON.stringify(fold.links.filter((l) => /case studies|Resume/.test(l))));
  expect.soft(fold.h1.join()).toMatch(/payment, identity and event systems/);
  expect.soft(fold.links.some((l) => /View case studies/.test(l)), 'View case studies CTA above fold').toBe(true);
  expect.soft(fold.role).toMatch(/Full-stack Developer/i);
  // hero image has alt
  const imgs = await page.evaluate(() => Array.from(document.images).map((i) => ({ src: i.currentSrc.slice(-40), alt: i.getAttribute('alt'), loaded: i.complete && i.naturalWidth > 0 })));
  console.log('imgs:', JSON.stringify(imgs));
  expect.soft(imgs.every((i) => i.alt !== null), 'all img have alt').toBe(true);
  expect.soft(imgs.every((i) => i.loaded), 'all imgs loaded').toBe(true);
  await ctx.close();
});

test('AC-5 no emoji and no infinite/ticker animations on any route (also after scroll)', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const out: any = {};
  for (const r of ROUTES) {
    await go(page, r);
    await scrollThrough(page);
    const res = await page.evaluate(() => {
      const text = document.body.innerText + ' ' + Array.from(document.querySelectorAll('[alt],[aria-label],[title]')).map((e) => [e.getAttribute('alt'), e.getAttribute('aria-label'), e.getAttribute('title')].join(' ')).join(' ');
      const emoji = (text.match(/\p{Extended_Pictographic}/gu) || []).filter((c) => c !== '©');
      const inf = document.getAnimations().filter((a) => (a.effect as any)?.getComputedTiming().iterations === Infinity).map((a) => ({ name: (a as any).animationName || (a as any).transitionProperty, target: (a.effect as any)?.target?.tagName + '.' + String((a.effect as any)?.target?.className).slice(0, 40) }));
      const marquee = document.querySelectorAll('marquee, [class*="ticker"], [class*="marquee"], [class*="orb"], [class*="float"], [class*="glow"]').length;
      const allAnimNames = Array.from(document.querySelectorAll('*')).map((e) => getComputedStyle(e)).filter((c) => c.animationName !== 'none').map((c) => c.animationName + '/' + c.animationIterationCount);
      return { emoji, inf, marquee, allAnimNames: Array.from(new Set(allAnimNames)) };
    });
    out[r] = res;
    expect.soft(res.emoji, `${r} emoji`).toEqual([]);
    expect.soft(res.inf, `${r} infinite animations`).toEqual([]);
    expect.soft(res.marquee, `${r} ticker/orb/float/glow class`).toBe(0);
    expect.soft(res.allAnimNames.filter((a) => /infinite/i.test(a)), `${r} css infinite`).toEqual([]);
  }
  record('ac5-anim', out);
  // Also check raw CSS for 'infinite'
  const css: string = await page.evaluate(async () => (await Promise.all(Array.from(document.querySelectorAll('link[rel=stylesheet]')).map((l) => fetch((l as HTMLLinkElement).href).then((r) => r.text())))).join('\n'));
  const infinite = css.match(/[^{};]*infinite[^;}]*/g) || [];
  console.log('CSS "infinite" occurrences:', JSON.stringify(infinite));
  expect.soft(infinite).toEqual([]);
  await ctx.close();
});

test('AC-6 role label consistency and positioning; legacy wording absent', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  // v2 L3 CHG-label (2026-12-14): nhãn vai trò theo CV mới, thống nhất toàn site.
  const label = 'Full-stack Developer · 4+ yrs';
  for (const r of OK_ROUTES) {
    await go(page, r);
    const t = await page.evaluate(() => document.body.textContent || '');
    expect.soft(/Product-Focused|Product-minded|Backend ·|Frontend ·|Front-end ·/i.test(t), `${r} legacy wording`).toBe(false);
    if (['/', '/contact', '/projects', '/projects/myu', '/timeline'].includes(r)) {
      expect.soft(t, `${r} role label`).toContain(label);
    }
    const count = (t.match(/Full-stack Developer · 4\+ yrs/gi) || []).length;
    expect.soft(/Fullstack Developer|· 4 yrs/.test(t), `${r} old role label`).toBe(false);
    console.log(`${r}: "${label}" x${count}; footer: ${await page.locator('footer').first().innerText().then((x) => x.replace(/\n/g, ' | ').slice(0, 90))}`);
  }
  await go(page, '/');
  const h1 = await page.locator('h1').innerText();
  const eyebrow = await page.evaluate(() => (document.querySelector('h1')!.previousElementSibling?.textContent || '').trim());
  console.log('H1:', h1, '| eyebrow:', eyebrow);
  // v2 L3-D2 (L3-BR-3): h1 định vị theo mảng sở hữu; vai trò nằm ở nhãn ngay trên h1.
  expect.soft(h1).toBe('I build payment, identity and event systems that stay correct under load.');
  expect.soft(eyebrow.toLowerCase()).toContain('full-stack developer · 4+ yrs');
  const title = await page.title();
  const desc = await page.locator('meta[name=description]').getAttribute('content');
  console.log('title:', title, '| description:', desc);
  expect.soft(title).toMatch(/Full-?stack Developer/); // v2 L1 FR-8: tiêu đề theo CV mới ("Full-stack")
  await ctx.close();
});

test('AC-8 (v2 L3) proof: 4 engineering numbers + scale line 223K+ / 317K+, no 270K+, no revenue', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const m = await page.evaluate(() => {
    const h = Array.from(document.querySelectorAll('h2')).find((x) => /Measured in production/.test(x.textContent || ''))!;
    const sec = h.closest('section')!;
    const nums = Array.from(sec.querySelectorAll('[data-proof-value]')).map((e) => (e.textContent || '').trim());
    return { nums, scale: (sec.querySelector('[data-scale]')?.textContent || '').trim(), text: sec.innerText };
  });
  console.log('proof:', JSON.stringify(m.nums), m.scale);
  expect.soft(m.nums).toEqual(['0 errors', '1.3 s → 0.23 s', '260+', '3 → 1']);
  expect.soft(m.scale).toMatch(/223K\+.*317K\+/);
  expect.soft(/revenue|\$|VND|đồng|doanh thu/i.test(m.text), 'no revenue').toBe(false);
  const t = await page.evaluate(() => document.body.innerText);
  expect.soft(/184,908|270,524|270K\+/.test(t), 'old metrics on Home').toBe(false);
  await ctx.close();
});

test('AC-7 no phone number in any route (text + raw HTML + tel: links)', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const hits: any[] = [];
  const re = /\+\s?84|\(\+?84\)|\b0?847\b|\b0847\b|\b0\d{9}\b|\b\d{3}[ .-]\d{3}[ .-]\d{4}\b|tel:/i;
  for (const r of ROUTES) {
    const html = await (await request.get(r)).text();
    const m = html.match(re);
    if (m) hits.push({ route: r, where: 'html', ctx: html.slice(Math.max(0, m.index! - 40), m.index! + 60) });
    await go(page, r);
    const t = await page.evaluate(() => document.body.innerText);
    const mt = t.match(re); if (mt) hits.push({ route: r, where: 'text', ctx: t.slice(Math.max(0, mt.index! - 40), mt.index! + 60) });
  }
  expect(hits).toEqual([]);
  await ctx.close();
});

// v2 L4 (L4-BR-3): Skills quay lại ở /timeline theo 7 nhóm của CV mới; học vấn, chứng chỉ và cổng thanh toán theo CV mới.
test('AC-7 Experience, Skills, Education', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const sk = await page.evaluate(() => {
    const sec = document.querySelector('#skills')!;
    return { groups: Array.from(sec.querySelectorAll('h3')).map((e) => (e.textContent || '').trim()), text: (sec.textContent || '').replace(/\s+/g, ' ') };
  });
  console.log('skill groups:', JSON.stringify(sk.groups));
  expect.soft(sk.groups).toEqual(['Languages', 'Backend', 'Frontend', 'Mobile', 'Data', 'Integrations', 'DevOps & QA']);
  for (const item of ['TypeScript', 'Dart', 'Node.js (Koa, Express, Next.js API routes)', 'Socket.IO', 'React 18/19', 'Next.js (SSR)', 'TanStack Query', 'Angular', 'Flutter', 'MySQL', 'SQL Server', 'Redis', 'Elasticsearch', 'Sacombank Pay', 'Zalo ZNS', 'Docker', 'GitLab CI', 'Grafana', 'Playwright'])
    expect.soft(sk.text, `skill ${item}`).toContain(item);
  const t = await page.evaluate(() => document.body.innerText);
  const norm = t.replace(/\s+/g, ' ');
  for (const s of ['HungHau Holdings', 'DXC Technology Vietnam', 'Full-stack Developer', 'Front-end Developer', 'Master of Computer Science', 'Bachelor of Software Engineering', 'University of Information Technology, VNU-HCM', 'AWS Certified Cloud Practitioner'])
    expect.soft(norm, s).toContain(s);
  expect.soft(norm).toMatch(/OCT 2024\s*[–-]\s*PRESENT/i);
  expect.soft(norm).toMatch(/FEB 2022\s*[–-]\s*OCT 2024/i);
  expect.soft(norm).toMatch(/2018\s*[–-]\s*2023/);
  expect.soft(norm, '50%').toMatch(/50%/);
  expect.soft(norm, 'payment providers').toMatch(/MoMo, ZaloPay, VNPay, Sacombank Pay/);
  expect.soft(norm, 'onboarding week -> hours').toMatch(/about a week to a few hours/);
  expect.soft(/MSSQL/i.test(norm), 'timeline MSSQL').toBe(false);
  await ctx.close();
});

const BANNED = ['Phase', 'draft', 'handoff', 'source of truth', 'content bundle', 'placeholder', 'optional-placeholder', 'draft-ready', 'undefined', 'null', 'NaN', '[object'];
test('AC-13 scan visible text, attributes, title/meta of every route for internal wording', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  const matches: any[] = [];
  for (const r of ROUTES) {
    await go(page, r);
    await scrollThrough(page);
    const payload = await page.evaluate(() => {
      const attrs = Array.from(document.querySelectorAll('[alt],[aria-label],[title],[placeholder]')).map((e) => ['alt', 'aria-label', 'title', 'placeholder'].map((a) => e.getAttribute(a)).filter(Boolean).join(' ')).join('\n');
      const meta = Array.from(document.querySelectorAll('meta[name=description], meta[property^="og:"]')).map((m) => m.getAttribute('content')).join('\n');
      return { text: document.body.innerText, textContent: (() => { const c = document.body.cloneNode(true) as HTMLElement; c.querySelectorAll('script,style,noscript').forEach((e) => e.remove()); return c.textContent || ''; })(), attrs, meta, title: document.title };
    });
    for (const [where, src] of [['visible', payload.text], ['attrs', payload.attrs], ['title/meta', payload.title + '\n' + payload.meta]] as const) {
      for (const term of BANNED) {
        const re = ['undefined', 'null', 'NaN'].includes(term) ? new RegExp('\\b' + term + '\\b', 'g') : new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        let m; while ((m = re.exec(src))) matches.push({ route: r, where, term, ctx: src.slice(Math.max(0, m.index - 50), m.index + term.length + 50).replace(/\s+/g, ' ') });
      }
    }
    // hidden-in-DOM-but-not-visible text (info only)
    for (const term of BANNED) {
      const re = ['undefined', 'null', 'NaN'].includes(term) ? new RegExp('\\b' + term + '\\b', 'g') : new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      if (re.test(payload.textContent) && !matches.some((x) => x.route === r && x.term === term)) matches.push({ route: r, where: 'textContent-only(hidden)', term, ctx: '' });
    }
  }
  record('ac13-matches', matches);
  console.log('AC-13 matches:\n' + matches.map((m) => `${m.route} [${m.where}] "${m.term}" :: ${m.ctx}`).join('\n'));
  const real = matches.filter((m) => !(m.term.toLowerCase() === 'source of truth' && m.route === '/projects/myu-id'));
  expect(real, 'non-allowlisted matches (MyU ID "source of truth" allowed as case-study text but reported)').toEqual([]);
  await ctx.close();
});

// v2 L2: HRM dùng SQL Server (D3) thay MySQL; myU giữ Edge.js (L2-D1).
test('D6/D3 stack data on UI: Ngôi Nhà Hùng Hậu on SQL Server, myU, MSSQL absent', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/projects/hung-hau-house');
  const hh = (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
  const stackHH = await page.evaluate(() => { const l = Array.from(document.querySelectorAll('dt, p, h2, h3, span')).find((e) => /^stack$/i.test((e.textContent || '').trim())); return l ? (l.parentElement?.textContent || '') : ''; });
  console.log('HH stack block:', stackHH);
  for (const s of ['Next.js 16', 'React 19', 'SQL Server', 'Socket.IO']) expect.soft(stackHH, `HH stack ${s}`).toContain(s);
  expect.soft(stackHH, 'HH stack has no MySQL (D3)').not.toContain('MySQL');
  expect.soft(/AWS S3/.test(stackHH), 'HH stack has "AWS S3": ' + stackHH).toBe(true);
  expect.soft(/MSSQL/i.test(hh), 'HH MSSQL').toBe(false);
  await go(page, '/projects/myu');
  const myu = await page.evaluate(() => { const l = Array.from(document.querySelectorAll('dt, p, h2, h3, span')).find((e) => /^stack$/i.test((e.textContent || '').trim())); return l ? (l.parentElement?.textContent || '') : ''; });
  console.log('myU stack block:', myu);
  expect.soft(myu).toContain('Flutter'); expect.soft(myu).toContain('Edge.js');
  const mssql: string[] = [];
  const sqlserver: string[] = [];
  for (const r of OK_ROUTES) { await go(page, r); const t = await page.evaluate(() => document.body.textContent || ''); if (/MSSQL/i.test(t)) mssql.push(r); if (/SQL Server/i.test(t)) sqlserver.push(r); }
  console.log('routes with MSSQL:', JSON.stringify(mssql), '| routes with "SQL Server":', JSON.stringify(sqlserver));
  expect.soft(mssql, 'routes containing MSSQL').toEqual([]);
  await ctx.close();
});
