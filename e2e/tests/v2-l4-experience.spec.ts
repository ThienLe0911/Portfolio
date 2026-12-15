import { test, expect, type Page } from '@playwright/test';
import { newPage, go, scrollThrough } from './helpers';
import { projectStories } from '../../app/lib/caseStudies';

// v2 L4 `experience-and-how-i-work` — Docs/features/portfolio-v2/experience-and-how-i-work/validation.md.

const H1 = 'From front-end foundations to owning payment, identity and event systems';
const H2S = ['Experience', 'How I work', 'Skills', 'Education & certifications', "Want to see how I'd fit your team?"];
const HH_AREAS = ['Payment correctness', 'Checkout & order rules', 'Identity & authentication', 'Event platform', 'Internal HRM platform', 'Performance', 'Mobile delivery', 'Engineering practice'];
const DXC_AREAS = ['Configuration-driven onboarding', 'Performance', 'Reusable UI'];
const AREA_LINKS: [string, string][] = [
  ['Payment correctness', '/projects/myu'],
  ['Checkout & order rules', '/projects/myu'],
  ['Identity & authentication', '/projects/myu-id'],
  ['Event platform', '/projects/event-platform'],
  ['Internal HRM platform', '/projects/hung-hau-house'],
  ['Performance', '/projects/event-platform'],
];
const HOW = ['Spec before code', 'AI agents, with review', 'Safe rollouts', 'Measured, not guessed', 'Async by default'];
const HOW_LINKS = ['/projects/myu', '#experience', '/projects/myu', '/projects/event-platform', '/projects/event-platform'];
const SKILLS: [string, string[]][] = [
  ['Languages', ['JavaScript (ES6+)', 'TypeScript', 'Dart', 'SQL', 'HTML5', 'CSS3/SCSS']],
  ['Backend', ['Node.js (Koa, Express, Next.js API routes)', 'Sequelize', 'REST APIs', 'Socket.IO', 'Cron & background jobs']],
  ['Frontend', ['React 18/19', 'Next.js (SSR)', 'TanStack Query', 'Angular', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Material UI']],
  ['Mobile', ['Flutter', 'Store releases on iOS and Android']],
  ['Data', ['MySQL', 'SQL Server', 'Redis', 'Elasticsearch']],
  ['Integrations', ['MoMo', 'ZaloPay', 'VNPay', 'Sacombank Pay', 'GHN', 'Zalo ZNS', 'Azure AD / Microsoft 365 (OAuth 2.0)']],
  ['DevOps & QA', ['Docker', 'GitLab CI', 'PM2', 'Grafana', 'Jest', 'Playwright']],
];
const sec = (page: Page, id: string) => page.locator(`section#${id}`);

test('V-1.1 /timeline: one h1, h2 order', async ({ browser, request }) => {
  expect((await request.get('/timeline')).status()).toBe(200);
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(H1);
  expect((await page.locator('#content h2').allInnerTexts()).map((t) => t.trim())).toEqual(H2S);
  await ctx.close();
});

for (const w of [360, 1440]) {
  test(`V-1.2 on-this-page nav @${w}: 4 anchors land unobscured`, async ({ browser }) => {
    const { ctx, page } = await newPage(browser, { w, h: 800 });
    await go(page, '/timeline');
    const nav = page.getByRole('navigation', { name: 'On this page' });
    const links = nav.getByRole('link');
    expect((await links.allInnerTexts()).map((t) => t.trim())).toEqual(['Experience', 'How I work', 'Skills', 'Education']);
    const ids = ['experience', 'how-i-work', 'skills', 'education'];
    for (const [i, id] of ids.entries()) {
      await expect(links.nth(i)).toHaveAttribute('href', `#${id}`);
      await links.nth(i).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await page.waitForTimeout(700);
      const top = await page.locator(`#${id} h2`).first().evaluate((h) => h.getBoundingClientRect().top);
      // header 64px + thanh mục lục dính (dưới lg) không được che tiêu đề; mục cuối có thể không cuộn tới đỉnh.
      expect.soft(top, `${id} heading top @${w}`).toBeGreaterThanOrEqual(w < 1024 ? 100 : 64);
      expect.soft(top, `${id} heading in view @${w}`).toBeLessThan(800);
    }
    await ctx.close();
  });
}

test('V-1.3 without JS: anchors jump, all blocks readable', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900, js: false });
  await page.goto('/timeline');
  // textContent: nhãn nhóm skills viết hoa bằng CSS, innerText sẽ trả chữ hoa.
  const t = await page.evaluate(() => (document.body.textContent || '').replace(/\s+/g, ' '));
  for (const s of [H1, 'HungHau Holdings', 'DXC Technology Vietnam', ...HOW, ...SKILLS.map((s) => s[0]), 'Master of Computer Science', 'AWS Certified Cloud Practitioner', 'Get in touch'])
    expect.soft(t, `no-JS ${s}`).toContain(s);
  await page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: 'Skills' }).click();
  await expect(page).toHaveURL(/#skills$/);
  await ctx.close();
});

test('V-1.4 old timeline wording and phone are gone', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const t = await page.evaluate(() => document.body.innerText);
  for (const gone of ['NOW', 'Growing toward system design', 'MoMo, ZaloPay, VNPay and GHN', '(UIT)', 'Milestones from'])
    expect.soft(t, `no "${gone}"`).not.toContain(gone);
  expect.soft(/\bslug\b/i.test(t)).toBe(false);
  expect.soft(/\+84|0847|tel:/.test(await page.content()), 'no phone').toBe(false);
  await ctx.close();
});

test('V-2.1 V-2.2 experience: two roles, stacks, area titles', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const roles = sec(page, 'experience').locator('article');
  await expect(roles).toHaveCount(2);
  const hh = roles.nth(0);
  const dxc = roles.nth(1);
  await expect(hh.locator('h3').first()).toHaveText('HungHau Holdings');
  await expect(hh).toContainText('Full-stack Developer');
  await expect(hh).toContainText('Oct 2024 – Present');
  await expect(dxc.locator('h3').first()).toHaveText('DXC Technology Vietnam');
  await expect(dxc).toContainText('Front-end Developer');
  await expect(dxc).toContainText('Feb 2022 – Oct 2024');
  const hhStack = await hh.locator('[data-stack]').innerText();
  for (const s of ['Node.js (Koa, Express)', 'Next.js 16', 'React 19', 'Flutter', 'SQL Server', 'Elasticsearch', 'AWS S3']) expect.soft(hhStack).toContain(s);
  expect.soft(hhStack, 'L4-D6 no Edge.js').not.toContain('Edge.js');
  expect.soft(await dxc.locator('[data-stack]').innerText()).toContain('Angular');
  expect((await hh.locator('h4').allInnerTexts()).map((t) => t.trim())).toEqual(HH_AREAS);
  expect((await dxc.locator('h4').allInnerTexts()).map((t) => t.trim())).toEqual(DXC_AREAS);
  await ctx.close();
});

test('V-2.3 experience case-study links', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const hh = sec(page, 'experience').locator('article').nth(0);
  for (const [title, href] of AREA_LINKS) {
    const area = hh.locator('[data-area]').filter({ has: page.locator('h4', { hasText: new RegExp(`^${title.replace(/[&]/g, '\\$&')}$`) }) });
    const a = area.getByRole('link');
    await expect.soft(a, title).toHaveAttribute('href', href);
    await expect.soft(a, title).toContainText(/FIG\. 0\d · /);
    expect.soft((await request.get(href)).status(), href).toBe(200);
  }
  for (const t of ['Mobile delivery', 'Engineering practice'])
    await expect.soft(hh.locator('[data-area]').filter({ has: page.locator('h4', { hasText: t }) }).getByRole('link'), `${t} no link`).toHaveCount(0);
  await ctx.close();
});

test('V-2.4 numbers match approved copy and L2', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const t = await sec(page, 'experience').innerText();
  for (const n of ['260+', '3,000', '20,100', '~6,500', '1.3 s to 0.23 s', '100 concurrent registrations', '50%', 'about a week to a few hours'])
    expect.soft(t, n).toContain(n);
  expect.soft(t).toContain(projectStories.myu.keyResults![1].value);
  await ctx.close();
});

test('V-3.1 V-3.2 V-3.4 how I work: 5 practices with one evidence link each', async ({ browser, request }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const s = sec(page, 'how-i-work');
  expect((await s.locator('h3').allInnerTexts()).map((t) => t.trim())).toEqual(HOW);
  const items = s.locator('ol > li');
  await expect(items).toHaveCount(5);
  for (const [i, href] of HOW_LINKS.entries()) {
    const li = items.nth(i);
    await expect.soft(li).toContainText('Evidence');
    const a = li.getByRole('link');
    await expect.soft(a).toHaveCount(1);
    await expect.soft(a).toHaveAttribute('href', href);
    if (href.startsWith('/')) expect.soft((await request.get(href)).status()).toBe(200);
    else expect.soft(await page.locator(href).count(), `${href} target exists`).toBe(1);
  }
  const ext = await s.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href') || '').filter((h) => /^https?:/.test(h)));
  expect(ext).toEqual([]);
  await ctx.close();
});

test('V-3.3 Home how-I-work titles match and link to /timeline#how-i-work', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/');
  const home = page.locator('section').filter({ has: page.getByRole('heading', { level: 2, name: 'How I work remotely' }) });
  const titles = (await home.locator('h3').allInnerTexts()).map((t) => t.trim());
  expect(titles.every((t) => HOW.includes(t)), JSON.stringify(titles)).toBe(true);
  const a = home.getByRole('link');
  await expect(a).toHaveCount(1);
  await expect(a).toHaveAttribute('href', '/timeline#how-i-work');
  await a.click();
  await page.waitForURL('**/timeline#how-i-work');
  await page.waitForTimeout(700);
  const top = await page.locator('#how-i-work h2').evaluate((h) => h.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(64);
  expect(top).toBeLessThan(900);
  await ctx.close();
});

test('V-4.1 V-4.2 skills: 7 CV groups, no v1 groups', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const s = sec(page, 'skills');
  expect((await s.locator('h3').allTextContents()).map((t) => t.trim())).toEqual(SKILLS.map((x) => x[0]));
  for (const [i, [, items]] of SKILLS.entries()) {
    const got = (await s.locator('[data-skill-group]').nth(i).locator('li').allTextContents()).map((t) => t.trim());
    expect.soft(got, SKILLS[i][0]).toEqual(items);
  }
  const t = await s.innerText();
  for (const gone of ['UI & Styling', 'Tools & Platforms', 'Frameworks & Libraries', 'Bootstrap', 'Postman']) expect.soft(t, `no ${gone}`).not.toContain(gone);
  await ctx.close();
});

test('V-5.1 education & certifications', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  const s = sec(page, 'education');
  const items = s.locator('li');
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText('Master of Computer Science');
  await expect(items.nth(0)).toContainText('In progress');
  await expect(items.nth(1)).toContainText('Bachelor of Software Engineering');
  await expect(items.nth(1)).toContainText('University of Information Technology, VNU-HCM');
  await expect(items.nth(1)).toContainText('2018 – 2023');
  await expect(items.nth(2)).toContainText('AWS Certified Cloud Practitioner');
  await expect(s.locator('a')).toHaveCount(0);
  await ctx.close();
});

test('V-6.1 draw-in runs once; V-6.2 reduced motion', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 1440, h: 900 });
  await go(page, '/timeline');
  await scrollThrough(page);
  await page.waitForTimeout(2500);
  const st = await page.evaluate(() => ({
    n: document.getAnimations().length,
    running: document.getAnimations().filter((a) => a.playState === 'running').length,
    infinite: document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations === Infinity).length,
  }));
  expect.soft(st.n, 'has draw-in').toBeGreaterThan(0);
  expect.soft(st.running).toBe(0);
  expect.soft(st.infinite).toBe(0);
  await ctx.close();
  const rm = await newPage(browser, { w: 1440, h: 900, reducedMotion: 'reduce' });
  await go(rm.page, '/timeline');
  await scrollThrough(rm.page);
  expect(await rm.page.evaluate(() => document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration) > 10).length)).toBe(0);
  await rm.ctx.close();
});

test('V-6.5 at 360: roles in one column, no horizontal scroll', async ({ browser }) => {
  const { ctx, page } = await newPage(browser, { w: 360, h: 800 });
  await go(page, '/timeline');
  const boxes = await sec(page, 'experience').locator('article').evaluateAll((as) => as.map((a) => { const r = a.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top + scrollY) }; }));
  expect(boxes.length).toBe(2);
  expect(boxes[0].l).toBe(boxes[1].l);
  expect(boxes[1].t).toBeGreaterThan(boxes[0].t);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await ctx.close();
});
