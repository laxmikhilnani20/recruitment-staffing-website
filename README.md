# OneHRDesk — website

The static marketing website for **OneHRDesk**, the Recruitment & Staffing Platform, built with [Astro](https://astro.build) (v7). It has 13 pages plus a 404 page, and is served as a GitHub Pages project site under the `/recruitment-staffing-website/` base path.

## Site map

| Page | URL | Title | Source |
| --- | --- | --- | --- |
| Home | `/` | `OneHRDesk \| Recruitment & Staffing Platform` | `src/pages/index.astro` |
| Platform overview | `/platform/` | `Platform \| OneHRDesk` | `src/pages/platform/index.astro` |
| Recruit | `/platform/recruit/` | `Recruit \| OneHRDesk` | `src/pages/platform/recruit.astro` |
| Deploy | `/platform/deploy/` | `Deploy \| OneHRDesk` | `src/pages/platform/deploy.astro` |
| Pay & comply | `/platform/pay-and-comply/` | `Pay & comply \| OneHRDesk` | `src/pages/platform/pay-and-comply.astro` |
| Run & grow | `/platform/run-and-grow/` | `Run & grow \| OneHRDesk` | `src/pages/platform/run-and-grow.astro` |
| How it works | `/how-it-works/` | `How it works \| OneHRDesk` | `src/pages/how-it-works.astro` |
| For staffing agencies | `/solutions/staffing-agencies/` | `For staffing agencies \| OneHRDesk` | `src/pages/solutions/staffing-agencies.astro` |
| For companies | `/solutions/companies/` | `For companies \| OneHRDesk` | `src/pages/solutions/companies.astro` |
| Pricing | `/pricing/` | `Pricing \| OneHRDesk` | `src/pages/pricing.astro` |
| About Us | `/about/` | `About Us \| OneHRDesk` | `src/pages/about.astro` |
| Contact | `/contact/` | `Contact \| OneHRDesk` | `src/pages/contact.astro` |
| Updates | `/updates/` | `Updates \| OneHRDesk` | `src/pages/updates.astro` |
| 404 | `/404` (`dist/404.html`) | `Page not found \| OneHRDesk` | `src/pages/404.astro` |

`src/pages/sitemap.xml.ts` builds `dist/sitemap.xml` from `sitemapPaths` in `src/data/routes.ts` (the 13 public pages, in this order; the 404 is not listed). `public/robots.txt` allows all crawlers and `public/favicon.svg` is the favicon.

## Brand and navigation

The brand is **OneHRDesk** (`site.brandName` in `src/data/site.ts`) and the product is "Recruitment & Staffing Platform" (`site.productName`).

- **Header** (`src/components/Header.astro`): the `LogoMark` plus the "OneHRDesk" wordmark. The wordmark is hidden below 360px (`@media (max-width: 359px)`) so the mark and the menu button fit at 320px. From 1024px up the header shows the five top-level navigation items — the Platform and Solutions `<details>` dropdowns, then How it works, Pricing and About — and the "Get in touch" CTA. Below 1024px these collapse into a `<details>` mobile menu sheet with the same links grouped under Platform and Solutions, plus the CTA. Open dropdowns close on an outside click and on Escape, and opening one closes the other.
- **Footer** (`src/components/Footer.astro`): the logo mark, brand name, product name, social links (Facebook, LinkedIn, Instagram, X — placeholder URLs in `site.social`), three link groups (Platform, Solutions, Company) and the contact details (email, phone, location).
- **Page titles** (`src/layouts/BaseLayout.astro`): Home is `OneHRDesk | Recruitment & Staffing Platform`; every other page is `<page title> | OneHRDesk` (for example `Pricing | OneHRDesk`). `BaseLayout.astro` also emits the meta description, Open Graph and Twitter tags and the canonical URL, and wraps each page with the skip link, the reading thread, the header and the footer.
- **Contact placeholders**: the planned domain is `onehrdesk.com`, and the contact email is the placeholder `hello@onehrdesk.com` until that domain is live. Until then the site runs on GitHub Pages under the `/recruitment-staffing-website/` base path (see "Site URL and base path").

## Requirements

- Node.js 22.23.4 or newer (required by Astro 7)
- npm 9.6.5 or newer

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:4321/recruitment-staffing-website/>.

## Build

```bash
npm run build
```

The static site is written to `dist/`:

- `dist/index.html` — Home
- `dist/platform/index.html` — Platform overview
- `dist/platform/recruit/index.html` — Recruit
- `dist/platform/deploy/index.html` — Deploy
- `dist/platform/pay-and-comply/index.html` — Pay & comply
- `dist/platform/run-and-grow/index.html` — Run & grow
- `dist/how-it-works/index.html` — How it works
- `dist/solutions/staffing-agencies/index.html` — For staffing agencies
- `dist/solutions/companies/index.html` — For companies
- `dist/pricing/index.html` — Pricing
- `dist/about/index.html` — About Us
- `dist/contact/index.html` — Contact
- `dist/updates/index.html` — Updates
- `dist/404.html` — 404
- `dist/sitemap.xml` — sitemap generated from `src/data/routes.ts`

To check the production build locally:

```bash
npm run preview
```

Then open <http://localhost:4321/recruitment-staffing-website/>.

## Verify

`scripts/verify.mjs` checks the built site in `dist/`, so build first:

```bash
npm run build
npm run verify
```

`npm run verify` runs `node scripts/verify.mjs` (no dependencies). It runs 49 checks, prints one `ok` line per check and ends with `verify: all checks passed` (any failure prints `FAIL ...` and exits 1):

- **Pages (13 × 2):** every page in `EXPECTED_PAGES` exists at its `dist/` path with its exact `<title>`, and has `og:title`, `og:description` and `twitter:card` tags.
- **Sitemap:** `dist/sitemap.xml` lists every expected page under `https://laxmikhilnani20.github.io/recruitment-staffing-website/`.
- **404:** `dist/404.html` exists, has the title `Page not found | OneHRDesk`, links to the base root, and uses the page hero and thread rule.
- **CTA band:** the Home page uses `See what it would do for your business.` and not the old `See what it would do for your agency.`
- **Links:** every internal `href` and `src` in every built HTML file starts with `/recruitment-staffing-website/` and resolves to a known route or an existing file in `dist/`.
- **Chrome:** the header has the main navigation, dropdowns, mobile sheet and the `Get in touch` CTA; the footer has the three link groups, `hello@onehrdesk.com` and the Updates link.
- **Source guards:** across `src/`, no `transition: all`, no `var(--dur)`, no hardcoded `animation: rise <number>`, no `gradient(`, and no literal hex colours outside `src/styles/global.css` (the `<meta name="theme-color" content="#F7F4EC">` in `BaseLayout.astro` is the one allowed exception); no `mouseenter` in `ThreadStory.astro`.
- **Content:** Home (headline, 8 thread stages, 4 families, 8 thread nodes, `Twelve modules, one login.`, pricing preview, gates, the journey link); Platform overview (thread map with 8 stages, 4 families, differentiators); the four family pages (3 / 2 / 2 / 5 module blocks with their anchors and names, statutory items, gates, the command view, and `Illustrative interface` on every mockup); How it works (headline, 8 walkthrough steps, gates, easy points, 8 role buttons); both Solutions pages (headline, families, cycle or lifecycle, highlighted roles, controls, cross-link); Pricing (both plans, the notes, the pricing FAQ and the link to `/contact/#faq`); About (breadcrumbs, headline, pillars, principles, roadmap, never list); Contact (form ids, FAQ anchor, organisation wording); Updates (lede, 8 notes, first and last note).

## Where to change things

### Brand name

`src/data/site.ts` → `site.brandName` (`OneHRDesk`) and `site.productName` (`Recruitment & Staffing Platform`). The header shows `LogoMark` plus the wordmark (hidden below 360px so the mark and menu button fit at 320px), the footer shows "OneHRDesk" above "Recruitment & Staffing Platform", and `src/layouts/BaseLayout.astro` builds every page title from them: Home is `OneHRDesk | Recruitment & Staffing Platform`, every other page is `<page title> | OneHRDesk`.

The logo is the OneHRDesk mark — three linked nodes (two purple, one orange) joined by a lavender line — plus the "OneHRDesk" wordmark with "HR" in purple:

- `src/components/LogoMark.astro` draws the mark (32 × 32). `public/favicon.svg` draws the same mark as the favicon.
- The wordmark is `site.brandName` split around `HR` in `Header.astro` (`<span class="brand-hr">`) and `Footer.astro` (`<span class="footer-brand-hr">`), so "One" and "Desk" use `--logo-ink` (or `--paper` in the footer) and "HR" uses `--logo-purple` (or `--logo-purple-light` on the dark footer).
- Logo colours live in `src/styles/global.css`: `--logo-purple`, `--logo-purple-light`, `--logo-orange`, `--logo-line`, `--logo-ink`.

### Contact details

`src/data/site.ts` → `site.contact`:

```ts
contact: {
  email: 'hello@onehrdesk.com', // placeholder until onehrdesk.com is live
  phone: '+91 00000 00000',     // placeholder
  location: 'India',
},
```

These values are used by the footer (`src/components/Footer.astro`), the contact details card on the Contact page (`src/components/ContactForm.astro`) and the demo form's success message. The email in the success message is inlined at build time (`define:vars`), so rebuild after changing it.

### Content

All copy lives in `src/data/`:

| Kinds of content | File |
| --- | --- |
| Brand, navigation, footer groups, contact details, social links, `withBase()` | `src/data/site.ts` |
| Public page list for `sitemap.xml` | `src/data/routes.ts` |
| Thread stages, module families and modules, gates, easy points, roles, walkthrough, "New in this version" notes, differentiators | `src/data/home.ts` |
| Family page extras: per-module "Inside" bullets, roles, rules, mockup fields; family stage mapping and next family | `src/data/platform.ts` |
| The two Solutions pages | `src/data/solutions.ts` |
| About Us | `src/data/about.ts` |
| Contact topics and FAQs | `src/data/contact.ts` |
| Pricing plans and notes | `src/data/pricing.ts` |

- **`src/data/site.ts`** — `site.brandName`, `productName`, `description`, `cta` (the "Get in touch" button), `nav` (Platform and Solutions with `children`, then How it works, Pricing and About), `footerGroups` (Platform, Solutions, Company), `contact` (email, phone, location) and `social` (Facebook, LinkedIn, Instagram, X — placeholder URLs). It also exports `withBase()`, which prefixes internal links and asset paths with the site's base path.
- **`src/data/routes.ts`** — `sitemapPaths`: the 13 public page paths in site map order. Read by `src/pages/sitemap.xml.ts` to build `dist/sitemap.xml`.
- **`src/data/home.ts`** — the shared product content:
  - `thread`: the 8 stages (Requirement → Candidate → Employee → Deployed → Attendance → Payslip → Invoice → Margin), each with its detail, record-card fields and family.
  - `moduleGroups`: the 4 families and their 12 modules — Recruit 3 (Clients & requirements, Recruitment (ATS), Placements & fees), Deploy 2 (Contract staffing, Workforce HRMS), Pay & comply 2 (Payroll & compliance, Billing & receivables), Run & grow 5 (Portals, Analytics & MIS, Attrition data, Manpower budget, White-label & admin). Each family has a `slug`, `tone`, `line` and its modules have `name`, `anchor`, `icon` and `detail`.
  - `gates` (3) and `gateFacts` (3), `easyPoints` (6), `roles` (8), `walkthrough` (8 steps with a rule each), `whatsNew` (8 notes) and `differentiators` (5).
- **`src/data/platform.ts`** — the family pages' extra content: `familyMeta` maps each family slug to its thread stage indices and the next family; `moduleExtras` holds, per module anchor, the "Inside" bullets, "Who uses it" roles, an optional rule, and the illustrative mockup's title, fields and status.
- **`src/data/solutions.ts`** — `agencyPage` and `companyPage` for `/solutions/staffing-agencies/` and `/solutions/companies/`: meta title and description, H1, lede, optional opening line, four family benefits, flow heading and items, team heading and role names, portal heading and items, controls, and the cross-link to the other page. Rendered by `src/components/SolutionSections.astro`.
- **`src/data/about.ts`** — About Us: `pillars`, `principles`, `roadmap` and `neverList`.
- **`src/data/contact.ts`** — Contact: `topics` (the form's Topic options) and `faqs` (7 questions). The `How is OneHRDesk priced?` FAQ is also shown on `/pricing/`, and the build throws if it is missing.
- **`src/data/pricing.ts`** — `pricingPlans` (Flat: ₹10,000 per month, up to 50 employees on payroll; Per employee: ₹850 per employee per month) and `pricingNotes` ("Prices exclude 18% GST.", "Start with a 14-day free trial.", "Annual billing comes at a discount."). Used on `/pricing/` and the Home pricing preview.

### Components

The pages render the data through the shared layout `src/layouts/BaseLayout.astro` and the components in `src/components/`:

- **Layout and chrome:** `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `PageHero.astro` (breadcrumbs via `Breadcrumbs.astro` and the `ThreadRule.astro` thread line), `NextUp.astro`, `SectionHeader.astro`, `CtaBand.astro`, `Icon.astro`, `LogoMark.astro`.
- **Home:** `ThreadStory.astro` (with `RecordCard.astro`), `GateFlow.astro`, `FamilyRows.astro` and `ThreadRule.astro`; the pricing preview reads `src/data/pricing.ts` directly.
- **Platform:** `ThreadMap.astro` (overview), `ModuleBlock.astro` (with `ModuleMockup.astro`), `ThreadSegment.astro`, `RecruitVisual.astro`, `DeployVisual.astro`, `PayComplyVisual.astro` (with `CycleDial.astro`), `RunGrowVisual.astro` (the command view).
- **How it works:** `Walkthrough.astro`, `GateFlow.astro`, `RoleSwitcher.astro`.
- **Solutions:** `SolutionSections.astro`.
- **Pricing, Contact, Updates:** `PricingCards.astro`, `ContactForm.astro`, `FaqList.astro`, `WhatsNewList.astro`.

How the interactive parts behave:

- `ThreadStory.astro` (Home), `Walkthrough.astro` and `RoleSwitcher.astro` (How it works) and `RunGrowVisual.astro` (Run & grow) are progressive enhancement. With JavaScript off, the thread story lists all 8 stages with their detail and fields, the walkthrough shows all 8 steps, the role switcher shows all 8 roles as a list, and the command view shows all of its panels. With JavaScript on they become the interactive controls. Their scripts initialise on `astro:page-load` (and on `DOMContentLoaded` for the first load) and guard with a `data-ready` flag, so they re-initialise correctly across `ClientRouter` navigation.
- FAQ answers and "New in this version" notes use native `<details>`, so they work with JavaScript off. The header dropdowns and the mobile menu sheet are native `<details>` too; the script only adds close-on-outside-click, Escape and the `menu-open` scroll lock.

### Design tokens

`src/styles/global.css` — the `:root` block at the top of the file holds every colour, font, type size, layout and motion token used across the site, including the brand logo tokens (`--logo-purple`, `--logo-purple-light`, `--logo-orange`, `--logo-line`, `--logo-ink`). Components reference them with `var(--…)`; add or adjust a token there rather than writing literal values in component styles. Colours, fonts and type sizes are fully tokenised and the shared motion tokens live in `:root` too; component styles may still contain literal spacing and size values (padding, gaps, widths, breakpoints), but no animation or transition duration is hardcoded.

Motion tokens: `--ease` (`cubic-bezier(0.23, 1, 0.32, 1)`), `--ease-in-out` (`cubic-bezier(0.77, 0, 0.175, 1)`), `--dur-micro` (120ms), `--dur-short` (200ms), `--dur-long` (280ms) and `--dur-reveal` (700ms). `@keyframes rise` (18px travel) is the hero entrance; scroll reveals use the `[data-reveal]` transition (20px travel over `--dur-reveal`, staggered with `--i`); `@keyframes rise-sm` (8px travel) is the small text swap used by the thread detail panel, walkthrough steps, role switcher panel, Run & grow command panels, FAQ answers (Contact and Pricing), "New in this version" details and the contact form success message. The reading thread at the top of the page uses `@keyframes scroll-thread` (CSS scroll-driven animation where supported, no JavaScript). Hover transform effects only run inside `@media (hover: hover) and (pointer: fine)`. Motion animates `transform` and `opacity` only (colour, background-colour and border-colour state changes are plain `--dur-short` transitions); each animation is inside `@media (prefers-reduced-motion: no-preference)`, and the `@media (prefers-reduced-motion: reduce)` block in `global.css` shows reveal items immediately and drops animation and transition durations. There is no `transition: all` and no `var(--dur)` anywhere in `src/` (checked by `npm run verify`).

### Fonts

Fraunces (display) and Public Sans (body) are loaded from Google Fonts by the `<link>` in `src/layouts/BaseLayout.astro`; the fallback font stacks are defined in `src/styles/global.css` (`--font-display`, `--font-body`), so the site stays readable if Google Fonts is unavailable.

### Site URL and base path

The site is served as a GitHub Pages project site at <https://laxmikhilnani20.github.io/recruitment-staffing-website/>, so `astro.config.mjs` sets `site: 'https://laxmikhilnani20.github.io'` and `base: '/recruitment-staffing-website'`. Every internal link and asset path goes through `withBase()` in `src/data/site.ts`, which prefixes `import.meta.env.BASE_URL`. The planned custom domain is `onehrdesk.com`; to serve the site from that domain root later, remove `base` from `astro.config.mjs` — `withBase()` then returns `/…` paths unchanged. `astro.config.mjs` has not been changed yet.

## Product documents

The BRD, founder's guide, FRD, user stories, business flows, app module design and questionnaire are in [`docs/product/`](docs/product/README.md). The website design spec and implementation plan are in `docs/superpowers/specs/2026-12-30-final-website-design.md` and `docs/superpowers/plans/2026-12-30-final-website.md`.

## Deploy

The site is fully static. Run `npm run build` and deploy the contents of `dist/` to any static host.

Links use directory-style URLs with trailing slashes (`/platform/`, `/solutions/companies/`, prefixed by the base path) because `build.format: 'directory'` is set in `astro.config.mjs`.

### GitHub Pages (configured)

`.github/workflows/deploy.yml` is the deployment: on every push to `main` (or manually from the Actions tab) it builds the site with `withastro/action@v6` and deploys it with `actions/deploy-pages@v5`. The repository's Settings → Pages → Source must be **GitHub Actions**.

Live URL: <https://laxmikhilnani20.github.io/recruitment-staffing-website/>

### Vercel

- Import the repository; framework preset: Astro.
- Build command: `npm run build`
- Output directory: `dist`

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### Cloudflare Pages

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`

### Any other static host

Upload the contents of `dist/` to the web root, keeping the directory structure as it is (`platform/`, `how-it-works/`, `solutions/`, `pricing/`, `about/`, `contact/`, `updates/`, `404.html`, `sitemap.xml`, `_astro/`, `favicon.svg`, `robots.txt`) — for example an S3 bucket + CloudFront, or nginx.
The build is configured for the project site path `/recruitment-staffing-website/`; to serve it at a domain root instead (for example an S3 bucket, or a GitHub Pages user site), remove `base` from `astro.config.mjs` and rebuild.

## Notes

- The contact form is a demo: `src/components/ContactForm.astro` validates the fields in the browser and shows a success message. It does not send anything and makes no network request. With JavaScript disabled it falls back to the browser's native validation (`required` and `type="email"`); with JavaScript on, the exact error strings are `Please tell us your name.`, `Please enter your email address.`, `Please enter a valid email address.` and `Please write a short message.`, and a valid submit shows `This is a demo website, so your message was not sent.` with `hello@onehrdesk.com`.
- With JavaScript disabled, all content still renders: the header dropdowns and mobile menu sheet, the FAQ answers and the "New in this version" notes are native `<details>`, the thread story shows all 8 stages with detail and fields, the walkthrough shows all 8 steps, the role switcher shows all 8 roles, and the Run & grow command view shows all of its panels.
- Motion is progressive enhancement: the hero entrance, scroll reveals, the thread detail panel, walkthrough steps, role switcher panel, Run & grow command panels, FAQ answers, "New in this version" notes, the pricing FAQ and the contact form success message all use the motion tokens in `src/styles/global.css` and respect `prefers-reduced-motion`, and all content stays visible with JavaScript disabled.
- Git ignores `node_modules/`, `dist/`, `.astro/`, `.DS_Store` and `.hallmark/` (see `.gitignore`), so the build output and design-tool scratch files are never committed.
