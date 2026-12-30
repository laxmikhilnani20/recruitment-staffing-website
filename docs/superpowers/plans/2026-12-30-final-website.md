# OneHRDesk final website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the 3-page OneHRDesk site into the official 13-page plus 404 OneHRDesk website: one thread, two doors, one platform, with interactive product visuals, equal agency and company journeys, and full mobile and accessibility support.

**Architecture:** Astro 7 static site at the repository root (`website/`). All copy and page content live in `src/data/*.ts`; shared layout and chrome live in `src/layouts/BaseLayout.astro` and `src/components/`; page composition lives in `src/pages/`. `withBase()` in `src/data/site.ts` prefixes the GitHub Pages base path `/recruitment-staffing-website`. Visuals are HTML, CSS and SVG; small vanilla JS scripts initialise on `astro:page-load` and guard with `data-ready`.

**Tech Stack:** Astro `^7.5.3`, plain CSS custom properties, vanilla JS, TypeScript data files. No new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-30-final-website-design.md` (approved by the owner on 2026-12-30, including the five copy tweaks in its section 18).

## Global Constraints

- Brand is **OneHRDesk** (capital O, H, R, D), product "Recruitment & Staffing Platform". `LogoMark`, `public/favicon.svg`, the brand name and the palette tokens in `src/styles/global.css` stay unchanged.
- Fonts: Fraunces (display) and Public Sans (body) only.
- No new colours and no gradients. Only the existing `:root` colour tokens.
- No new runtime dependencies. Astro stays `^7.5.3`.
- `astro.config.mjs` and `.github/workflows/deploy.yml` are unchanged: `site: 'https://laxmikhilnani20.github.io'`, `base: '/recruitment-staffing-website'`, `output: 'static'`, `build: { format: 'directory' }`.
- Every internal link and asset path goes through `withBase()`; page links end with a trailing slash.
- Home headline: `Run your whole workforce from one login.`
- The site has exactly 13 pages plus a 404: `/`, `/platform/`, `/platform/recruit/`, `/platform/deploy/`, `/platform/pay-and-comply/`, `/platform/run-and-grow/`, `/how-it-works/`, `/solutions/staffing-agencies/`, `/solutions/companies/`, `/pricing/`, `/about/`, `/contact/`, `/updates/`, `/404`.
- Counts: 4 families, 12 modules, 8 roles, 3 gates, 2 pricing plans, 8 walkthrough steps, 8 "new in this version" notes, 7 contact FAQs.
- Approved copy tweaks: Home lede includes "onboarding"; `CtaBand` default heading is `See what it would do for your business.`; the contact FAQ says `your organisation`; the Updates lede is `New in OneHRDesk: eight additions. Open any note for the detail.`; the agencies page H1 is `For staffing agencies.` and the line `Run your whole staffing business from one login.` opens its first section.
- Content truth: only product-document or existing-copy facts. No invented numbers, names, logos or testimonials. Allowed numbers: ₹10,000, ₹900, 50 employees, 18% GST, 14-day free trial, 12 modules, 4 families, 8 roles, 3 gates, 22 → 21, 2 days, 7 days, 90 days. Every interface mockup is captioned `Illustrative interface`.
- Contact form: demo only, no network request. Ids `contact-form`, `name`, `email`, `company`, `phone`, `topic`, `message`, `name-error`, `email-error`, `message-error`, `form-success`. Error strings: `Please tell us your name.`, `Please enter your email address.`, `Please enter a valid email address.`, `Please write a short message.` The success message includes `This is a demo website, so your message was not sent.` and `hello@onehrdesk.com`. Contact placeholders stay `hello@onehrdesk.com`, `+91 00000 00000`, `India`.
- Motion: `transform` and `opacity` only. Never `transition: all`. Never animate `width`, `height`, `top` or `left`. Durations only from tokens (`--dur-micro` 120ms, `--dur-short` 200ms, `--dur-long` 280ms, `--dur-reveal` 700ms). Hover effects only inside `@media (hover: hover) and (pointer: fine)`. No `var(--dur)`.
- Literal hex colours only in `src/styles/global.css` (the existing `<meta name="theme-color" content="#F7F4EC">` in `BaseLayout.astro` is grandfathered).
- Accessibility: content visible with JavaScript off; `prefers-reduced-motion: reduce` disables animation; visible `:focus-visible` ring; 44px targets; no hover-only content; no horizontal scroll at 320, 360, 375, 768, 1024, 1280, 1440 and 1920px.
- English only; `₹` for amounts.
- `npm run build` prints `Complete!`. `npm run verify` exits 0 with every check `ok`.

## Review Focus

1. Deep links and base path: every route opens directly (for example `/platform/pay-and-comply/#payroll-compliance`, `/contact/#faq`), every internal href and asset resolves under `/recruitment-staffing-website/`, and `aria-current` and breadcrumbs match the route.
2. JavaScript off: Home's thread story shows all 8 stages with detail and fields; How it works shows all 8 walkthrough steps and all 8 roles; dropdowns, mobile menu, details and FAQ still work natively; the contact form falls back to native validation; nothing is hidden by `.js`-only CSS.
3. `prefers-reduced-motion: reduce`: hero entrance, reveals, thread draw, cycle, walkthrough and page transitions are static and all content is visible.
4. Narrow screens 320 to 360px: the header fits (wordmark plus menu button), the hero's headline, sentence and actions fit at 360×640, long module copy wraps without overflow, and no page scrolls horizontally.
5. Touch and keyboard: the mobile menu, dropdowns, thread stages, walkthrough, role switcher, Run & grow tabs and details all work by tap and by keyboard, with visible focus and 44px targets; hover adds only decoration.
6. ClientRouter navigation: scripts re-initialise on `astro:page-load` without duplicate listeners; the thread story, walkthrough and role switcher work after navigating between pages; no console errors.
7. Content truth: no invented numbers, names or screenshots; every mockup carries the caption `Illustrative interface`.

---

### Task 1: Foundation: verify harness, meta tags, routes, sitemap, 404

**Files:**
- Create: `scripts/verify.mjs`
- Modify: `package.json`
- Modify: `src/layouts/BaseLayout.astro`
- Create: `src/data/routes.ts`
- Create: `src/pages/sitemap.xml.ts`
- Create: `src/pages/404.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Produces: `npm run verify` (`node scripts/verify.mjs`), exit 0 when every check prints `ok`, exit 1 with `FAIL <check>: <reason>` lines otherwise.
- Produces: `sitemapPaths: readonly string[]` from `src/data/routes.ts`, all 13 public page paths without the base prefix, in sitemap order.
- Produces: `--text-display: clamp(3rem, 7vw, 5.5rem);` in the Type block of `:root` in `src/styles/global.css`.
- Produces: `<head>` meta `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, `twitter:card` on every page.

- [ ] **Step 1: Create `scripts/verify.mjs`**

```js
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const SRC = join(ROOT, 'src');
const BASE = '/recruitment-staffing-website/';
const SITE = 'https://laxmikhilnani20.github.io';

// Every page gets an entry here as it is built. Titles are the raw HTML text
// inside <title>, so & is written as &amp;.
const EXPECTED_PAGES = [
  { path: '/', file: 'index.html', title: 'OneHRDesk | Recruitment &amp; Staffing Platform' },
  { path: '/about/', file: 'about/index.html', title: 'About Us | OneHRDesk' },
  { path: '/contact/', file: 'contact/index.html', title: 'Contact | OneHRDesk' },
];

const failures = [];

function check(name, fn) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.log(`FAIL ${name}: ${error.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const readDist = (file) => readFileSync(join(DIST, file), 'utf8');

const listFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name)) : [join(dir, entry.name)],
  );

for (const page of EXPECTED_PAGES) {
  check(`page ${page.path} exists with its title`, () => {
    assert(existsSync(join(DIST, page.file)), `missing dist/${page.file}`);
    assert(readDist(page.file).includes(`<title>${page.title}</title>`), `title mismatch in dist/${page.file}`);
  });

  check(`page ${page.path} has Open Graph tags`, () => {
    const html = readDist(page.file);
    assert(html.includes('property="og:title"'), 'og:title missing');
    assert(html.includes('property="og:description"'), 'og:description missing');
    assert(html.includes('name="twitter:card"'), 'twitter:card missing');
  });
}

check('sitemap.xml lists every expected page under the base path', () => {
  const sitemap = readDist('sitemap.xml');
  for (const page of EXPECTED_PAGES) {
    const loc = `<loc>${SITE}${BASE}${page.path.replace(/^\//, '')}</loc>`;
    assert(sitemap.includes(loc), `missing ${loc}`);
  }
});

const KNOWN_ROUTES = new Set([
  '/',
  '/platform/',
  '/platform/recruit/',
  '/platform/deploy/',
  '/platform/pay-and-comply/',
  '/platform/run-and-grow/',
  '/how-it-works/',
  '/solutions/staffing-agencies/',
  '/solutions/companies/',
  '/pricing/',
  '/about/',
  '/contact/',
  '/updates/',
]);

check('404 page exists, has its title and links to the home page', () => {
  assert(existsSync(join(DIST, '404.html')), 'missing dist/404.html');
  const html = readDist('404.html');
  assert(html.includes('<title>Page not found | OneHRDesk</title>'), '404 title missing');
  assert(html.includes(`href="${BASE}"`), '404 page has no link to the base root');
});

check('every internal href and src points at a known route or an existing file under the base path', () => {
  for (const file of listFiles(DIST).filter((file) => file.endsWith('.html'))) {
    const html = readFileSync(file, 'utf8');
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = match[1];
      if (/^(https?:|mailto:|tel:|#)/.test(url)) continue;
      assert(url.startsWith(BASE), `${file}: ${url} is outside ${BASE}`);
      const rest = url.slice(BASE.length).split(/[?#]/)[0];
      if (rest === '' || rest.endsWith('/')) {
        const route = `/${rest}`;
        assert(KNOWN_ROUTES.has(route), `${file}: ${url} is not a known route`);
        const page = EXPECTED_PAGES.find((item) => item.path === route);
        if (page) assert(existsSync(join(DIST, page.file)), `${file}: ${url} points to missing dist/${page.file}`);
      } else {
        assert(existsSync(join(DIST, rest)), `${file}: ${url} points to missing dist/${rest}`);
      }
    }
  }
});

check('source guards: motion tokens, no literal colours, no gradients', () => {
  for (const file of listFiles(SRC)) {
    const text = readFileSync(file, 'utf8');
    assert(!text.includes('transition: all'), `transition: all in ${file}`);
    assert(!text.includes('var(--dur)'), `var(--dur) in ${file}`);
    assert(!/animation:\s*rise\s+\d/.test(text), `hardcoded rise duration in ${file}`);
    assert(!text.includes('gradient('), `gradient in ${file}`);
    if (file.endsWith('.css') || file.endsWith('.astro')) {
      if (file.endsWith('/global.css')) continue;
      const withoutThemeColor = text.replace(/<meta name="theme-color" content="#F7F4EC"\s*\/?>/, '');
      assert(!/#[0-9a-fA-F]{3,8}\b/.test(withoutThemeColor), `literal hex colour in ${file}`);
    }
  }
});

if (failures.length) {
  console.error(`\nverify: ${failures.length} check(s) failed`);
  process.exit(1);
}

console.log('\nverify: all checks passed');
```

- [ ] **Step 2: Add the verify script to `package.json`**

```json
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "verify": "node scripts/verify.mjs"
  },
```

- [ ] **Step 3: Run the harness and watch the new checks fail**

Run: `npm run build && npm run verify`
Expected: `Complete!` from the build, then `FAIL page / has Open Graph tags`, `FAIL page /about/ has Open Graph tags`, `FAIL page /contact/ has Open Graph tags`, `FAIL sitemap.xml lists every expected page under the base path`, `FAIL 404 page exists, has its title and links to the home page`, and a non-zero exit.

- [ ] **Step 4: Add the display type token**

In `src/styles/global.css`, in the `:root` Type block, after `--text-hero`, add:

```css
  --text-display: clamp(3rem, 7vw, 5.5rem);
```

- [ ] **Step 5: Add Open Graph and Twitter meta to `src/layouts/BaseLayout.astro`**

Directly after `<meta name="description" content={description} />`:

```astro
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonicalURL} />
    <meta property="og:site_name" content={site.brandName} />
    <meta name="twitter:card" content="summary" />
```

- [ ] **Step 6: Create `src/data/routes.ts`**

```ts
/** Public page paths (without the base path), in site map order. */
export const sitemapPaths = [
  '/',
  '/platform/',
  '/platform/recruit/',
  '/platform/deploy/',
  '/platform/pay-and-comply/',
  '/platform/run-and-grow/',
  '/how-it-works/',
  '/solutions/staffing-agencies/',
  '/solutions/companies/',
  '/pricing/',
  '/about/',
  '/contact/',
  '/updates/',
] as const;
```

- [ ] **Step 7: Create `src/pages/sitemap.xml.ts`**

```ts
import type { APIRoute } from 'astro';
import { sitemapPaths } from '../data/routes';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const origin = site ?? new URL('https://laxmikhilnani20.github.io');
  const urls = sitemapPaths
    .map((path) => `<url><loc>${new URL(`${base}${path}`, origin).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
```

- [ ] **Step 8: Create `src/pages/404.astro`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { withBase } from '../data/site';
---

<BaseLayout title="Page not found" description="The page could not be found.">
  <section class="section hero">
    <div class="container hero-enter">
      <h1>This thread ends here.</h1>
      <p class="hero-lede">The page you are looking for is not on this site.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href={withBase('/')}>Home</a>
        <a class="btn btn-secondary" href={withBase('/contact/')}>Get in touch</a>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 9: Run build and verify**

Run: `npm run build && npm run verify`
Expected: `Complete!`, every line starts with `ok`, last line `verify: all checks passed`, exit code 0.

- [ ] **Step 10: Commit**

```bash
git add scripts/verify.mjs package.json src/layouts/BaseLayout.astro src/data/routes.ts src/pages/sitemap.xml.ts src/pages/404.astro src/styles/global.css
git commit -m "add verify harness, meta tags, sitemap and 404 page"
```

---

### Task 2: Header and footer with dropdown navigation and mobile sheet

**Files:**
- Modify: `src/data/site.ts`
- Modify: `src/components/Icon.astro`
- Modify: `src/components/Header.astro`
- Modify: `src/components/Footer.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: `withBase()` (existing).
- Produces in `src/data/site.ts`:
  - `export interface NavLink { label: string; href: string; children?: NavLink[]; }`
  - `site.cta: { label: 'Get in touch'; href: string }` (value `withBase('/contact/')`)
  - `site.nav: NavLink[]` (Platform and Solutions have `children`; How it works, Pricing, About are plain links)
  - `site.footerGroups: { label: string; links: { label: string; href: string }[] }[]` (Platform, Solutions, Company)
  - `site.contact` and `site.social` unchanged.
- Produces in `Icon.astro` icon map: `menu`, `close`, `chevron-down`, `arrow-right`.

- [ ] **Step 1: Add header and footer checks to `scripts/verify.mjs`**

```js
check('header has the full navigation, dropdowns, mobile sheet and CTA', () => {
  const html = readDist('index.html');
  assert(html.includes('aria-label="Main"'), 'main nav label missing');
  const hrefs = [
    '',
    'platform/',
    'platform/recruit/',
    'platform/deploy/',
    'platform/pay-and-comply/',
    'platform/run-and-grow/',
    'solutions/staffing-agencies/',
    'solutions/companies/',
    'how-it-works/',
    'pricing/',
    'about/',
    'contact/',
  ];
  for (const href of hrefs) {
    assert(html.includes(`href="${BASE}${href}"`), `missing header link ${BASE}${href}`);
  }
  assert(html.includes('class="nav-dropdown"'), 'no nav dropdown');
  assert(html.includes('class="mobile-nav"'), 'no mobile nav');
  assert(html.includes('>Get in touch<'), 'header CTA label missing');
});

check('footer has the three link groups and contact details', () => {
  const html = readDist('index.html');
  for (const label of ['Platform', 'Solutions', 'Company']) {
    assert(html.includes(`>${label}<`), `footer group ${label} missing`);
  }
  assert(html.includes('hello@onehrdesk.com'), 'footer email missing');
  assert(html.includes(`href="${BASE}updates/"`), 'footer Updates link missing');
});
```

- [ ] **Step 2: Run build and verify to see the new checks fail**

Run: `npm run build && npm run verify`
Expected: `FAIL header has the full navigation, dropdowns, mobile sheet and CTA` and `FAIL footer has the three link groups and contact details`.

- [ ] **Step 3: Update `src/data/site.ts`**

Replace the `nav` array and add `cta` and `footerGroups`:

```ts
export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const site = {
  brandName: 'OneHRDesk',
  productName: 'Recruitment & Staffing Platform',
  description:
    'OneHRDesk runs a recruitment and staffing business end to end: clients, candidates, deployment, attendance, payroll, compliance, manpower budget and billing.',
  cta: { label: 'Get in touch', href: withBase('/contact/') },
  nav: [
    {
      label: 'Platform',
      href: withBase('/platform/'),
      children: [
        { label: 'Platform overview', href: withBase('/platform/') },
        { label: 'Recruit', href: withBase('/platform/recruit/') },
        { label: 'Deploy', href: withBase('/platform/deploy/') },
        { label: 'Pay & comply', href: withBase('/platform/pay-and-comply/') },
        { label: 'Run & grow', href: withBase('/platform/run-and-grow/') },
      ],
    },
    {
      label: 'Solutions',
      href: withBase('/solutions/staffing-agencies/'),
      children: [
        { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/') },
        { label: 'For companies', href: withBase('/solutions/companies/') },
      ],
    },
    { label: 'How it works', href: withBase('/how-it-works/') },
    { label: 'Pricing', href: withBase('/pricing/') },
    { label: 'About', href: withBase('/about/') },
  ],
  footerGroups: [
    {
      label: 'Platform',
      links: [
        { label: 'Platform overview', href: withBase('/platform/') },
        { label: 'Recruit', href: withBase('/platform/recruit/') },
        { label: 'Deploy', href: withBase('/platform/deploy/') },
        { label: 'Pay & comply', href: withBase('/platform/pay-and-comply/') },
        { label: 'Run & grow', href: withBase('/platform/run-and-grow/') },
      ],
    },
    {
      label: 'Solutions',
      links: [
        { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/') },
        { label: 'For companies', href: withBase('/solutions/companies/') },
      ],
    },
    {
      label: 'Company',
      links: [
        { label: 'About', href: withBase('/about/') },
        { label: 'Pricing', href: withBase('/pricing/') },
        { label: 'Updates', href: withBase('/updates/') },
        { label: 'Contact', href: withBase('/contact/') },
      ],
    },
  ],
  contact: {
    email: 'hello@onehrdesk.com',
    phone: '+91 00000 00000', // placeholder
    location: 'India',
  },
  social: [
    // unchanged: facebook, linkedin, instagram, x placeholder URLs
  ],
};
```

- [ ] **Step 4: Add four icons to the `icons` map in `src/components/Icon.astro`**

```ts
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
```

- [ ] **Step 5: Rewrite `src/components/Header.astro`**

Structure:
- `withTrailingSlash` + `currentPath` + `isCurrent(href)` helpers (existing pattern).
- Brand link (`href={withBase('/')}`, `aria-label={`${site.brandName} home`}`) with `<LogoMark />` and `<span class="brand-name">{site.brandName}</span>`.
- `<nav class="site-nav" aria-label="Main">` with `<ul class="nav-list" role="list">`:
  - item with `children`: `<details class="nav-dropdown"><summary class="nav-link">{label}<Icon name="chevron-down" size={16} /></summary><ul class="nav-menu" role="list">` of child `<a href>` with `aria-current={isCurrent(child.href) ? 'page' : undefined}`.
  - plain item: `<a class="nav-link" href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>`.
- `<a class="btn btn-primary header-cta" href={site.cta.href}>{site.cta.label}</a>`.
- Mobile sheet: `<details class="mobile-nav"><summary class="mobile-toggle" aria-label="Menu"><Icon name="menu" size={24} /></summary><nav class="mobile-sheet" aria-label="Menu">` with one group per `site.nav` item that has children (group label plus child links), top-level links for the rest, and the CTA button at the end.
- Script: initialise in `initHeader` on `astro:page-load`, guarded by `header.dataset.ready`. Per header: close other dropdowns when one opens; close the mobile sheet and set `document.documentElement.classList.toggle('menu-open', open)` on toggle; close on link click. Attach document-level `Escape` and outside-click listeners once at module scope, querying the current DOM at event time. On Escape, close dropdowns and the mobile sheet and focus the mobile toggle.
- CSS breakpoints and measurements:
  - `.header-inner { min-height: 64px; }`, `@media (min-width: 1024px) { .header-inner { min-height: 80px; } }`.
  - `.site-nav, .header-cta { display: none; }`; at `min-width: 1024px` show them and hide `.mobile-nav`.
  - `.brand-name` hidden below 360px (`@media (max-width: 359px)`), visible from 360px.
  - Dropdown menu: `position: absolute`, `background: var(--surface)`, `border: 1px solid var(--border)`, `border-radius: var(--radius-sm)`, `box-shadow: var(--shadow)`, `min-width: 220px`, `padding: 8px`.
  - Hide summary markers: `summary { list-style: none; } summary::-webkit-details-marker { display: none; }`.
  - Mobile sheet: `position: fixed; inset: 0; top: 64px; z-index: 60; background: var(--paper); padding: 24px var(--gutter) 40px; overflow-y: auto;` plus `html.menu-open { overflow: hidden; }` in global CSS.
  - Keep the existing sticky header, translucent paper background, blur and border.

- [ ] **Step 6: Rewrite `src/components/Footer.astro`**

- Brand block: `LogoMark tone="paper"`, `OneHRDesk`, `Recruitment & Staffing Platform`, social list (unchanged links).
- Three link groups from `site.footerGroups`, each `<nav class="footer-col" aria-label={group.label}>` with `<h2 class="footer-heading">{group.label}</h2>` and a list of links.
- Contact column with email, phone (`tel:`), location (existing markup).
- `.footer-base` with `© {year}` (existing).
- Grid: 1 column mobile, 2 columns at `min-width: 720px`, 5 columns at `min-width: 1024px`: `grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr)) minmax(0, 1.2fr)`.
- Keep `border-top: 3px solid var(--accent)`, `background: var(--ink-deep)`, `color: var(--paper)`.

- [ ] **Step 7: Update `scroll-padding-top` in `src/styles/global.css`**

Change `scroll-padding-top: 88px;` to `scroll-padding-top: 96px;` and add `html.menu-open { overflow: hidden; }` near the base rules.

- [ ] **Step 8: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 9: Browser check at 360px and 1280px**

Run: `npm run preview` and open `http://localhost:4321/recruitment-staffing-website/`
Expected: at 360px width, the logo + wordmark + menu button fit with no horizontal scroll; the menu sheet opens, links work, Escape closes it; at 1280px the dropdowns open and close and every link goes to a page (or the 404 until that page exists).

- [ ] **Step 10: Commit**

```bash
git add src/data/site.ts src/components/Icon.astro src/components/Header.astro src/components/Footer.astro src/styles/global.css scripts/verify.mjs
git commit -m "rebuild header and footer with platform and solutions navigation"
```

---

### Task 3: Page chrome (ThreadRule, Breadcrumbs, PageHero, NextUp) and CTA copy

**Files:**
- Create: `src/components/ThreadRule.astro`
- Create: `src/components/Breadcrumbs.astro`
- Create: `src/components/PageHero.astro`
- Create: `src/components/NextUp.astro`
- Modify: `src/components/CtaBand.astro`
- Modify: `src/pages/404.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Produces: `ThreadRule` (no props).
- Produces: `Breadcrumbs({ items: { label: string; href?: string }[] })`.
- Produces: `PageHero({ title: string; lede?: string; breadcrumbs?: { label: string; href?: string }[] })`.
- Produces: `NextUp({ links: { label: string; href: string; note?: string }[] })`.
- Produces: `CtaBand` default `heading` is `'See what it would do for your business.'`.

- [ ] **Step 1: Add checks to `scripts/verify.mjs`**

```js
check('404 page uses the page hero and thread rule', () => {
  const html = readDist('404.html');
  assert(html.includes('page-hero'), '404 does not use PageHero');
  assert(html.includes('thread-rule'), '404 has no thread rule');
});

check('CTA band uses the two-audience heading', () => {
  const html = readDist('index.html');
  assert(html.includes('See what it would do for your business.'), 'new CTA heading missing');
  assert(!html.includes('See what it would do for your agency.'), 'old CTA heading still present');
});
```

- [ ] **Step 2: Run build and verify to see the new checks fail**

Run: `npm run build && npm run verify`
Expected: `FAIL 404 page uses the page hero and thread rule` and `FAIL CTA band uses the two-audience heading`.

- [ ] **Step 3: Create `src/components/ThreadRule.astro`**

```astro
---
---
<span class="thread-rule" aria-hidden="true"></span>

<style>
  .thread-rule {
    position: relative;
    display: block;
    height: 2px;
    margin-top: 28px;
    border-radius: var(--radius-pill);
    background: var(--accent);
    transform-origin: left center;
  }

  .thread-rule::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -5px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
    transform: translateY(-50%);
  }
</style>
```

- [ ] **Step 4: Create `src/components/Breadcrumbs.astro`**

```astro
---
interface Props {
  items: { label: string; href?: string }[];
}

const { items } = Astro.props;
---

<nav class="breadcrumbs" aria-label="Breadcrumb">
  <ol role="list">
    {
      items.map((item) => (
        <li>
          {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
        </li>
      ))
    }
  </ol>
</nav>

<style>
  .breadcrumbs {
    margin-bottom: 20px;
  }

  .breadcrumbs ol {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--muted);
  }

  .breadcrumbs li + li::before {
    content: '/';
    margin-right: 8px;
    color: var(--border);
  }

  .breadcrumbs a {
    color: var(--text);
    text-decoration: none;
    transition: color var(--dur-short) var(--ease);
  }

  .breadcrumbs a:hover {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.18em;
  }
</style>
```

- [ ] **Step 5: Create `src/components/PageHero.astro`**

```astro
---
import Breadcrumbs from './Breadcrumbs.astro';
import ThreadRule from './ThreadRule.astro';

interface Props {
  title: string;
  lede?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

const { title, lede, breadcrumbs } = Astro.props;
---

<section class="section hero page-hero">
  <div class="container hero-enter">
    {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
    <h1>{title}</h1>
    {lede && <p class="hero-lede">{lede}</p>}
    <ThreadRule />
  </div>
</section>
```

- [ ] **Step 6: Create `src/components/NextUp.astro`**

```astro
---
interface Props {
  links: { label: string; href: string; note?: string }[];
}

const { links } = Astro.props;
---

<nav class="next-up" aria-label="Next up">
  <div class="container">
    <h2 class="next-up-heading">Next up</h2>
    <ul class="next-up-list" role="list">
      {
        links.map((link) => (
          <li>
            <a href={link.href}>
              <span class="next-up-label">{link.label}</span>
              {link.note && <span class="next-up-note">{link.note}</span>}
              <span class="next-up-arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))
      }
    </ul>
  </div>
</nav>

<style>
  .next-up {
    padding-block: clamp(40px, 5vw, 64px);
    border-top: 1px solid var(--border);
  }

  .next-up-heading {
    margin: 0 0 16px;
    font-size: var(--text-lg);
    font-weight: 600;
    color: var(--teal);
  }

  .next-up-list {
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--border);
  }

  .next-up-list li {
    border-bottom: 1px solid var(--border);
  }

  .next-up-list a {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 16px;
    padding-block: 20px;
    color: var(--ink);
    text-decoration: none;
  }

  .next-up-label {
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 600;
       }

  .next-up-note {
    font-size: var(--text-base);
    color: var(--muted);
  }

  .next-up-arrow {
    margin-left: auto;
    color: var(--accent-strong);
    transition: transform var(--dur-short) var(--ease);
  }

  @media (hover: hover) and (pointer: fine) {
    .next-up-list a:hover .next-up-label {
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.18em;
    }

    .next-up-list a:hover .next-up-arrow {
      transform: translateX(4px);
    }
  }
</style>
```

- [ ] **Step 7: Change the `CtaBand` default heading in `src/components/CtaBand.astro`**

```astro
const {
  heading = 'See what it would do for your business.',
  actionLabel = 'Get in touch',
  href = withBase('/contact/'),
} = Astro.props;
```

- [ ] **Step 8: Switch `src/pages/404.astro` to `PageHero`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import PageHero from '../components/PageHero.astro';
import { withBase } from '../data/site';
---

<BaseLayout title="Page not found" description="The page could not be found.">
  <PageHero title="This thread ends here." lede="The page you are looking for is not on this site." />
  <section class="section">
    <div class="container">
      <div class="hero-actions">
        <a class="btn btn-primary" href={withBase('/')}>Home</a>
        <a class="btn btn-secondary" href={withBase('/platform/')}>Explore the platform</a>
        <a class="btn btn-secondary" href={withBase('/contact/')}>Get in touch</a>
      </div>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 9: Add the thread draw animation to `src/styles/global.css`**

In the Motion primitives block, after `@keyframes rise-sm`:

```css
@keyframes thread-draw {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}
```

And after the `.hero-enter` block:

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-enter .thread-rule {
    animation: thread-draw var(--dur-reveal) var(--ease) both;
  }
}
```

Change `.hero h1` to use the new display token:

```css
.hero h1 {
  margin: 0;
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1.02;
  color: var(--ink);
  overflow-wrap: break-word;
}
```

- [ ] **Step 10: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 11: Commit**

```bash
git add src/components/ThreadRule.astro src/components/Breadcrumbs.astro src/components/PageHero.astro src/components/NextUp.astro src/components/CtaBand.astro src/pages/404.astro src/styles/global.css scripts/verify.mjs
git commit -m "add page hero, breadcrumbs, next up and thread rule primitives"
```

---

### Task 4: Home page rebuild with the thread story

**Files:**
- Modify: `src/data/home.ts`
- Create: `src/components/RecordCard.astro`
- Create: `src/components/ThreadStory.astro`
- Create: `src/components/FamilyRows.astro`
- Modify: `src/components/GateFlow.astro`
- Modify: `src/pages/index.astro`
- Delete: `src/components/ModuleGroups.astro`
- Delete: `src/components/ThreadDiagram.astro`

**Interfaces:**
- Produces in `src/data/home.ts`:
  - `export type ThreadFamily = 'recruit' | 'deploy' | 'pay-and-comply';`
  - `export interface ThreadStage { stage: string; detail: string; fields: string[]; family: ThreadFamily; }`
  - `export const thread: ThreadStage[]` (8 items, existing stage/detail text unchanged, plus `family` and `fields`)
  - `export type FamilySlug = 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';`
  - `export interface ModuleGroup { family: string; slug: FamilySlug; tone: 'accent' | 'teal' | 'sand' | 'mint'; line: string; modules: { name: string; anchor: string; icon: string; detail: string }[]; }`
  - `export const moduleGroups: ModuleGroup[]` (existing names, lines, icons and detail text unchanged, plus `slug` and per-module `anchor`)
- Produces: `RecordCard({ fields: string[] })`, inner list marked `data-record-card`.
- Produces: `ThreadStory` (no props), root `data-thread-story`, 8 buttons `[data-thread-node]`, 8 triggers `[data-thread-trigger]`, panel `[data-thread-stage]`, `[data-thread-text]`, `[data-record-card]`.
- Produces: `FamilyRows` (no props).

Exact `thread` additions (keep the existing `stage` and `detail` strings):

| # | stage | family | fields |
|---|---|---|---|
| 0 | Requirement | `recruit` | `Position`, `Skills`, `Experience`, `Budget`, `Fee agreed` |
| 1 | Candidate | `recruit` | `One central database`, `Duplicate protection`, `Clear ownership` |
| 2 | Employee | `deploy` | `HRMS ID created once`, `Joining date`, `KYC / BGV / Police verification` |
| 3 | Deployed | `deploy` | `Client`, `Site`, `Shift`, `Location validated` |
| 4 | Attendance | `deploy` | `Check-in`, `Check-out`, `Cycle 22 → 21`, `HQ approval` |
| 5 | Payslip | `pay-and-comply` | `Gross`, `PF`, `ESIC`, `Professional tax`, `TDS`, `Gratuity`, `Net` |
| 6 | Invoice | `pay-and-comply` | `Placement fee or finalised attendance`, `GST-ready`, `Payment terms` |
| 7 | Margin | `pay-and-comply` | `True margin after statutory cost`, `Insurance`, `Receivables to payment` |

Exact `moduleGroups` additions:

| slug | family | tone | module anchors (in order) |
|---|---|---|---|
| `recruit` | Recruit | `accent` | `clients-requirements`, `recruitment-ats`, `placements-fees` |
| `deploy` | Deploy | `teal` | `contract-staffing`, `workforce-hrms` |
| `pay-and-comply` | Pay & comply | `sand` | `payroll-compliance`, `billing-receivables` |
| `run-and-grow` | Run & grow | `mint` | `portals`, `analytics-mis`, `attrition-data`, `manpower-budget`, `white-label-admin` |

- [ ] **Step 1: Add Home checks to `scripts/verify.mjs`**

```js
check('home page has the pitch content', () => {
  const html = readDist('index.html');
  assert(html.includes('Run your whole workforce from one login.'), 'home headline missing');
  assert(!html.includes('Run your whole staffing business from one login.'), 'old home headline still on home');
  for (const stage of ['Requirement', 'Candidate', 'Employee', 'Deployed', 'Attendance', 'Payslip', 'Invoice', 'Margin']) {
    assert(html.includes(stage), `home missing stage ${stage}`);
  }
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `home missing family ${family}`);
  }
  assert((html.match(/data-thread-node=/g) ?? []).length === 8, 'home should have 8 thread nodes');
  assert(html.includes('data-thread-story'), 'thread story missing');
  assert(html.includes('Twelve modules, one login.'), 'twelve modules heading missing');
  assert(html.includes('₹10,000') && html.includes('₹900'), 'pricing preview missing');
  assert(html.includes('No submission without the checklist'), 'gate missing');
});

check('thread story has no hover selection', () => {
  const source = readFileSync(join(SRC, 'components/ThreadStory.astro'), 'utf8');
  assert(!source.includes('mouseenter'), 'thread story selects on mouseenter');
});
```

- [ ] **Step 2: Run build and verify to see the new checks fail**

Run: `npm run build && npm run verify`
Expected: `FAIL home page has the pitch content` (and the 404/CTA checks from Task 3 pass).

- [ ] **Step 3: Update `src/data/home.ts`**

Add the `ThreadFamily`, `ThreadStage`, `FamilySlug` and `ModuleGroup` types above and add `family` and `fields` to each of the 8 thread items and `slug` plus `anchor` to each family/module.

- [ ] **Step 4: Create `src/components/RecordCard.astro`**

```astro
---
interface Props {
  fields: string[];
}

const { fields } = Astro.props;
---

<div class="record-card">
  <p class="record-card-label">Record</p>
  <ul class="record-card-fields" role="list" data-record-card>
    {fields.map((field) => <li>{field}</li>)}
  </ul>
</div>

<style>
  .record-card {
    margin-top: 20px;
    padding: 16px 20px 8px;
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--surface);
  }

  .record-card-label {
    margin: 0;
    font-size: var(--text-sm);
    font-weight: 600;
    color: var(--teal);
  }

  .record-card-fields {
    margin: 8px 0 0;
    padding: 0;
    list-style: none;
  }

  .record-card-fields li {
    padding-block: 8px;
    border-top: 1px solid var(--border);
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--ink);
    overflow-wrap: break-word;
  }
</style>
```

- [ ] **Step 5: Create `src/components/ThreadStory.astro`**

Markup contract:
- Root: `<div class="thread-story" data-thread-story>`.
- Sticky panel wrapper `.thread-story-panel` with:
  - `<ol class="thread-rail" role="list" aria-label="The thread, from requirement to margin">` containing 8 `<li><button type="button" class="thread-node" data-thread-node={index} data-stage={step.stage} data-detail={step.detail} data-fields={step.fields.join('|')} aria-pressed={index === 0 ? 'true' : 'false'}>` with `.thread-dot` and `.thread-label`.
  - `<div class="thread-panel" aria-live="polite">` with `<p data-thread-stage>{thread[0].stage}</p>`, `<p data-thread-text>{thread[0].detail}</p>` and `<RecordCard fields={thread[0].fields} />`.
- Triggers column `.thread-triggers` with 8 `<div class="thread-trigger" data-thread-trigger={index} aria-hidden="true"></div>`.
- No-JS/mobile fallback `<ol class="thread-notes" role="list">` with one `<li>` per stage containing stage name, detail and `step.fields.join(', ')`.

Script:
- `initThreadStory` runs on `astro:page-load`, guarded by `root.dataset.ready === 'true'`.
- `select(index)`: sets `aria-pressed` on all nodes, updates `[data-thread-stage]` and `[data-thread-text]` text, replaces the `<li>` children of `[data-record-card]` with one `<li>` per `data-fields` entry split on `|`, and restarts the `.is-updating` class on the text (remove class, force reflow `void text.offsetWidth`, add class).
- Click on a node scrolls its trigger into view (`scrollIntoView({ block: 'center', behavior })`, `behavior: 'auto'` under reduced motion) and calls `select(index)`.
- `IntersectionObserver` on the triggers with `{ rootMargin: '-45% 0px -45% 0px', threshold: 0 }` calls `select(Number(trigger.dataset.threadTrigger))` when a trigger intersects.

CSS:
- Default (mobile and no JS): `.thread-story-panel, .thread-triggers { display: none; }` and `.thread-notes { display: grid; gap: 12px; }`.
- At `min-width: 900px` only, with `:global(html.js)`: `.thread-story-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 5vw, 72px); }`, `.thread-story-panel { display: block; position: sticky; top: 96px; align-self: start; }`, `.thread-triggers { display: block; }`, `.thread-notes { display: none; }`.
- Trigger height: `min-height: 60vh;`.
- Node: min-height 44px, active dot fills `var(--accent)` and border `var(--ink)` (reuse the existing ThreadDiagram dot styles).
- `.thread-panel-text.is-updating` uses the existing `rise-sm` animation under `prefers-reduced-motion: no-preference`.

- [ ] **Step 6: Create `src/components/FamilyRows.astro`**

```astro
---
import Icon from './Icon.astro';
import { moduleGroups } from '../data/home';
import { withBase } from '../data/site';
---

<ul class="family-rows" role="list">
  {
    moduleGroups.map((group, index) => (
      <li class="family-row">
        <a class="family-link" href={withBase(`/platform/${group.slug}/`)}>
          <span class="family-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span class="family-body">
            <span class="family-name">{group.family}</span>
            <span class="family-line">{group.line}</span>
            <span class="family-modules">{group.modules.map((module) => module.name).join(', ')}</span>
          </span>
          <span class="family-arrow" aria-hidden="true">
            <Icon name="arrow-right" size={22} />
          </span>
        </a>
      </li>
    ))
  }
</ul>
```

CSS: each row has `border-top: 1px solid var(--border)`, last row also `border-bottom`; `.family-link` is a 3-column grid `auto minmax(0, 1fr) auto`, `gap: 16px 24px`, `padding-block: clamp(20px, 3vw, 28px)`; `.family-name` is Fraunces `var(--text-3xl)` in `var(--ink)`; `.family-line` is `var(--text-base)` in `var(--text)`; `.family-modules` is `var(--text-sm)` in `var(--muted)`; `.family-index` is `var(--text-sm)` tabular numerals in `var(--teal)`; `.family-arrow` color `var(--accent-strong)` with `transition: transform var(--dur-short) var(--ease)`. Inside `@media (hover: hover) and (pointer: fine)`, hovering the link underlines `.family-name` and moves `.family-arrow` by `translateX(4px)`.

- [ ] **Step 7: Restyle `src/components/GateFlow.astro`**

Keep the existing `gates` and `gateFacts` data and markup structure (ordered list with the lock icon badge, `h3` title and detail, plus the facts list). Keep the lock icon `lock`. No new copy. The gate titles must stay exactly:
- `No submission without the checklist`
- `No payroll without HQ-approved attendance`
- `No salary before the client pays`

- [ ] **Step 8: Rewrite `src/pages/index.astro`**

Sections in order:
1. Hero: `<section class="section hero home-hero"><div class="container hero-enter">` with `<h1>Run your whole workforce from one login.</h1>`, `<p class="hero-lede">Hiring, onboarding, deployment, attendance, payroll, compliance and billing in one place, under your own brand.</p>`, the two actions (`Get in touch` → `withBase('/contact/')`, `Explore the platform` → `withBase('/platform/')`), then `<ThreadRule />`.
2. Two doors: `<section class="section doors" aria-label="Choose your path">` with a two-column grid of two `<a class="door">` links:
   - `/solutions/staffing-agencies/`: title `Staffing agencies`, line `Hire, deploy, pay and bill from one thread.`
   - `/solutions/companies/`: title `Companies`, line `Onboard, manage and pay your whole workforce.`
   Each door has a `.door-arrow` with `→`.
3. The thread: `<section id="what-is-it" class="section">` with `SectionHeader` heading `One record, from requirement to margin.` and lede `One platform that runs a recruitment and staffing agency end to end: from the client’s requirement to the margin on the invoice. Recruitment, deployment, attendance, payroll, compliance, billing and reporting, under your own brand.` then `<ThreadStory />`.
4. The rules: `<section id="rules" class="section">` with `SectionHeader` heading `The rules we never break.` lede `Three gates the system enforces, not advises.` then `<GateFlow />`.
5. The platform: `<section id="whats-inside" class="section section-mist">` with `SectionHeader` heading `Twelve modules, one login.` lede `Four families, twelve modules. Open any family to see what it does.` then `<FamilyRows />`.
6. Pricing preview: `<section id="pricing" class="section section-sand">` with `SectionHeader` heading `Pricing.` lede `Two ways to pay. Every module included.` then a list of the two `pricingPlans` (`price`, `unit`, `fit`), the `pricingNotes` list, and `<a class="btn btn-secondary" href={withBase('/pricing/')}>See pricing</a>`.
7. `<CtaBand />`.

Remove the old sections (`#easy`, `#different`, `#who`, `#walkthrough`, `#whats-new`) from `index.astro`. Their components are reused later on other pages (`GateFlow`, `Walkthrough`, `RoleGrid`), so do not delete `Walkthrough.astro`, `GateFlow.astro`, `PricingCards.astro`, `WhatsNewList.astro`, `RoleGrid.astro` yet.

- [ ] **Step 9: Delete `src/components/ModuleGroups.astro` and `src/components/ThreadDiagram.astro`**

Run: `grep -rn "ModuleGroups\|ThreadDiagram" src/`
Expected: no output (neither is imported any more). Then delete the files:
`rm src/components/ModuleGroups.astro src/components/ThreadDiagram.astro`

- [ ] **Step 10: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 11: Browser check**

Run: `npm run preview` and open `http://localhost:4321/recruitment-staffing-website/`
Expected: at 1280×800 the headline, lede and both buttons are visible without scrolling; the thread story advances stage by stage on scroll; at 360px the 8 stages show as a stacked list; with JavaScript disabled (DevTools → Settings → Disable JavaScript) all 8 stages still show; with reduced motion emulated nothing animates.

- [ ] **Step 12: Commit**

```bash
git add src/data/home.ts src/components/RecordCard.astro src/components/ThreadStory.astro src/components/FamilyRows.astro src/components/GateFlow.astro src/pages/index.astro scripts/verify.mjs
git rm src/components/ModuleGroups.astro src/components/ThreadDiagram.astro
git commit -m "rebuild the home page around the thread story and two audience doors"
```

---

### Task 5: Platform overview page `/platform/`

**Files:**
- Create: `src/components/ThreadMap.astro`
- Create: `src/pages/platform/index.astro`

**Interfaces:**
- Consumes: `thread`, `moduleGroups`, `differentiators`, `gates` from `src/data/home.ts`; `PageHero`, `NextUp`, `FamilyRows`, `CtaBand`.
- Produces: route `/platform/`, title `Platform | OneHRDesk`, H1 `Twelve modules, one login.`

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/platform/', file: 'platform/index.html', title: 'Platform | OneHRDesk' },
```

Add:
```js
check('platform hub lists the thread map, four families and differentiators', () => {
  const html = readDist('platform/index.html');
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `platform hub missing family ${family}`);
  }
  assert(html.includes('Why one login is enough.'), 'differentiators heading missing');
  assert(html.includes('One database, not five tools.'), 'differentiator copy missing');
  assert(html.includes('class="thread-map"'), 'thread map missing');
  assert((html.match(/data-thread-map-stage=/g) ?? []).length === 8, 'thread map should have 8 stages');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /platform/ exists with its title`.

- [ ] **Step 3: Create `src/components/ThreadMap.astro`**

- Imports `thread` and `moduleGroups` from `src/data/home.ts`, `withBase` from `src/data/site.ts`.
- Finds the family name for a thread stage: `moduleGroups.find((group) => group.slug === stage.family)?.family`.
- Renders `<ol class="thread-map" role="list">` with 8 `<li>` items, each `<a class="thread-map-link" data-thread-map-stage={index} href={withBase(`/platform/${stage.family}/`)}>` containing the stage name and the family name.
- Below the list, one link to the cross-cutting family: `<a class="thread-map-extra" href={withBase('/platform/run-and-grow/')}>Run &amp; grow wraps around the whole thread: portals, MIS, attrition, manpower planning and admin.</a>`
- CSS: 1 column mobile, 2 columns at `min-width: 720px`, 4 at `min-width: 1080px`; each item has a top border, stage name in Fraunces `var(--text-lg)` in `var(--ink)`, family name in `var(--text-sm)` in `var(--teal)`.

- [ ] **Step 4: Create `src/pages/platform/index.astro`**

- `<BaseLayout title="Platform" description="The OneHRDesk platform: Recruit, Deploy, Pay & comply and Run & grow. Twelve modules, one login.">`
- `<PageHero title="Twelve modules, one login." lede={site.description} breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Platform' }]} />`
- Sections:
  1. Thread map section (`SectionHeader heading="One record, from requirement to margin."` + `<ThreadMap />`).
  2. Families (`SectionHeader heading="Four families." lede="Open any family to see what it does."` + `<FamilyRows />`).
  3. "Why one login is enough." (`SectionHeader heading="Why one login is enough."` + the 5 `differentiators` as a ruled list with a marigold dot before each, reusing the `.differentiators` style from the old Home page).
  4. Gates teaser: `<section class="section section-mist">` with the 3 gate titles as a list and a link to `/how-it-works/#gates` labelled `See how the gates work`.
  5. `<NextUp links={[{ label: 'Recruit', href: withBase('/platform/recruit/'), note: 'Find the role, the people and the fee.' }, { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }, { label: 'Pricing', href: withBase('/pricing/'), note: 'Two ways to pay.' }]} />`
  6. `<CtaBand />`

- [ ] **Step 5: Add the Platform link to the 404 page**

In `src/pages/404.astro`, between the Home and Get in touch buttons, add:

```astro
        <a class="btn btn-secondary" href={withBase('/platform/')}>Explore the platform</a>
```

- [ ] **Step 6: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 7: Commit**

```bash
git add src/components/ThreadMap.astro src/pages/platform/index.astro src/pages/404.astro scripts/verify.mjs
git commit -m "add the platform overview page with the thread map"
```

---

### Task 6: Recruit family page and module components

**Files:**
- Create: `src/data/platform.ts`
- Create: `src/components/ModuleMockup.astro`
- Create: `src/components/ModuleBlock.astro`
- Create: `src/components/ThreadSegment.astro`
- Create: `src/components/RecruitVisual.astro`
- Create: `src/pages/platform/recruit.astro`

**Interfaces:**
- Produces in `src/data/platform.ts`:
  ```ts
  export interface ModuleMockupData {
    title: string;
    fields: string[];
    status?: string;
  }

  export interface ModuleExtra {
    inside: string[];
    roles: string[];
    rule?: string;
    mockup: ModuleMockupData;
  }

  export interface FamilyMeta {
    slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
    stages: number[]; // 0-based indices into `thread`; [] for run-and-grow
    next: 'deploy' | 'pay-and-comply' | 'run-and-grow' | null;
  }

  export const moduleExtras: Record<string, ModuleExtra>; // keyed by module anchor
  export const familyMeta: Record<string, FamilyMeta>;     // keyed by family slug
  ```
- Produces: `ModuleMockup({ title: string; fields: string[]; status?: string })` rendering the caption `Illustrative interface`.
- Produces: `ModuleBlock({ name: string; anchor: string; icon: string; detail: string; extra: ModuleExtra })` with root `<article class="module-block" id={anchor} data-module={anchor}>`.
- Produces: `ThreadSegment({ stages: number[] })`: renders a list of the 8 thread stage names where the `stages` indices are highlighted (class `is-owned`), with `aria-label="Thread stages for this family"`. For `stages: []` it highlights all 8 and adds the line `Wraps around the whole thread.`
- Produces: `RecruitVisual` (no props).

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/platform/recruit/', file: 'platform/recruit/index.html', title: 'Recruit | OneHRDesk' },
```

Add:
```js
check('recruit page has 3 module blocks and its anchors', () => {
  const html = readDist('platform/recruit/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 3, 'recruit should have 3 modules');
  for (const anchor of ['clients-requirements', 'recruitment-ats', 'placements-fees']) {
    assert(html.includes(`id="${anchor}"`), `missing module anchor ${anchor}`);
  }
  for (const name of ['Clients &amp; requirements', 'Recruitment (ATS)', 'Placements &amp; fees']) {
    assert(html.includes(name), `missing module name ${name}`);
  }
  assert(html.includes('Illustrative interface'), 'mockup caption missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 3, 'every recruit mockup needs the caption');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /platform/recruit/ exists with its title`.

- [ ] **Step 3: Create `src/data/platform.ts` with the Recruit entries and `familyMeta`**

Exact data for Recruit:

```ts
export const moduleExtras: Record<string, ModuleExtra> = {
  'clients-requirements': {
    inside: [
      'Client master: contacts, sites, GSTIN and billing address.',
      'Requirements: position, skills, experience, budget, bill rate and fee terms; open, on hold or closed.',
      'Versioned agreements: fee model (fixed or % of annual CTC), payment terms, guarantee period, invoicing trigger.',
      'The fee, payment terms and guarantee in force stay with the requirement and are frozen onto the placement.',
    ],
    roles: ['Recruitment Team', 'Client', 'Management / CHRO'],
    rule: 'The fee, payment terms and guarantee stay with this requirement.',
    mockup: {
      title: 'Requirement record',
      fields: ['Client', 'Contacts', 'Sites', 'Position', 'Skills', 'Experience', 'Budget', 'Fee agreed'],
      status: 'Fee, payment terms and guarantee frozen onto the placement',
    },
  },
  'recruitment-ats': {
    inside: [
      'Vacancy approval before publishing.',
      'One central candidate database with clear ownership and duplicate detection on phone, email, PAN, resume hash and name + date of birth.',
      'The pipeline: sourcing, screening, interviews, selection, salary negotiation, offer, joining confirmation, documentation and onboarding.',
      'The standard interview feedback form and POP follow-up reminders.',
    ],
    roles: ['Recruitment Team', 'Client'],
    rule: 'No submission without the checklist: updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.',
    mockup: {
      title: 'Candidate pipeline',
      fields: ['Sourced', 'Screening', 'Interview', 'Selection', 'Offer', 'Joining', 'Onboarding'],
      status: 'Submission checklist complete',
    },
  },
  'placements-fees': {
    inside: [
      'Offer letters with the agreed salary structure, released only after the required approvals.',
      'Placement record: candidate, client, agreed CTC, frozen fee arrangement, joining date and HRMS ID.',
      'Fee from the frozen agreement: fixed or a percentage of annual CTC.',
      'Guarantee-period tracking with expiry alerts, free-replacement search and the refund/clawback obligation if not replaced.',
    ],
    roles: ['Recruitment Team', 'Finance Team', 'Client'],
    mockup: {
      title: 'Placement record',
      fields: ['Candidate', 'Client', 'Agreed CTC', 'Fee basis', 'Joining date', 'HRMS ID'],
      status: 'Guarantee period active',
    },
  },
};

export const familyMeta: Record<string, FamilyMeta> = {
  recruit: { slug: 'recruit', stages: [0, 1], next: 'deploy' },
};
```

- [ ] **Step 4: Create `src/components/ModuleMockup.astro`**

```astro
---
interface Props {
  title: string;
  fields: string[];
  status?: string;
}

const { title, fields, status } = Astro.props;
---

<figure class="module-mockup">
  <div class="mockup-frame" aria-hidden="true">
    <p class="mockup-title">{title}</p>
    <ul class="mockup-fields" role="list">
      {fields.map((field) => <li>{field}</li>)}
    </ul>
    {status && <p class="mockup-status">{status}</p>}
  </div>
  <figcaption class="mockup-caption">Illustrative interface</figcaption>
</figure>
```

Styles: `.mockup-frame { padding: 20px; border: 1px solid var(--border); border-radius: var(--radius-md); background: var(--paper); }`, `.mockup-title { margin: 0; font-weight: 600; color: var(--ink); }`, `.mockup-fields { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 12px 0 0; padding: 0; list-style: none; font-size: var(--text-sm); color: var(--text); }`, `.mockup-status { margin: 16px 0 0; padding-top: 12px; border-top: 1px solid var(--border); font-size: var(--text-sm); font-weight: 600; color: var(--teal); }`, `.mockup-caption { margin-top: 8px; font-size: var(--text-xs); color: var(--muted); }`.

- [ ] **Step 5: Create `src/components/ModuleBlock.astro`**

```astro
---
import Icon from './Icon.astro';
import ModuleMockup from './ModuleMockup.astro';
import type { ModuleExtra } from '../data/platform';

interface Props {
  name: string;
  anchor: string;
  icon: string;
  detail: string;
  extra: ModuleExtra;
}

const { name, anchor, icon, detail, extra } = Astro.props;
---

<article class="module-block" id={anchor} data-module={anchor}>
  <header class="module-head">
    <span class="module-icon" aria-hidden="true"><Icon name={icon} size={22} /></span>
    <h3>{name}</h3>
  </header>
  <p class="module-detail">{detail}</p>
  <h4 class="module-inside-title">Inside</h4>
  <ul class="module-inside" role="list">
    {extra.inside.map((item) => <li>{item}</li>)}
  </ul>
  <p class="module-roles"><strong>Who uses it:</strong> {extra.roles.join(', ')}</p>
  {extra.rule && <p class="module-rule"><strong>Rule:</strong> {extra.rule}</p>}
  <ModuleMockup title={extra.mockup.title} fields={extra.mockup.fields} status={extra.mockup.status} />
</article>
```

Styles: `.module-block { padding-block: clamp(28px, 4vw, 44px); border-top: 1px solid var(--border); min-width: 0; }`, heading `h3` in Fraunces `var(--text-2xl)` color `var(--ink)`, `.module-icon` color `var(--teal)`, `.module-detail` color `var(--text)`, `.module-inside` as a standard list with marigold dot markers (`li::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }`), labels `strong` color `var(--ink)`.

- [ ] **Step 6: Create `src/components/ThreadSegment.astro`**

```astro
---
import { thread } from '../data/home';

interface Props {
  stages: number[];
}

const { stages } = Astro.props;
const all = stages.length === 0;
---

<nav class="thread-segment" aria-label="Thread stages for this family">
  <ol role="list">
    {
      thread.map((step, index) => (
        <li class:list={['thread-segment-item', { 'is-owned': all || stages.includes(index) }]}>
          {step.stage}
        </li>
      ))
    }
  </ol>
  {all && <p class="thread-segment-note">Wraps around the whole thread.</p>}
</nav>
```

CSS: items in a flex-wrap list separated by a 1px top border; owned items use `var(--ink)` text and a 2px marigold bottom border; the rest use `var(--muted)`; font-size `var(--text-sm)`.

- [ ] **Step 7: Create `src/components/RecruitVisual.astro`**

Three connected record panels in a row (stacked on mobile), separated by a line:

```
Requirement  →  Candidate  →  Placement
```

Under them, an illustrative submission-gate checklist `<ul>` with 7 items: `Updated CV`, `Agreed salary`, `Previous payslips`, `KYC`, `BGV`, `Police verification`, `Client eligibility criteria`.
CSS: top border, grid 1 column mobile, 3 columns at `min-width: 720px`, stage names in Fraunces `var(--text-xl)`, link line `var(--accent)` 2px.

- [ ] **Step 8: Create `src/pages/platform/recruit.astro`**

- Imports `BaseLayout`, `PageHero`, `NextUp`, `CtaBand`, `RecruitVisual`, `ModuleBlock`, `ThreadSegment`; data `moduleGroups` from `../data/home`, `familyMeta`, `moduleExtras` from `../data/platform`.
- `<BaseLayout title="Recruit" description="Recruit: clients and requirements, the ATS, and placements and fees in OneHRDesk.">`
- `<PageHero title="Recruit." lede="Find the role, the people and the fee." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Platform', href: withBase('/platform/') }, { label: 'Recruit' }]} />`
- `<div class="container"><ThreadSegment stages={familyMeta.recruit.stages} /></div>`
- Section 1: `<RecruitVisual />` then the 3 Recruit modules from `moduleGroups.find((group) => group.slug === 'recruit')!.modules`, each rendered with `<ModuleBlock name={module.name} anchor={module.anchor} icon={module.icon} detail={module.detail} extra={moduleExtras[module.anchor]} />`.
- `<NextUp links={[{ label: 'Deploy', href: withBase('/platform/deploy/'), note: 'Put the right person on the right site.' }, { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }, { label: 'Platform overview', href: withBase('/platform/'), note: 'All four families.' }]} />`
- `<CtaBand />`

- [ ] **Step 9: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 10: Commit**

```bash
git add src/data/platform.ts src/components/ModuleMockup.astro src/components/ModuleBlock.astro src/components/RecruitVisual.astro src/pages/platform/recruit.astro scripts/verify.mjs
git commit -m "add the Recruit family page with module blocks"
```

---

### Task 7: Deploy family page and the 22 → 21 cycle dial

**Files:**
- Modify: `src/data/platform.ts`
- Create: `src/components/CycleDial.astro`
- Create: `src/components/DeployVisual.astro`
- Create: `src/pages/platform/deploy.astro`

**Interfaces:**
- Consumes: `ModuleBlock`, `ModuleMockup`, `PageHero`, `NextUp`, `CtaBand`.
- Produces: `CycleDial` (no props) with the 6-step cycle list and a decorative SVG ring.
- Produces: `familyMeta.deploy = { slug: 'deploy', stages: [2, 3, 4], next: 'pay-and-comply' }` and the two Deploy entries in `moduleExtras`.

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/platform/deploy/', file: 'platform/deploy/index.html', title: 'Deploy | OneHRDesk' },
```

Add:
```js
check('deploy page has 2 module blocks, the 22 → 21 cycle and exit/F&F', () => {
  const html = readDist('platform/deploy/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'deploy should have 2 modules');
  assert(html.includes('id="contract-staffing"'), 'missing contract-staffing anchor');
  assert(html.includes('id="workforce-hrms"'), 'missing workforce-hrms anchor');
  assert(html.includes('22 → 21'), '22 → 21 cycle missing');
  assert(html.includes('Exit record') && html.includes('Escalation'), 'exit and F&F flow missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 2, 'deploy mockups need the caption');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /platform/deploy/ exists with its title`.

- [ ] **Step 3: Extend `src/data/platform.ts` with the Deploy entries**

Add `'contract-staffing'`:
- inside: `['Deployment record: employee, client, position, site, start date, salary structure, bill rate and status.', 'The sequence: client requirement → CV shortlist → salary negotiation → Head approval → offer release → onboarding confirmation.', 'HRMS ID on onboarding; the employee record is created from the placement with no re-entry.', 'Cost model and true margin before and after statutory load, plus the deployment dashboard for manpower strength and location-wise deployment.']`
- roles: `['Operations Team', 'HR – Head Office', 'Agency HR', 'Finance Team']`
- rule: `'Release follows approval of the salary and commercial terms.'`
- mockup: `{ title: 'Deployment record', fields: ['Employee', 'Client', 'Position', 'Site', 'Shift', 'Salary structure', 'Bill rate'], status: 'True margin after statutory cost and insurance' }`

Add `'workforce-hrms'`:
- inside: `['Onboarding checklist and document vault: CV, PAN, Aadhaar, bank details, insurance details, education, previous employment, UAN, previous payslips.', 'KYC, BGV and police verification; employee master with unique identifiers and duplicate blocking.', 'Mobile check-in and check-out, leave policies and balances, shifts and rosters, attendance history and regularization.', 'Attendance cycle 22nd to 21st, agency submit and HQ approval, exits, 7-day no-show and F&F with a 2-day SLA.']`
- roles: `['Agency HR', 'HR – Head Office', 'Operations Team', 'Deployed Employee']`
- rule: `'Onboarding is not complete until the required documents are in. The attendance cycle runs from the 22nd to the 21st. F&F in 2 days after the last working day.'`
- mockup: `{ title: 'Employee master', fields: ['HRMS ID', 'PAN', 'Aadhaar', 'Bank details', 'UAN', 'Documents', 'KYC', 'BGV', 'Police verification'], status: 'Cycle 22 → 21' }`

Add to `familyMeta`:
```ts
  deploy: { slug: 'deploy', stages: [2, 3, 4], next: 'pay-and-comply' },
```

- [ ] **Step 4: Create `src/components/CycleDial.astro`**

- A decorative ring: `<svg class="cycle-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /></svg>` with stroke `var(--teal-soft)` and a marigold dash via `stroke-dasharray` and `stroke: var(--accent)`. It is decorative only.
- A visible title: `<p class="cycle-dial-title">The 22 → 21 cycle</p>`.
- An ordered list with exactly these 6 items:
  1. `Check-in and check-out on the phone`
  2. `Cycle 22nd to 21st: the agency submits`
  3. `HQ HR verifies and approves`
  4. `Paysheet from the closed cycle`
  5. `Client pays, then salary is released`
  6. `GST invoice, then margin`
- Each item shows its number in `var(--teal)` with `font-variant-numeric: tabular-nums`.
- Under `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`, the ring can rotate into place using only `transform` on `.cycle-ring`; otherwise it is static.

- [ ] **Step 5: Create `src/components/DeployVisual.astro`**

Sections, top to bottom:
1. A deployment record row: `Employee → Client · Site · Shift` (use text `Employee`, `Client`, `Site`, `Shift`).
2. Onboarding documents list (`<ul>`): `CV`, `PAN`, `Aadhaar`, `Bank details`, `Insurance details`, `Education`, `UAN`, `Previous payslips`.
3. Verification list: `KYC`, `BGV`, `Police verification`.
4. `<CycleDial />`
5. Exit and F&F flow, an ordered list: `Exit record`, `Exit checklist`, `F&F statement`, `2-day SLA`, `Escalation`.

- [ ] **Step 6: Create `src/pages/platform/deploy.astro`**

- `<BaseLayout title="Deploy" description="Deploy: contract staffing and workforce HRMS in OneHRDesk, from onboarding to attendance.">`
- `<PageHero title="Deploy." lede="Put the right person on the right site." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Platform', href: withBase('/platform/') }, { label: 'Deploy' }]} />`
- `<div class="container"><ThreadSegment stages={familyMeta.deploy.stages} /></div>`
- Section with `<DeployVisual />` then the 2 Deploy modules (`Contract staffing`, `Workforce HRMS`) as `ModuleBlock`s.
- `<NextUp links={[{ label: 'Pay & comply', href: withBase('/platform/pay-and-comply/'), note: 'Payroll, statutory and the invoice.' }, { label: 'Run & grow', href: withBase('/platform/run-and-grow/'), note: 'Portals, MIS and manpower.' }, { label: 'Platform overview', href: withBase('/platform/'), note: 'All four families.' }]} />`
- `<CtaBand />`

- [ ] **Step 7: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 8: Commit**

```bash
git add src/data/platform.ts src/components/CycleDial.astro src/components/DeployVisual.astro src/pages/platform/deploy.astro scripts/verify.mjs
git commit -m "add the Deploy family page and the 22 to 21 cycle dial"
```

---

### Task 8: Pay & comply family page

**Files:**
- Modify: `src/data/platform.ts`
- Create: `src/components/PayComplyVisual.astro`
- Create: `src/pages/platform/pay-and-comply.astro`

**Interfaces:**
- Produces: `familyMeta['pay-and-comply'] = { slug: 'pay-and-comply', stages: [5, 6, 7], next: 'run-and-grow' }` and the two Pay & comply entries in `moduleExtras`.

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/platform/pay-and-comply/', file: 'platform/pay-and-comply/index.html', title: 'Pay &amp; comply | OneHRDesk' },
```

Add:
```js
check('pay and comply page has 2 module blocks, statutory items and both gates', () => {
  const html = readDist('platform/pay-and-comply/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 2, 'pay-and-comply should have 2 modules');
  assert(html.includes('id="payroll-compliance"'), 'missing payroll-compliance anchor');
  assert(html.includes('id="billing-receivables"'), 'missing billing-receivables anchor');
  for (const label of ['PF', 'ESIC', 'Professional tax', 'TDS', 'Gratuity', 'Insurance', 'Minimum wages', '18% GST']) {
    assert(html.includes(label), `missing statutory item ${label}`);
  }
  assert(html.includes('No payroll without HQ-approved attendance'), 'payroll gate missing');
  assert(html.includes('No salary before the client pays'), 'disbursement gate missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 2, 'pay and comply mockups need the caption');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /platform/pay-and-comply/ exists with its title`.

- [ ] **Step 3: Extend `src/data/platform.ts` with the Pay & comply entries**

Add `'payroll-compliance'`:
- inside: `['Payroll from HQ-approved attendance: salary structure, payable days, overtime and arrears, deductions.', 'Paysheets and payslips; version-controlled re-issue on correction.', 'PF (EPFO, UAN), ESIC, professional tax, TDS and gratuity; insurance (GPA, GMC with eligible dependants, WC) and state-wise minimum wages.', 'Compliance calendar with reminders, challans and ECR tracking, and payroll MIS: headcount, gross and net, employer cost, pending approvals.']`
- roles: `['Finance Team', 'HR – Head Office', 'Deployed Employee']`
- rule: `'No payroll without HQ-approved attendance. No salary before the client pays.'`
- mockup: `{ title: 'Payslip', fields: ['Gross', 'PF', 'ESIC', 'Professional tax', 'TDS', 'Gratuity', 'Net'], status: 'Payroll reads only the closed cycle' }`

Add `'billing-receivables'`:
- inside: `['GST invoices (18%, GSTIN, SAC, place of supply) from the placement fee or finalized attendance.', 'Invoice timing per agreement, credit-period tracking, payment recording including TDS under Section 194J.', 'Receivable ageing, and F&F billed as a separate settlement.', 'Margin reporting per deployment: billing, payroll cost and statutory cost.']`
- roles: `['Finance Team', 'Management / CHRO', 'Client']`
- mockup: `{ title: 'Invoice', fields: ['GSTIN', 'SAC', 'Place of supply', 'GST 18%', 'Due date', 'Payment status', 'TDS'], status: 'Receivables tracked to payment' }`

Add to `familyMeta`:
```ts
  'pay-and-comply': { slug: 'pay-and-comply', stages: [5, 6, 7], next: 'run-and-grow' },
```

- [ ] **Step 4: Create `src/components/PayComplyVisual.astro`**

- `<CycleDial />`
- A statutory list `<ul class="statutory-list" role="list">` with exactly 8 items, each its own `<li>` (no middle-dot joined string): `PF`, `ESIC`, `Professional tax`, `TDS`, `Gratuity`, `Insurance`, `Minimum wages`, `18% GST`.
- A short line of three verified rules: `Payroll from HQ-approved attendance`, `Client pays before salary is released`, `GST-ready invoices`.

- [ ] **Step 5: Create `src/pages/platform/pay-and-comply.astro`**

- `<BaseLayout title="Pay & comply" description="Pay & comply: payroll, statutory compliance, billing and receivables in OneHRDesk.">`
- `<PageHero title="Pay & comply." lede="Payroll, statutory and the invoice." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Platform', href: withBase('/platform/') }, { label: 'Pay & comply' }]} />`
- `<div class="container"><ThreadSegment stages={familyMeta['pay-and-comply'].stages} /></div>`
- Section with `<PayComplyVisual />` then the 2 Pay & comply modules (`Payroll & compliance`, `Billing & receivables`) as `ModuleBlock`s.
- `<NextUp links={[{ label: 'Run & grow', href: withBase('/platform/run-and-grow/'), note: 'Portals, MIS and manpower.' }, { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }, { label: 'Platform overview', href: withBase('/platform/'), note: 'All four families.' }]} />`
- `<CtaBand />`

- [ ] **Step 6: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 7: Commit**

```bash
git add src/data/platform.ts src/components/PayComplyVisual.astro src/pages/platform/pay-and-comply.astro scripts/verify.mjs
git commit -m "add the Pay and comply family page"
```

---

### Task 9: Run & grow family page

**Files:**
- Modify: `src/data/platform.ts`
- Create: `src/components/RunGrowVisual.astro`
- Create: `src/pages/platform/run-and-grow.astro`

**Interfaces:**
- Produces: `familyMeta['run-and-grow'] = { slug: 'run-and-grow', stages: [], next: null }` and the five Run & grow entries in `moduleExtras`.

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/platform/run-and-grow/', file: 'platform/run-and-grow/index.html', title: 'Run &amp; grow | OneHRDesk' },
```

Add:
```js
check('run and grow page has 5 module blocks and the command view', () => {
  const html = readDist('platform/run-and-grow/index.html');
  assert((html.match(/data-module=/g) ?? []).length === 5, 'run-and-grow should have 5 modules');
  for (const anchor of ['portals', 'analytics-mis', 'attrition-data', 'manpower-budget', 'white-label-admin']) {
    assert(html.includes(`id="${anchor}"`), `missing module anchor ${anchor}`);
  }
  for (const name of ['Portals', 'Analytics &amp; MIS', 'Attrition data', 'Manpower budget', 'White-label &amp; admin']) {
    assert(html.includes(name), `missing module name ${name}`);
  }
  assert(html.includes('command-view'), 'command view missing');
  assert((html.match(/Illustrative interface/g) ?? []).length >= 5, 'run and grow mockups need the caption');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /platform/run-and-grow/ exists with its title`.

- [ ] **Step 3: Extend `src/data/platform.ts` with the Run & grow entries**

Add `'portals'`:
- inside: `['Deployed employee self-service (mobile-first): check-in and check-out, leave, payslips, attendance history, regularization requests and personal details.', 'Candidate portal: application status, interview schedule, offer accept or decline, document upload and KYC.', 'Client portal: shortlists and profiles, interview feedback, schedule, and offer approval where configured.', 'Agency or partner portal: submitted attendance, payroll coordination, documents and compliance submissions.']`
- roles: `['Deployed Employee', 'Client', 'Recruitment Team', 'Agency HR']`
- mockup: `{ title: 'Employee self-service', fields: ['Check-in', 'Check-out', 'Leave', 'Payslips', 'Attendance history', 'Profile'], status: 'Mobile-first web app, no app download' }`

Add `'analytics-mis'`:
- inside: `['Daily MIS: open positions, positions closed against requirements, daily recruitment progress, pending positions, interview and selection status.', 'Month-end recruitment MIS, attendance and leave MIS (pending approvals, leave exceptions, location-wise manpower).', 'Compliance MIS (PF, ESIC, insurance, expiring policies, missing documents) and finance MIS (invoices, payments, ageing, payroll payable, F&F).', 'CHRO dashboard and scheduled email reports.']`
- roles: `['Management / CHRO', 'HR – Head Office', 'Operations Team', 'Finance Team']`
- mockup: `{ title: 'MIS pack', fields: ['Daily MIS', 'Month-end MIS', 'Attendance & leave', 'Compliance', 'Finance', 'CHRO dashboard'], status: 'Scheduled email reports' }`

Add `'attrition-data'`:
- inside: `['Attrition overall and by client, site, agency, role and tenure.', 'Voluntary vs involuntary; early attrition in the first 90 days; exit reasons.', 'The cost of every exit, and the guarantee-period replacements it triggers.']`
- roles: `['Management / CHRO', 'HR – Head Office']`
- mockup: `{ title: 'Attrition data', fields: ['Overall', 'By client', 'By site', 'By agency', 'By role', 'By tenure', 'First 90 days', 'Exit reasons', 'Cost of exit', 'Guarantee replacements'] }`

Add `'manpower-budget'`:
- inside: `['The year’s people plan by month, client and site.', 'Approved headcount, planned hires and exits.', 'Salary and statutory cost, expected revenue and true margin.', 'Actual payroll and billing shown beside the budget.']`
- roles: `['Management / CHRO', 'HR – Head Office', 'Finance Team']`
- mockup: `{ title: 'Manpower budget', fields: ['Month', 'Client', 'Site', 'Approved headcount', 'Planned hires', 'Planned exits', 'Salary and statutory cost', 'Expected revenue', 'True margin', 'Actual payroll', 'Actual billing'] }`

Add `'white-label-admin'`:
- inside: `['Your own logo, colours and domain, with pages and portals under your brand.', 'Users and roles with role-based access, plus the agency master.', 'Masters: clients, sites, designations, departments, cost centres, document types, leave types, notification templates.', 'Immutable audit log, import and export, and tenant settings for cycles, SLAs and statutory parameters.']`
- roles: `['Management / CHRO', 'HR – Head Office']`
- rule: `'Every change is audit-logged.'`
- mockup: `{ title: 'Tenant settings', fields: ['Logo', 'Colours', 'Domain', 'Users & roles', 'Masters', 'Audit log', 'Import / export'], status: 'Every change audit-logged' }`

Add to `familyMeta`:
```ts
  'run-and-grow': { slug: 'run-and-grow', stages: [], next: null },
```

- [ ] **Step 4: Create `src/components/RunGrowVisual.astro`**

- Root `<div class="command-view" data-command-view data-command-view-ready="false">`.
- Five tab buttons `[data-command-tab={index}]` with labels `Portals`, `Analytics & MIS`, `Attrition data`, `Manpower budget`, `White-label & admin`; the first has `aria-pressed="true"`, the rest `aria-pressed="false"`.
- Five panels `[data-command-panel={index}]`, first visible, others hidden when JS is on. Panels list:
  - Portals: `Employee self-service (mobile-first)`, `Candidate portal`, `Client portal`, `Agency / partner portal`
  - Analytics & MIS: `Daily MIS`, `Month-end MIS`, `Attendance & leave MIS`, `Compliance MIS`, `Finance MIS`, `CHRO dashboard`
  - Attrition data: `By client, site, agency, role, tenure`, `Voluntary vs involuntary`, `Early attrition: first 90 days`, `Exit reasons and cost`, `Guarantee-period replacements`
  - Manpower budget: `People plan by month, client, site`, `Approved headcount, planned hires and exits`, `Salary and statutory cost, expected revenue, true margin`, `Actual payroll and billing beside the budget`
  - White-label & admin: `Your logo, colours and domain`, `Users and roles`, `Masters`, `Audit log`, `Import and export`
- JS: `initCommandView` on `astro:page-load`, guarded by `root.dataset.ready`; buttons toggle `aria-pressed` and show the matching panel.
- No-JS fallback: without the `data-command-view-ready` script state, all panels are visible (CSS hides non-active panels only under `html.js`).

- [ ] **Step 5: Create `src/pages/platform/run-and-grow.astro`**

- `<BaseLayout title="Run & grow" description="Run & grow: portals, analytics and MIS, attrition data, manpower budget and white-label admin in OneHRDesk.">`
- `<PageHero title="Run & grow." lede="Portals, insight, manpower planning and your own brand." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Platform', href: withBase('/platform/') }, { label: 'Run & grow' }]} />`
- `<div class="container"><ThreadSegment stages={familyMeta['run-and-grow'].stages} /></div>` (all 8 stages highlighted, with `Wraps around the whole thread.`)
- Section with `<RunGrowVisual />` then the 5 Run & grow modules as `ModuleBlock`s.
- `<NextUp links={[{ label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }, { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/'), note: 'Hire, deploy, pay and bill.' }, { label: 'For companies', href: withBase('/solutions/companies/'), note: 'Onboard and manage your workforce.' }]} />`
- `<CtaBand />`

- [ ] **Step 6: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 7: Commit**

```bash
git add src/data/platform.ts src/components/RunGrowVisual.astro src/pages/platform/run-and-grow.astro scripts/verify.mjs
git commit -m "add the Run and grow family page"
```

### Task 10: How it works page with walkthrough, gates, easy points and role switcher

**Files:**
- Modify: `src/components/Walkthrough.astro`
- Create: `src/components/RoleSwitcher.astro`
- Create: `src/pages/how-it-works.astro`
- Delete: `src/components/RoleGrid.astro`

**Interfaces:**
- Consumes: `walkthrough`, `gates`, `gateFacts`, `easyPoints`, `roles` from `src/data/home.ts`; `PageHero`, `NextUp`, `GateFlow`, `Icon`, `CtaBand`.
- Produces: `RoleSwitcher({ roles: { name: string; icon: string; detail: string }[] })` with 8 `[data-role-button]` buttons, `[data-role-name]` and `[data-role-detail]` in the panel, and a `.role-notes` fallback list.
- Produces: route `/how-it-works/`, title `How it works | OneHRDesk`, H1 `Follow one candidate.`

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/how-it-works/', file: 'how-it-works/index.html', title: 'How it works | OneHRDesk' },
```

Add:
```js
check('how it works page has the 8 steps, gates, easy points and 8 roles', () => {
  const html = readDist('how-it-works/index.html');
  assert(html.includes('Follow one candidate.'), 'how it works headline missing');
  assert((html.match(/data-walk-step=/g) ?? []).length === 8, 'expected 8 walkthrough steps');
  assert(html.includes('id="gates"'), 'gates anchor missing');
  assert(html.includes('No payroll without HQ-approved attendance'), 'gates missing');
  assert((html.match(/data-role-button=/g) ?? []).length === 8, 'expected 8 roles');
  for (const point of [
    'One login for every role.',
    'Duplicate-proof: one candidate, one employee record.',
    'Every change is logged: who, when, what changed.',
  ]) {
    assert(html.includes(point), `easy point missing: ${point}`);
  }
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /how-it-works/ exists with its title`.

- [ ] **Step 3: Create `src/components/RoleSwitcher.astro`**

```astro
---
import Icon from './Icon.astro';

interface Props {
  roles: { name: string; icon: string; detail: string }[];
}

const { roles } = Astro.props;
---

<div class="role-switcher" data-role-switcher>
  <ul class="role-buttons" role="list">
    {
      roles.map((role, index) => (
        <li>
          <button
            type="button"
            class="role-button"
            data-role-button={index}
            data-name={role.name}
            data-detail={role.detail}
            aria-current={index === 0 ? 'true' : undefined}
          >
            <span class="role-icon" aria-hidden="true"><Icon name={role.icon} size={20} /></span>
            <span>{role.name}</span>
          </button>
        </li>
      ))
    }
  </ul>

  <div class="role-panel" aria-live="polite">
    <p class="role-panel-name" data-role-name>{roles[0].name}</p>
    <p class="role-panel-detail" data-role-detail>{roles[0].detail}</p>
  </div>

  <ul class="role-notes" role="list">
    {
      roles.map((role) => (
        <li>
          <strong>{role.name}</strong>: {role.detail}
        </li>
      ))
    }
  </ul>
</div>
```

- Script `initRoleSwitcher` on `astro:page-load`, guarded by `root.dataset.ready === 'true'`: on button click, set `aria-current="true"` on the clicked button and remove it from the others, then set `[data-role-name]` and `[data-role-detail]` text and restart an `.is-updating` class on the panel for the `rise-sm` animation.
- CSS: `.role-panel { display: none; }`, `:global(html.js) .role-panel { display: block; }`, `:global(html.js) .role-notes { display: none; }`. Role buttons are full-width rows on mobile, a 2-column grid at `min-width: 720px`, min-height 44px, active state uses `var(--accent-soft)` background and `var(--ink)` text, icon `var(--teal)`.

- [ ] **Step 4: Restyle `src/components/Walkthrough.astro`**

Keep the existing script and data attributes (`data-walkthrough`, `data-walk-step`, `data-walk-dot`, `data-walk-prev`, `data-walk-next`, `data-walk-count`). Keep the `.walkthrough-bar`, Previous/Next buttons, `Step n of 8` counter and the numbered dots. Show the Rule line with the label `Rule`. Make sure all steps are visible with JS off (existing `:global(html:not(.js))` rules). Requirement: at 360px the buttons and counter fit on one row without overflow (`white-space: nowrap` on the buttons).

- [ ] **Step 5: Create `src/pages/how-it-works.astro`**

- `<BaseLayout title="How it works" description="Follow one candidate through OneHRDesk in eight steps, from a client requirement to the margin on the invoice.">`
- `<PageHero title="Follow one candidate." lede="From a client requirement to the margin on the invoice, in eight steps." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'How it works' }]} />`
- Section 1: `<Walkthrough />`.
- Section 2 (`id="gates"`): `SectionHeader` heading `The rules we never break.` lede `Three gates the system enforces, not advises.` + `<GateFlow />`.
- Section 3 (`id="easy"`, `class="section section-sand"`): `SectionHeader` heading `Built to be easy.` + the 6 `easyPoints` as a list with the check icon, as the old Home page did.
- Section 4 (`id="who"`): `SectionHeader` heading `Who uses it.` + `<RoleSwitcher roles={roles} />`.
- `<NextUp links={[{ label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/'), note: 'Hire, deploy, pay and bill.' }, { label: 'For companies', href: withBase('/solutions/companies/'), note: 'Onboard and manage your workforce.' }, { label: 'Pricing', href: withBase('/pricing/'), note: 'Two ways to pay.' }]} />`
- `<CtaBand />`

- [ ] **Step 6: Delete the unused components**

Run: `grep -rn "RoleGrid" src/`
Expected: no output. Then:
```bash
rm src/components/RoleGrid.astro
```

- [ ] **Step 7: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 8: Commit**

```bash
git add src/components/RoleSwitcher.astro src/components/Walkthrough.astro src/pages/how-it-works.astro scripts/verify.mjs
git rm src/components/RoleGrid.astro
git commit -m "add the How it works page with walkthrough, gates and role switcher"
```

---

### Task 11: Solutions for staffing agencies

**Files:**
- Create: `src/data/solutions.ts`
- Create: `src/components/SolutionSections.astro`
- Create: `src/pages/solutions/staffing-agencies.astro`

**Interfaces:**
- Produces in `src/data/solutions.ts`:
  ```ts
  export interface SolutionFamilyBenefit {
    slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
    benefit: string;
  }

  export interface SolutionPage {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lede: string;
    openingLine?: string;
    familyBenefits: SolutionFamilyBenefit[];
    flow: 'cycle' | 'lifecycle';
    flowHeading: string;
    flowItems: string[];
    teamHeading: string;
    roleNames: string[];
    portalHeading: string;
    portalItems: string[];
    controls: string[];
    crossLink: { label: string; href: string; note: string };
  }

  export const agencyPage: SolutionPage;
  export const companyPage: SolutionPage; // Task 12
  ```
- Produces: `SolutionSections({ page: SolutionPage })`.

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/solutions/staffing-agencies/', file: 'solutions/staffing-agencies/index.html', title: 'For staffing agencies | OneHRDesk' },
```

Add:
```js
check('staffing agencies page has the agency pitch at full depth', () => {
  const html = readDist('solutions/staffing-agencies/index.html');
  assert(html.includes('For staffing agencies.'), 'agencies headline missing');
  assert(html.includes('Run your whole staffing business from one login.'), 'original agency line missing');
  for (const family of ['Recruit', 'Deploy', 'Pay &amp; comply', 'Run &amp; grow']) {
    assert(html.includes(family), `agencies page missing family ${family}`);
  }
  assert(html.includes('22 → 21'), 'monthly cycle missing');
  for (const role of ['Recruitment Team', 'Agency HR', 'HR – Head Office', 'Operations Team', 'Finance Team', 'Management / CHRO']) {
    assert(html.includes(role), `agencies page missing role ${role}`);
  }
  assert(html.includes('Why it is different and what you control.'), 'controls heading missing');
  assert(html.includes(`${BASE}solutions/companies/`), 'cross-link to companies missing');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /solutions/staffing-agencies/ exists with its title`.

- [ ] **Step 3: Create `src/data/solutions.ts` with `agencyPage`**

```ts
import { withBase } from './site';

export interface SolutionFamilyBenefit {
  slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
  benefit: string;
}

export interface SolutionPage {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  openingLine?: string;
  familyBenefits: SolutionFamilyBenefit[];
  flow: 'cycle' | 'lifecycle';
  flowHeading: string;
  flowItems: string[];
  teamHeading: string;
  roleNames: string[];
  portalHeading: string;
  portalItems: string[];
  controls: string[];
  crossLink: { label: string; href: string; note: string };
}

export const agencyPage: SolutionPage = {
  metaTitle: 'For staffing agencies',
  metaDescription: 'OneHRDesk for staffing and recruitment agencies: hire, deploy, pay and bill from one login.',
  h1: 'For staffing agencies.',
  lede: 'Hire, deploy, pay and bill from one login, under your own brand.',
  openingLine: 'Run your whole staffing business from one login.',
  familyBenefits: [
    { slug: 'recruit', benefit: 'Find the role, the people and the fee, from requirement to placement.' },
    { slug: 'deploy', benefit: 'Put the right person on the right site and keep attendance clean.' },
    { slug: 'pay-and-comply', benefit: 'Payroll only from approved attendance, GST invoices and the true margin.' },
    { slug: 'run-and-grow', benefit: 'Portals, MIS, attrition, manpower budget and your own brand.' },
  ],
  flow: 'cycle',
  flowHeading: 'The monthly cycle.',
  flowItems: [
    'Check-in and check-out on the phone',
    'Cycle 22nd to 21st: the agency submits',
    'HQ HR verifies and approves',
    'Paysheet from the closed cycle',
    'Client pays, then salary is released',
    'GST invoice, then margin',
  ],
  teamHeading: 'Built for your team.',
  roleNames: ['Recruitment Team', 'Agency HR', 'HR – Head Office', 'Operations Team', 'Finance Team', 'Management / CHRO'],
  portalHeading: 'What your clients and candidates see.',
  portalItems: [
    'Client portal: shortlists, interview feedback and schedule.',
    'Candidate portal: application status, interview schedule, offer accept or decline.',
    'Employee self-service on the phone: attendance, leave and payslips.',
    'Your own logo, colours and domain.',
  ],
  controls: [
    'Records scoped to your organisation.',
    'Role-based access.',
    'An immutable audit log.',
    'Duplicate-proof candidate and employee records.',
  ],
  crossLink: {
    label: 'For companies',
    href: withBase('/solutions/companies/'),
    note: 'Onboarding and managing your own workforce.',
  },
};
```

- [ ] **Step 4: Create `src/components/SolutionSections.astro`**

Props: `{ page: SolutionPage }`. Sections, in order:

1. **What you run here.** If `page.openingLine`, render `<p class="solution-opening">{page.openingLine}</p>` first. Then a list of the 4 `familyBenefits`: family name and benefit, each item linking to the family page (look the family name up from `moduleGroups` by `slug`), in the order Recruit, Deploy, Pay & comply, Run & grow.
2. **Flow** (`h2` = `page.flowHeading`): when `page.flow === 'cycle'` render `<CycleDial />`; otherwise render `<ol class="solution-flow" role="list">` with `page.flowItems`.
3. **Team** (`h2` = `page.teamHeading`): look each name in `page.roleNames` up in `roles` from `src/data/home.ts` and show its icon, name and detail as a ruled list.
4. **Portal** (`h2` = `page.portalHeading`): list `page.portalItems`.
5. **Why it is different and what you control.** `h2` exactly `Why it is different and what you control.` The 5 `differentiators`, the 3 gate titles, and a list `page.controls`.
6. **Pricing and next step.** The two prices (`₹10,000` per month, `₹900` per employee, per month), a link `Get in touch` to `/contact/`, and the cross-link (`page.crossLink.label`, `note`, `href`).

- [ ] **Step 5: Create `src/pages/solutions/staffing-agencies.astro`**

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import PageHero from '../../components/PageHero.astro';
import SolutionSections from '../../components/SolutionSections.astro';
import NextUp from '../../components/NextUp.astro';
import CtaBand from '../../components/CtaBand.astro';
import { agencyPage } from '../../data/solutions';
import { withBase } from '../../data/site';
---

<BaseLayout title={agencyPage.metaTitle} description={agencyPage.metaDescription}>
  <PageHero
    title={agencyPage.h1}
    lede={agencyPage.lede}
    breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'For staffing agencies' }]}
  />
  <SolutionSections page={agencyPage} />
  <NextUp
    links={[
      { label: 'For companies', href: withBase('/solutions/companies/'), note: 'Onboard and manage your workforce.' },
      { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' },
      { label: 'Pricing', href: withBase('/pricing/'), note: 'Two ways to pay.' },
    ]}
  />
  <CtaBand />
</BaseLayout>
```

- [ ] **Step 6: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 7: Commit**

```bash
git add src/data/solutions.ts src/components/SolutionSections.astro src/pages/solutions/staffing-agencies.astro scripts/verify.mjs
git commit -m "add the staffing agencies solution page"
```

---

### Task 12: Solutions for companies

**Files:**
- Modify: `src/data/solutions.ts`
- Create: `src/pages/solutions/companies.astro`

**Interfaces:**
- Produces: `companyPage: SolutionPage` in `src/data/solutions.ts`.

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/solutions/companies/', file: 'solutions/companies/index.html', title: 'For companies | OneHRDesk' },
```

Add:
```js
check('companies page has the company pitch at equal depth', () => {
  const html = readDist('solutions/companies/index.html');
  assert(html.includes('For companies.'), 'companies headline missing');
  for (const step of ['Hire', 'Offer', 'Onboard and verify', 'Deploy:', 'Attendance:', 'Payroll and payslip', 'Reports', 'Exit and F&amp;F']) {
    assert(html.includes(step), `companies lifecycle missing ${step}`);
  }
  for (const role of ['HR – Head Office', 'Recruitment Team', 'Operations Team', 'Finance Team', 'Management / CHRO', 'Deployed Employee']) {
    assert(html.includes(role), `companies page missing role ${role}`);
  }
  assert(html.includes('What your employees see.'), 'employee portal section missing');
  assert(html.includes('no app download'), 'employee portal note missing');
  assert(html.includes('Why it is different and what you control.'), 'controls heading missing');
  assert(html.includes(`${BASE}solutions/staffing-agencies/`), 'cross-link to agencies missing');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /solutions/companies/ exists with its title`.

- [ ] **Step 3: Add `companyPage` to `src/data/solutions.ts`**

```ts
export const companyPage: SolutionPage = {
  metaTitle: 'For companies',
  metaDescription: 'OneHRDesk for companies: hire, onboard, deploy, pay and manage your workforce on one portal.',
  h1: 'For companies.',
  lede: 'Hire, onboard, deploy, pay and manage your whole workforce from one login, under your own brand.',
  familyBenefits: [
    { slug: 'recruit', benefit: 'Hire from one candidate database with approvals and a standard feedback form.' },
    { slug: 'deploy', benefit: 'Onboard every employee once, verify documents and run attendance, leave, shifts and rosters across sites.' },
    { slug: 'pay-and-comply', benefit: 'Payroll from approved attendance, PF, ESIC, professional tax, TDS, gratuity and insurance, GST invoices and true margin.' },
    { slug: 'run-and-grow', benefit: 'Employee self-service, daily and month-end MIS, attrition, manpower budget and your own brand.' },
  ],
  flow: 'lifecycle',
  flowHeading: 'The employee lifecycle.',
  flowItems: [
    'Hire',
    'Offer',
    'Onboard and verify',
    'Deploy: client or department, site, shift',
    'Attendance: 22 → 21',
    'Payroll and payslip',
    'Reports',
    'Exit and F&F',
  ],
  teamHeading: 'Built for your team.',
  roleNames: ['HR – Head Office', 'Recruitment Team', 'Operations Team', 'Finance Team', 'Management / CHRO', 'Deployed Employee'],
  portalHeading: 'What your employees see.',
  portalItems: [
    'Mobile-first web app: no app download.',
    'Check-in and check-out from the phone.',
    'Leave application and tracking.',
    'Payslips and attendance history.',
    'Personal details.',
  ],
  controls: [
    'Records scoped to your organisation.',
    'Role-based access.',
    'An immutable audit log.',
    'Duplicate-proof candidate and employee records.',
  ],
  crossLink: {
    label: 'For staffing agencies',
    href: withBase('/solutions/staffing-agencies/'),
    note: 'Hiring, deploying, paying and billing from one login.',
  },
};
```

- [ ] **Step 4: Create `src/pages/solutions/companies.astro`**

Same structure as the agencies page, with `companyPage` and breadcrumbs `[{ label: 'Home', href: withBase('/') }, { label: 'For companies' }]`, and `NextUp` links to For staffing agencies, How it works and Pricing (same hrefs as the agencies page, with the labels swapped so the other solution comes first).

- [ ] **Step 5: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 6: Commit**

```bash
git add src/data/solutions.ts src/pages/solutions/companies.astro scripts/verify.mjs
git commit -m "add the companies solution page"
```

---

### Task 13: Pricing page

**Files:**
- Create: `src/pages/pricing.astro`

**Interfaces:**
- Consumes: `pricingPlans`, `pricingNotes` from `src/data/pricing.ts`; `faqs` from `src/data/contact.ts`; `PricingCards`, `PageHero`, `CtaBand`.
- Produces: route `/pricing/`, title `Pricing | OneHRDesk`, H1 `Pricing.`

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/pricing/', file: 'pricing/index.html', title: 'Pricing | OneHRDesk' },
```

Add:
```js
check('pricing page has both plans, the notes and the pricing FAQ', () => {
  const html = readDist('pricing/index.html');
  for (const text of [
    '₹10,000',
    '₹900',
    'Up to 50 employees on payroll',
    'Prices exclude 18% GST.',
    'Start with a 14-day free trial.',
    'Annual billing comes at a discount.',
    'How is OneHRDesk priced?',
  ]) {
    assert(html.includes(text), `pricing page missing: ${text}`);
  }
  assert(html.includes(`${BASE}contact/#faq`), 'link to the contact FAQ missing');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /pricing/ exists with its title`.

- [ ] **Step 3: Create `src/pages/pricing.astro`**

- `<BaseLayout title="Pricing" description="OneHRDesk pricing: ₹10,000 a month flat for up to 50 employees on payroll, or ₹900 per employee per month. Prices exclude 18% GST.">`
- `<PageHero title="Pricing." lede="Two ways to pay. Every module included." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Pricing' }]} />`
- Section with `<PricingCards />`.
- FAQ section: find the FAQ `q === 'How is OneHRDesk priced?'` in `faqs` and render it with the existing `.faq` `<details>` markup, plus a link `<a href={withBase('/contact/#faq')}>See all questions</a>`.
- `<NextUp links={[{ label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/'), note: 'Hire, deploy, pay and bill.' }, { label: 'For companies', href: withBase('/solutions/companies/'), note: 'Onboard and manage your workforce.' }, { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }]} />`
- `<CtaBand />`

- [ ] **Step 4: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 5: Commit**

```bash
git add src/pages/pricing.astro scripts/verify.mjs
git commit -m "add the pricing page"
```

---

### Task 14: About page on the new page chrome

**Files:**
- Modify: `src/pages/about.astro`

**Interfaces:**
- Consumes: `PageHero`, existing `pillars`, `principles`, `roadmap`, `neverList`, `CtaBand`, `Icon`, `SectionHeader`.
- Produces: route `/about/` (existing), title `About Us | OneHRDesk` (unchanged).

- [ ] **Step 1: Add About checks to `scripts/verify.mjs`**

```js
check('about page keeps its content and uses the page chrome', () => {
  const html = readDist('about/index.html');
  assert(html.includes('class="breadcrumbs"'), 'about breadcrumbs missing');
  assert(html.includes('The operating system for recruitment &amp; staffing agencies.'), 'about headline missing');
  for (const text of [
    'One thread, no re-entry.',
    'White-label: your logo, your colours, your domain.',
    'Audit everything that moves money or attendance.',
    'Prototype',
    'Scale',
    'Not a job board.',
    'Not biometric hardware.',
  ]) {
    assert(html.includes(text), `about page missing: ${text}`);
  }
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL about page keeps its content and uses the page chrome` (no breadcrumbs yet).

- [ ] **Step 3: Replace the About hero with `PageHero`**

Replace the opening `<section class="section hero">...</section>` in `src/pages/about.astro` with:

```astro
<PageHero
  title="The operating system for recruitment & staffing agencies."
  lede="One login, one database, one bill."
  breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'About Us' }]}
/>
```

Import `PageHero`, `NextUp` and `withBase`. Keep every other section and its styles unchanged (quote band, pillars, principles, roadmap, never list). Before `<CtaBand />`, add:

```astro
<NextUp links={[{ label: 'Platform overview', href: withBase('/platform/'), note: 'Twelve modules, one login.' }, { label: 'Updates', href: withBase('/updates/'), note: 'New in OneHRDesk.' }, { label: 'Contact', href: withBase('/contact/'), note: 'Questions, a demo or a partnership.' }]} />
```

- [ ] **Step 4: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 5: Commit**

```bash
git add src/pages/about.astro scripts/verify.mjs
git commit -m "put the about page on the page hero"
```

---

### Task 15: Contact page, FAQ copy and contact form checks

**Files:**
- Modify: `src/pages/contact.astro`
- Modify: `src/data/contact.ts`

**Interfaces:**
- Produces: contact FAQ answer `Every record is scoped to your organisation, with role-based access and an immutable audit log.`
- Produces: contact page with `PageHero` and breadcrumbs, `#enquiry`, `#faq`.

- [ ] **Step 1: Add contact checks to `scripts/verify.mjs`**

```js
check('contact page keeps the demo form and the organisation wording', () => {
  const html = readDist('contact/index.html');
  for (const id of ['contact-form', 'name', 'email', 'company', 'phone', 'topic', 'message', 'name-error', 'email-error', 'message-error', 'form-success']) {
    assert(html.includes(`id="${id}"`), `contact form missing id ${id}`);
  }
  assert(html.includes('id="faq"'), 'contact FAQ anchor missing');
  assert(html.includes('Every record is scoped to your organisation, with role-based access and an immutable audit log.'), 'organisation wording missing');
  assert(!html.includes('scoped to your agency'), 'old agency wording still on contact');
});

check('contact form strings are still in the built site', () => {
  const all = listFiles(DIST)
    .filter((file) => file.endsWith('.html') || file.endsWith('.js'))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');
  for (const text of [
    'Please tell us your name.',
    'Please enter your email address.',
    'Please enter a valid email address.',
    'Please write a short message.',
    'This is a demo website, so your message was not sent.',
  ]) {
    assert(all.includes(text), `contact form string missing: ${text}`);
  }
});
```

- [ ] **Step 2: Run build and verify to see the new checks fail**

Run: `npm run build && npm run verify`
Expected: `FAIL contact page keeps the demo form and the organisation wording`.

- [ ] **Step 3: Update the FAQ answer in `src/data/contact.ts`**

Change:
```ts
    a: 'Yes. Every record is scoped to your agency, with role-based access and an immutable audit log.',
```
to:
```ts
    a: 'Yes. Every record is scoped to your organisation, with role-based access and an immutable audit log.',
```

- [ ] **Step 4: Replace the Contact hero with `PageHero`**

In `src/pages/contact.astro`, replace the hero section with:

```astro
<PageHero
  title="Let’s talk."
  lede="Questions, a demo, or a partnership? Send us a message."
  breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Contact' }]}
/>
```

Keep the `#enquiry` section with `ContactForm` and the `#faq` section with `SectionHeader` and `FaqList` unchanged. After the FAQ section and before the end of the page, add:

```astro
<NextUp links={[{ label: 'Platform overview', href: withBase('/platform/'), note: 'Twelve modules, one login.' }, { label: 'Pricing', href: withBase('/pricing/'), note: 'Two ways to pay.' }, { label: 'How it works', href: withBase('/how-it-works/'), note: 'Follow one candidate in eight steps.' }]} />
```

Remove the old `.hero { padding-bottom: ... }` style if it no longer applies.

- [ ] **Step 5: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 6: Commit**

```bash
git add src/pages/contact.astro src/data/contact.ts scripts/verify.mjs
git commit -m "update contact page chrome and organisation wording"
```

---

### Task 16: Updates page

**Files:**
- Create: `src/pages/updates.astro`

**Interfaces:**
- Consumes: `whatsNew` from `src/data/home.ts` via `WhatsNewList.astro`, `PageHero`, `CtaBand`.
- Produces: route `/updates/`, title `Updates | OneHRDesk`, H1 `Updates.`

- [ ] **Step 1: Add the page to `EXPECTED_PAGES` and add checks in `scripts/verify.mjs`**

Add to `EXPECTED_PAGES`:
```js
  { path: '/updates/', file: 'updates/index.html', title: 'Updates | OneHRDesk' },
```

Add:
```js
check('updates page lists all 8 notes under the new lede', () => {
  const html = readDist('updates/index.html');
  assert(html.includes('New in OneHRDesk: eight additions. Open any note for the detail.'), 'updates lede missing');
  assert((html.match(/class="whats-new-item"/g) ?? []).length === 8, 'expected 8 update notes');
  assert(html.includes('Attendance &amp; leave, consolidated'), 'first update note missing');
  assert(html.includes('POP reminder → F&amp;F on resignation'), 'last update note missing');
});
```

- [ ] **Step 2: Run build and verify to see the new check fail**

Run: `npm run build && npm run verify`
Expected: `FAIL page /updates/ exists with its title`.

- [ ] **Step 3: Create `src/pages/updates.astro`**

- `<BaseLayout title="Updates" description="New in OneHRDesk: eight additions to the platform.">`
- `<PageHero title="Updates." lede="New in OneHRDesk: eight additions. Open any note for the detail." breadcrumbs={[{ label: 'Home', href: withBase('/') }, { label: 'Updates' }]} />`
- Section with `<WhatsNewList />` (existing component, uses native `<details class="whats-new-item">` and the plus/minus marker).
- `<NextUp links={[{ label: 'Platform overview', href: withBase('/platform/'), note: 'Twelve modules, one login.' }, { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/'), note: 'Hire, deploy, pay and bill.' }, { label: 'For companies', href: withBase('/solutions/companies/'), note: 'Onboard and manage your workforce.' }]} />`
- `<CtaBand />`

- [ ] **Step 4: Run build and verify**

Run: `npm run build && npm run verify`
Expected: all checks `ok`, `verify: all checks passed`.

- [ ] **Step 5: Commit**

```bash
git add src/pages/updates.astro scripts/verify.mjs
git commit -m "add the updates page"
```

---

### Task 17: Final sweep, README and whole-site verification

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update `README.md`**

Describe: the 13-page site map (Home, Platform, 4 family pages, How it works, 2 Solutions pages, Pricing, About, Contact, Updates, 404), where each kind of content lives (`src/data/site.ts`, `home.ts`, `platform.ts`, `solutions.ts`, `about.ts`, `contact.ts`, `pricing.ts`), the `npm run verify` script, and that deploy stays GitHub Pages via `.github/workflows/deploy.yml`.

- [ ] **Step 2: Run the complete automated verification**

```bash
npm run build
npm run verify
grep -rn "ThreadDiagram\|ModuleGroups\|RoleGrid" src/ || echo "no retired components referenced"
grep -rn "var(--dur)" src/ || echo "no old --dur token"
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rn "mouseenter" src/components/ThreadStory.astro || echo "no mouseenter in thread story"
git status --short
```

Expected: `Complete!`; `verify: all checks passed`; `no retired components referenced`; `no old --dur token`; `no transition: all`; `no mouseenter in thread story`; empty `git status` after the final commit.

- [ ] **Step 3: Browser matrix check**

Run: `npm run preview`
Check every route at 320, 360, 375, 768, 1024, 1280, 1440 and 1920px width:
- `document.documentElement.scrollWidth <= window.innerWidth` (no horizontal scroll).
- No console errors.
- With JavaScript disabled: Home thread story shows 8 stages; How it works shows 8 walkthrough steps and 8 roles; mobile menu and dropdowns still open.
- With reduced motion emulated: no motion, all content visible.
- Keyboard: Tab reaches skip link, header links, dropdown toggles, mobile menu button, thread stage buttons, walkthrough buttons and dots, role buttons and details summaries; focus is visible.
- Contact form: empty submit shows the three exact error messages; invalid email shows `Please enter a valid email address.`; valid submit shows the demo success message with `hello@onehrdesk.com` and makes no network request.

- [ ] **Step 4: Final commit**

```bash
git add README.md
git commit -m "document the final website structure"
```


