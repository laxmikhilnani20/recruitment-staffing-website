# OneHRDesk brand, pricing, new modules and motion polish — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the website into the OneHRDesk company site: add the OneHRDesk brand and social links, a Pricing section (₹10,000/month flat up to 50 employees on payroll, or ₹900 per employee per month; 18% GST extra; 14-day free trial; annual discount), two new modules (Attrition data, Manpower budget) making twelve, and apply the `improve-animations` fixes.

**Architecture:** Astro 7 static site at the repository root. Copy lives in `src/data/*.ts`, components in `src/components/`, motion tokens and base CSS in `src/styles/global.css`, layout in `src/layouts/BaseLayout.astro`. `withBase()` in `src/data/site.ts` prefixes the GitHub Pages base path. `astro.config.mjs` stays on GitHub Pages (`site: https://laxmikhilnani20.github.io`, `base: /recruitment-staffing-website`).

**Tech Stack:** Astro `^7.5.3`, plain CSS custom properties, vanilla JS, TypeScript data files.

**Spec:** the design agreed in conversation on 2026-12-30 (brand name, pricing numbers, modules, animation audit). The plan text below is binding.

## Global Constraints

- Brand name is **OneHRDesk** (capital O, H, R, D). Header brand slot = `LogoMark` + wordmark "OneHRDesk" (wordmark hidden under 640px so the 4 nav links fit at 360px). Footer shows "OneHRDesk" above "Recruitment & Staffing Platform". Titles: Home `OneHRDesk | Recruitment & Staffing Platform`, About Us `About Us | OneHRDesk`, Contact `Contact | OneHRDesk`.
- Keep the GitHub Pages configuration (`site: 'https://laxmikhilnani20.github.io'`, `base: '/recruitment-staffing-website'`). `onehrdesk.com` is the planned domain only; do not change `astro.config.mjs`.
- `site.contact.email` becomes `hello@onehrdesk.com` (placeholder until the domain is live). The contact form's success message uses it: `Thanks, ${name}. This is a demo website, so your message was not sent. You can reach us at hello@onehrdesk.com.`
- Pricing facts (exact, do not invent other numbers): Flat **₹10,000 per month** for **up to 50 employees on payroll**; per-employee **₹900 per employee per month**; **prices exclude 18% GST**; **14-day free trial**; **annual billing at a discount**.
- Exactly 3 pages: `/`, `/about/`, `/contact/`.
- "What's inside." shows **twelve modules** (`Ten modules, one login.` → `Twelve modules, one login.`), adding **Attrition data** and **Manpower budget** to the "Run & grow" family.
- Footer social links: **Facebook, LinkedIn, Instagram, X** — icon + visible label, `aria-label` on each link, placeholder URLs in `site.social`.
- Every colour and font via CSS custom properties in `:root` in `src/styles/global.css`; no literal hex colours or font families outside `global.css`; no `transition: all`; never animate `width`, `height`, `top`, `left`; `prefers-reduced-motion` fallback; visible `:focus-visible` (`var(--ink)` on light surfaces, `var(--accent)` on dark surfaces); skip link; labels on every input; content visible with JS disabled.
- Motion tokens (improve-animations audit): `--ease: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--dur-micro: 120ms`, `--dur-short: 200ms`, `--dur-long: 280ms`, `--dur-reveal: 700ms`. No hardcoded animation/transition durations in components; hover transform effects only inside `@media (hover: hover) and (pointer: fine)`; ThreadDiagram selects on click/focus only (remove `mouseenter`); small text swaps use `rise-sm` (8px travel).
- Contact form behaviour stays exact (ids, labels, error strings, success string, no network request). IDs: `contact-form`, `name`, `email`, `company`, `phone`, `topic`, `message`, `name-error`, `email-error`, `message-error`, `form-success`. Error strings: "Please tell us your name.", "Please enter your email address.", "Please enter a valid email address.", "Please write a short message."
- No new dependencies. English only. `₹` for amounts. `npm run build` prints `Complete!`.

## Review Focus

1. No horizontal scroll at 360 / 768 / 1280 / 1920; the header with wordmark + 4 nav links fits at 360px (wordmark hidden <640px).
2. Titles, header and footer show "OneHRDesk" exactly.
3. Pricing copy exact: ₹10,000 per month, 50 employees on payroll, ₹900 per employee per month, 18% GST, 14-day free trial, annual billing discount.
4. Twelve module entries render and "Twelve modules, one login." is the lede; new icons render.
5. Four social links with accessible names and ≥44px targets.
6. All motion uses the shared tokens (grep for hardcoded `animation: rise [0-9]` returns nothing); reduced-motion and JS-off still show all content; hover transforms are gated; no `mouseenter` selection in ThreadDiagram.
7. Contact form still validates with the exact messages, success message with `hello@onehrdesk.com`, no network request.
8. `sloplint` static + render tier on all 3 URLs: 0 FAIL, 0 REFLEX.

---

### Task 1: OneHRDesk brand and social links

**Files:**
- Modify: `website/src/data/site.ts`
- Modify: `website/src/layouts/BaseLayout.astro`
- Modify: `website/src/components/Header.astro`
- Modify: `website/src/components/Footer.astro`
- Modify: `website/src/components/Icon.astro`
- Modify: `website/package.json`

- [ ] **Step 1: `src/data/site.ts`** — set the brand and add socials:
```ts
import { ... } // unchanged withBase
export const site = {
  brandName: 'OneHRDesk',
  productName: 'Recruitment & Staffing Platform',
  description:
    'OneHRDesk runs a recruitment and staffing business end to end: clients, candidates, deployment, attendance, payroll, compliance, manpower budget and billing.',
  nav: [
    { label: 'Home', href: withBase('/') },
    { label: 'About Us', href: withBase('/about/') },
    { label: 'Contact', href: withBase('/contact/') },
  ],
  contact: {
    email: 'hello@onehrdesk.com',
    phone: '+91 00000 00000', // placeholder
    location: 'India',
  },
  social: [
    { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/onehrdesk' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/onehrdesk' },
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/onehrdesk' },
    { label: 'X', icon: 'x', href: 'https://x.com/onehrdesk' },
  ],
};
```
(Task 2 adds the Pricing nav item to this same array.)

- [ ] **Step 2: `src/components/Icon.astro`** — add these four stroke icons to the `icons` map:
```ts
facebook: '<path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9a1 1 0 0 1 1-1z"/>',
linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
x: '<path d="M4 4l16 16"/><path d="M20 4L4 20"/>',
```

- [ ] **Step 3: `src/layouts/BaseLayout.astro`** — change line 15 (title):
```ts
const pageTitle = title === site.productName ? `${site.brandName} | ${site.productName}` : `${title} | ${site.brandName}`;
```

- [ ] **Step 4: `src/components/Header.astro`** — brand link:
  - `aria-label="OneHRDesk home"` (use `{site.brandName} home`); inside the link add `<span class="brand-name">{site.brandName}</span>` after `<LogoMark />`.
  - `.header-brand` gap 8px.
  - `.brand-name { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 600; letter-spacing: -0.02em; color: var(--ink); white-space: nowrap; }`
  - `@media (max-width: 639px) { .brand-name { display: none; } }`
  - Wrap the `.header-brand:hover :global(.logo-mark)` transform rule in `@media (hover: hover) and (pointer: fine)` (keep the transition outside).
  - Replace `transition: color var(--dur) var(--ease)` with `var(--dur-short)` only in Task 4; leave `--dur` usage for now.

- [ ] **Step 5: `src/components/Footer.astro`** — brand block and socials:
  - Add `<p class="footer-brand-name">{site.brandName}</p>` before `.footer-product`; style it `font-family: var(--font-display); font-size: var(--text-xl); font-weight: 600; color: var(--paper); margin: 16px 0 0;` and make `.footer-product` `--text-base`, `color: var(--paper)`, `margin: 4px 0 0; font-family: var(--font-body); font-weight: 500;`.
  - Add after `.footer-product`:
    ```astro
    <ul class="footer-social" role="list" aria-label="Social media">
      {site.social.map((item) => (
        <li>
          <a href={item.href} aria-label={`OneHRDesk on ${item.label}`} target="_blank" rel="noopener noreferrer">
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
    ```
    (import `Icon from './Icon.astro'`). Style `.footer-social { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 20px 0 0; padding: 0; list-style: none; }` and `.footer-social a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--paper); font-size: var(--text-sm); text-decoration: none; transition: color var(--dur-short) var(--ease); }` with `:hover { color: var(--accent); }` (keep the existing `--dur` token if Task 4 has not run yet).
  - Wrap the `.footer-brand-link:hover :global(.logo-mark)` transform in `@media (hover: hover) and (pointer: fine)`.

- [ ] **Step 6: `package.json`** — `"name": "onehrdesk-website"`.

- [ ] **Step 7: build and verify**
```bash
npm run build
grep -o "<title>[^<]*</title>" dist/index.html dist/about/index.html dist/contact/index.html
grep -q ">OneHRDesk<" dist/index.html && echo "wordmark OK"
grep -q 'aria-label="OneHRDesk on Facebook"' dist/index.html && echo "social OK"
```
Expected: `Complete!`; titles `OneHRDesk | Recruitment &amp; Staffing Platform`, `About Us | OneHRDesk`, `Contact | OneHRDesk`; `wordmark OK`; `social OK`.
Also check in a browser at 360, 768 and 1280 that there is no horizontal scroll (`scrollWidth === clientWidth`) and the header fits (wordmark hidden at 360, visible at ≥640).

- [ ] **Step 8: commit** — `git add -A && git commit -m "brand: OneHRDesk wordmark, titles and social links"`

---

### Task 2: Pricing section, nav link and pricing FAQ

**Files:**
- Create: `website/src/data/pricing.ts`
- Create: `website/src/components/PricingCards.astro`
- Modify: `website/src/pages/index.astro`
- Modify: `website/src/data/site.ts` (nav)
- Modify: `website/src/data/contact.ts`

- [ ] **Step 1: `src/data/pricing.ts`** with exactly this content:
```ts
export const pricingPlans = [
  {
    name: 'Flat',
    price: '₹10,000',
    unit: 'per month',
    fit: 'Up to 50 employees on payroll',
    detail: 'One flat price for the whole platform, up to 50 people on payroll. Every module, every role.',
    icon: 'users',
  },
  {
    name: 'Per employee',
    price: '₹900',
    unit: 'per employee, per month',
    fit: 'Pay only for the people you run',
    detail: 'No flat fee. Pay per employee on payroll. Every module, every role.',
    icon: 'id-card',
  },
];

export const pricingNotes = [
  'Prices exclude 18% GST.',
  'Start with a 14-day free trial.',
  'Annual billing comes at a discount.',
];
```

- [ ] **Step 2: `src/components/PricingCards.astro`**:
  - Imports `Icon`, `pricingPlans`, `pricingNotes`.
  - Markup: `<ul class="pricing-grid" role="list">` → for each plan: `<li class="pricing-card" data-reveal style={`--i: ${index}`}>` containing `<span class="pricing-icon" aria-hidden="true"><Icon name={plan.icon} size={24} /></span>`, `<h3 class="pricing-name">{plan.name}</h3>`, `<p class="pricing-price">{plan.price}<span class="pricing-unit">{plan.unit}</span></p>`, `<p class="pricing-fit">{plan.fit}</p>`, `<p class="pricing-detail">{plan.detail}</p>`. After the grid: `<ul class="pricing-notes" role="list">` with the 3 notes.
  - Styles: grid 1 col → 2 cols at `min-width: 720px`, gap `16px 24px`; card `background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: clamp(24px, 3vw, 32px);`; first card `border-top: 3px solid var(--accent);`; `.pricing-icon { color: var(--teal); }`; `.pricing-name { font-size: var(--text-lg); color: var(--ink); }`; `.pricing-price { margin: 12px 0 0; font-family: var(--font-display); font-size: var(--text-3xl); font-weight: 600; line-height: 1.05; color: var(--ink); font-variant-numeric: tabular-nums; }`; `.pricing-unit { display: block; margin-top: 8px; font-family: var(--font-body); font-size: var(--text-sm); font-weight: 600; color: var(--muted); }`; `.pricing-fit { margin: 16px 0 0; font-weight: 600; color: var(--ink); }`; `.pricing-detail { margin: 8px 0 0; color: var(--text); }`; `.pricing-notes { display: grid; gap: 8px; margin: 24px 0 0; padding: 0; list-style: none; font-size: var(--text-sm); color: var(--muted); }` with a 6px marigold dot before each note (flex + `::before`).

- [ ] **Step 3: `src/pages/index.astro`**:
  - `import PricingCards from '../components/PricingCards.astro';`
  - After the `#whats-new` section and before `<CtaBand />`:
    ```astro
    <section id="pricing" class="section section-sand">
      <div class="container">
        <SectionHeader heading="Pricing." lede="Two ways to pay. Every module included." />
        <PricingCards />
      </div>
    </section>
    ```

- [ ] **Step 4: `src/data/site.ts`** — add `{ label: 'Pricing', href: withBase('/#pricing') }` to `site.nav` between About Us and Contact. The header link count becomes 4; verify it fits at 360px (wordmark hidden below 640px).

- [ ] **Step 5: `src/data/contact.ts`** — add this FAQ after the first FAQ:
```ts
  {
    q: 'How is OneHRDesk priced?',
    a: '₹10,000 a month flat for up to 50 employees on payroll, or ₹900 per employee per month. Prices exclude 18% GST. There is a 14-day free trial, and annual billing comes at a discount.',
  },
```

- [ ] **Step 6: build and verify**
```bash
npm run build
grep -q "₹10,000" dist/index.html && grep -q "up to 50 employees on payroll\|Up to 50 employees on payroll" dist/index.html && echo "flat OK"
grep -q "₹900" dist/index.html && echo "per-employee OK"
grep -q "18% GST" dist/index.html && echo "gst OK"
grep -q "14-day free trial" dist/index.html && echo "trial OK"
grep -q 'id="pricing"' dist/index.html && echo "pricing section OK"
grep -q "How is OneHRDesk priced?" dist/contact/index.html && echo "pricing FAQ OK"
```
Expected: `Complete!` and every `OK` line.
Browser check at 360px: header has 4 nav links and no horizontal scroll; `#pricing` anchor scrolls to the pricing section from the Home page and from another page (`/recruitment-staffing-website/#pricing`).

- [ ] **Step 7: commit** — `git add -A && git commit -m "add pricing section, nav link and pricing FAQ"`

---

### Task 3: Attrition data and Manpower budget modules

**Files:**
- Modify: `website/src/data/home.ts`
- Modify: `website/src/components/Icon.astro`
- Modify: `website/src/pages/index.astro`

- [ ] **Step 1: `src/components/Icon.astro`** — add:
```ts
'user-minus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11h6"/>',
calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 12h2M14 12h2M8 16h2M14 16h2"/>',
```

- [ ] **Step 2: `src/data/home.ts`** — in the `moduleGroups` entry with `family: 'Run & grow'`:
  - `line: 'Portals, insight, manpower planning and your own brand.'`
  - `modules`: keep `Portals`, `Analytics & MIS`, insert after `Analytics & MIS`:
    ```ts
    {
      name: 'Attrition data',
      icon: 'user-minus',
      detail:
        'Attrition rate overall and by client, site, agency, role and tenure; voluntary vs involuntary; early attrition in the first 90 days; exit reasons; the cost of every exit; and the guarantee-period replacements it triggers.',
    },
    {
      name: 'Manpower budget',
      icon: 'calculator',
      detail:
        "The year's people plan by month, client and site: approved headcount, planned hires and exits, salary and statutory cost, expected revenue and true margin, with actual payroll and billing beside the budget.",
    },
    ```
    then `White-label & admin`. The family now has 5 modules.

- [ ] **Step 3: `src/pages/index.astro`** — `Ten modules, one login. Open any module to see what it does.` → `Twelve modules, one login. Open any module to see what it does.`

- [ ] **Step 4: build and verify**
```bash
npm run build
grep -c 'class="module"' dist/index.html
grep -q "Attrition data" dist/index.html && echo "attrition OK"
grep -q "Manpower budget" dist/index.html && echo "manpower OK"
grep -q "Twelve modules, one login." dist/index.html && echo "twelve OK"
```
Expected: `Complete!`, `12`, `attrition OK`, `manpower OK`, `twelve OK`.
Also check the module family line and that the two new details open (details/summary native).

- [ ] **Step 5: commit** — `git add -A && git commit -m "add attrition data and manpower budget modules"`

---

### Task 4: Motion polish (improve-animations audit) and README

**Files:**
- Modify: `website/src/styles/global.css`
- Modify: `website/src/components/ModuleGroups.astro`, `FaqList.astro`, `WhatsNewList.astro`, `Walkthrough.astro`, `ContactForm.astro`, `ThreadDiagram.astro`, `Header.astro`, `Footer.astro`
- Modify: `website/README.md`

- [ ] **Step 1: `src/styles/global.css` motion tokens** — replace the Motion block with exact values:
```css
  /* Motion */
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --dur-micro: 120ms;
  --dur-short: 200ms;
  --dur-long: 280ms;
  --dur-reveal: 700ms;
```
  Remove `--dur`. Replace every `var(--dur)` in the repo with `var(--dur-short)`. Replace `0.7s` in `.hero-enter > *` (`animation: rise 0.7s var(--ease) both;`) and in `.js [data-reveal]` transitions with `var(--dur-reveal)`.

- [ ] **Step 2: add `@keyframes rise-sm`** right after `@keyframes rise`:
```css
@keyframes rise-sm {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}
```

- [ ] **Step 3: replace hardcoded small-swap animations** with `animation: rise-sm var(--dur-long) var(--ease);`:
  - `src/components/ModuleGroups.astro` (`.module[open] .module-detail`, currently `rise 0.3s`)
  - `src/components/FaqList.astro` (`.faq[open] .faq-answer`, currently `rise 0.4s`)
  - `src/components/WhatsNewList.astro` (`.whats-new-item[open] .whats-new-detail`, currently `rise 0.3s`)
  - `src/components/Walkthrough.astro` (`.walkthrough-step[data-active='true']`, currently `rise 0.3s`)
  - `src/components/ContactForm.astro` (`.form-success:not(:empty)`, currently `rise 0.4s`)
  - `src/components/ThreadDiagram.astro` (`.thread-panel-text.is-updating`, currently `rise 0.25s`)

- [ ] **Step 4: ThreadDiagram no hover selection** — in `src/components/ThreadDiagram.astro`'s script, remove the line
  `node.addEventListener('mouseenter', () => select(index));`
  Keep `click` and `focus` listeners (lines 68 and 70).

- [ ] **Step 5: gate hover transforms** inside `@media (hover: hover) and (pointer: fine)`:
  - `src/styles/global.css`: `.btn:not(:disabled):not([aria-disabled='true']):hover { transform: translateY(-1px); }`
  - `src/components/Header.astro`: `.header-brand:hover :global(.logo-mark) { transform: rotate(-8deg); }`
  - `src/components/Footer.astro`: `.footer-brand-link:hover :global(.logo-mark) { transform: rotate(-8deg); }`

- [ ] **Step 6: README.md** — update:
  - "Brand name" section: brand is **OneHRDesk** (`site.brandName`), shown as the header wordmark + footer name; title format `OneHRDesk | Recruitment & Staffing Platform`, `About Us | OneHRDesk`, `Contact | OneHRDesk`; contact email placeholder `hello@onehrdesk.com`; planned domain `onehrdesk.com`, but the site currently runs on GitHub Pages with the base path.
  - "Content" section: name the new `src/data/pricing.ts` (flat ₹10,000/month up to 50 employees on payroll; ₹900 per employee per month; 18% GST extra; 14-day free trial; annual discount) and that Home now has 12 modules including Attrition data and Manpower budget, plus the `#pricing` section and nav item.
  - "Design tokens" or a note: motion tokens are `--ease`, `--ease-in-out`, `--dur-micro` 120ms, `--dur-short` 200ms, `--dur-long` 280ms, `--dur-reveal` 700ms; animations respect `prefers-reduced-motion`.
  - Keep the GitHub Pages site URL section accurate (no change to `astro.config.mjs`).

- [ ] **Step 7: verify**
```bash
npm run build
grep -rn "var(--dur)" src/ || echo "no old --dur token"
grep -rnE "animation: rise [0-9]" src/ || echo "no hardcoded rise durations"
grep -rn "mouseenter" src/components/ThreadDiagram.astro || echo "no mouseenter"
grep -rn "hover: hover" src/ | head -5
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
```
Expected: `Complete!`; `no old --dur token`; `no hardcoded rise durations`; `no mouseenter`; at least 3 `@media (hover: hover)` lines; `no transition: all`; `no literal colours outside global.css`.
Browser checks: 3 pages at 360/768/1280/1920 no horizontal scroll; contact form empty/invalid/valid still exact; FAQ/details open; ThreadDiagram selects only on click/focus; reduced-motion and JS-off still show everything; no console errors.

- [ ] **Step 8: commit** — `git add -A && git commit -m "polish motion: tokens, hover gating, click-only thread selection; update README"`

---

## Final verification (after all tasks)

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:

```bash
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
grep -o "<title>[^<]*</title>" dist/index.html dist/about/index.html dist/contact/index.html
grep -q ">OneHRDesk<" dist/index.html && echo "wordmark OK"
grep -q "Twelve modules, one login." dist/index.html && echo "twelve modules OK"
grep -q 'id="pricing"' dist/index.html && echo "pricing OK"
grep -q "₹10,000" dist/index.html && echo "flat price OK"
grep -q "₹900" dist/index.html && echo "per-employee price OK"
grep -q "18% GST" dist/index.html && echo "gst OK"
grep -q "14-day free trial" dist/index.html && echo "trial OK"
grep -q "How is OneHRDesk priced?" dist/contact/index.html && echo "pricing FAQ OK"
grep -c 'class="module"' dist/index.html
grep -rn "var(--dur)" src/ || echo "no old --dur token"
grep -rnE "animation: rise [0-9]" src/ || echo "no hardcoded rise durations"
grep -rn "mouseenter" src/components/ThreadDiagram.astro || echo "no mouseenter"
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
git log --oneline -6
```

Expected: `Complete!`; `3 pages OK`; titles `OneHRDesk | Recruitment &amp; Staffing Platform`, `About Us | OneHRDesk`, `Contact | OneHRDesk`; all `OK` lines; `12`; `no old --dur token`; `no hardcoded rise durations`; `no mouseenter`; `no transition: all`; `no literal colours outside global.css`; 4 new commits on `three-page-website`.
