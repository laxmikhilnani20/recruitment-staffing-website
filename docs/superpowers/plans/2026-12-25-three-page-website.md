# Recruitment & Staffing Platform website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 3-page Astro static website (Home, About Us, Contact) for the recruitment & staffing platform — brand name left blank — explaining what the app is, how it differs from others, and the 8 handwritten "new version" notes.

**Architecture:** Astro 7 static site (`output: 'static'`), no integrations, no UI framework. One `BaseLayout.astro` owns `<head>`, Header, `<main>` and Footer. All copy lives in typed data files under `src/data/`; presentational components render it. The only client-side script is the contact form validation.

**Tech Stack:** Astro `^7.5.3` (needs Node ≥ 22.23.4; this machine has v26.9.0), plain CSS with `:root` tokens, vanilla JS for the form, Google Fonts (Fraunces + Public Sans, with system fallbacks).

**Spec:** the design agreed in conversation on 2026-12-25 (Option B — Astro; Home / About Us / Contact; brand name blank; forest green + marigold + warm paper; "one thread" hero). The plan text below is the binding specification.

## Global Constraints

- Brand name is blank: `src/data/site.ts` has `brandName: ''`; no wordmark text is rendered anywhere. Header shows only `LogoMark` (abstract SVG, no letters). Page titles use "Recruitment & Staffing Platform".
- Exactly 3 pages: `/`, `/about/`, `/contact/` (`build.format: 'directory'`).
- No invented metrics, testimonials, client logos or case studies — only facts from the documents in `/Users/laxmikhilnani/Documents/Nikita/`.
- Every colour and font comes from CSS custom properties in `:root` at the top of `src/styles/global.css`; no literal colours/font families elsewhere (use `var(--…)`).
- `overflow-x: clip` on `html` and `body`; no `transition: all`; never animate `width`, `height`, `top`, `left`; `prefers-reduced-motion: reduce` fallback; visible `:focus-visible` (`var(--ink)` outline on light surfaces, `var(--accent)` on dark surfaces such as `.site-footer` and `.cta-band`); skip link; labels on every input.
- Content must render with JS disabled (FAQ uses `<details>/<summary>`).
- Responsive 360px → 1920px; container max 1200px.
- English only; `₹` for amounts.
- Dev server: `npm run dev` → `http://localhost:4321/`; build: `npm run build` → `dist/`.

## Review Focus

1. Contact form submitted with only spaces in required fields → must count as empty and show errors, not succeed.
2. 360px width: long words in headings and the comparison table must not create horizontal scroll.
3. Built links: every nav/footer href must be `/about/`-style (trailing slash) so they work from `dist/` on a static host.
4. Keyboard-only use: skip link first, visible focus on both paper and dark-green backgrounds, FAQ toggles with Enter/Space.
5. JS disabled: nav, content and FAQ still visible; only the form submit falls back to native validation.
6. Google Fonts offline: fallback fonts keep the layout readable.

---

### Task 1: Scaffold the Astro project

**Files:**
- Create: `website/package.json`, `website/astro.config.mjs`, `website/tsconfig.json`, `website/.gitignore`, `website/public/robots.txt`, `website/public/favicon.svg`, `website/src/pages/index.astro` (stub)

- [ ] **Step 1: confirm you are in the repo**

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:
`git branch --show-current`
Expected: `three-page-website` (never commit on `master`/`main`).

- [ ] **Step 2: write `package.json`**

```json
{
  "name": "recruitment-staffing-website",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^7.5.3"
  }
}
```

- [ ] **Step 3: write `astro.config.mjs`**

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.com', // placeholder: replace with the real domain
  output: 'static',
  build: { format: 'directory' },
});
```

- [ ] **Step 4: write `tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 5: write `.gitignore`, `public/robots.txt`, `public/favicon.svg`**

`.gitignore`:
```
node_modules/
dist/
.astro/
```

`public/robots.txt`:
```
User-agent: *
Allow: /
```

`public/favicon.svg`: a small abstract SVG mark — a deep-green (`#103B32`) rounded square with a continuous thread loop in `#F7F4EC` and a marigold (`#E39A1C`) dot. No letters or text.

- [ ] **Step 6: write the stub `src/pages/index.astro`**

```astro
---
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Recruitment & Staffing Platform</title>
  </head>
  <body>
    <h1>Recruitment & Staffing Platform</h1>
  </body>
</html>
```

- [ ] **Step 7: install and build**

Run: `npm install && npm run build`
Expected: install adds `astro`; build prints `Complete!`; `test -f dist/index.html && echo OK` prints `OK`.

- [ ] **Step 8: commit**

```bash
git add -A && git commit -m "scaffold Astro website project"
```

---

### Task 2: Design tokens, layout, header and footer

**Files:**
- Create: `website/src/styles/global.css`
- Create: `website/src/data/site.ts`
- Create: `website/src/components/LogoMark.astro`, `website/src/components/Header.astro`, `website/src/components/Footer.astro`
- Create: `website/src/layouts/BaseLayout.astro`
- Create: `website/src/pages/about.astro`, `website/src/pages/contact.astro` (stubs using BaseLayout)

**Interfaces:**
- `site` (from `src/data/site.ts`): `{ brandName: string; productName: string; description: string; nav: {label: string; href: string}[]; contact: {email: string; phone: string; location: string} }`
- `BaseLayout.astro` props: `title: string; description: string` — renders `<title>` = `title === site.productName ? title : `${title} — ${site.productName}``, meta description, canonical from `Astro.site`, fonts, skip link, `<Header />`, `<main id="main"><slot /></main>`, `<Footer />`.

- [ ] **Step 1: `src/data/site.ts`**

```ts
export const site = {
  brandName: '', // intentionally blank for now
  productName: 'Recruitment & Staffing Platform',
  description:
    'One platform for recruitment, deployment, attendance, payroll, compliance and billing — built for Indian staffing agencies.',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  contact: {
    email: 'hello@example.com', // placeholder
    phone: '+91 00000 00000', // placeholder
    location: 'India',
  },
};
```

- [ ] **Step 2: `src/styles/global.css`**

Define all tokens in `:root`:
- Colours: `--ink: #103B32; --ink-deep: #0C2620; --paper: #F7F4EC; --surface: #FFFFFF; --accent: #E39A1C; --accent-strong: #C7830E; --teal: #1B6B58; --text: #1F2421; --muted: #6B6F66; --border: #DDD8C8; --success: #2F7D4F; --warning: #B7791F; --danger: #B3261E;`
- Type: `--font-display: 'Fraunces', Georgia, 'Times New Roman', serif; --font-body: 'Public Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;` and a scale from `--text-xs: 0.8125rem` through `--text-sm: 0.9375rem; --text-base: 1.0625rem; --text-lg: 1.25rem; --text-xl: 1.5rem; --text-2xl: clamp(1.75rem, 3vw, 2.25rem); --text-3xl: clamp(2.25rem, 4.5vw, 3.25rem); --text-hero: clamp(2.6rem, 6vw, 4.5rem);`
- Layout: `--container: 1200px; --gutter: clamp(20px, 5vw, 48px); --section-pad: clamp(64px, 9vw, 112px); --radius-sm: 8px; --radius-md: 16px; --radius-pill: 999px;`
- Motion: `--ease: cubic-bezier(0.2, 0.7, 0.2, 1); --dur: 0.5s;`

Base rules: box-sizing reset; `html { scroll-behavior: smooth; }`; `html, body { overflow-x: clip; }`; `body { font-family: var(--font-body); color: var(--text); background: var(--paper); font-size: var(--text-base); line-height: 1.65; margin: 0; }`; `h1, h2, h3 { font-family: var(--font-display); line-height: 1.1; text-wrap: balance; }`; `:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }` and `outline-color: var(--accent)` on dark surfaces (`.site-footer :focus-visible`, and `.cta-band :focus-visible` when Task 3 adds it); `.skip-link` visually hidden until focused; `.container { width: min(100% - 2 * var(--gutter), var(--container)); margin-inline: auto; }`; `.section { padding-block: var(--section-pad); }`; `.btn`, `.btn-primary` (accent background, `--ink-deep` text), `.btn-secondary` (transparent, 2px border `--ink`); `.visually-hidden`; `@media (prefers-reduced-motion: reduce)` block that reduces animation and transition durations to `0.01ms` and sets `scroll-behavior: auto`.

- [ ] **Step 3: `src/components/LogoMark.astro`** — inline `<svg>` about 32×32 of an abstract continuous thread loop in `--ink` with a small `--accent` dot; no letters, no text; `aria-hidden="true"` (the link around it carries `aria-label="Home"`).

- [ ] **Step 4: `src/components/Header.astro`** — `<header class="site-header">` → `.container.header-inner`: logo link to `/` (`aria-label="Home"`) with `LogoMark`; `<nav aria-label="Main">` with the 3 nav links; `aria-current="page"` on the link whose `href` matches `Astro.url.pathname` (normalise trailing slash); `<a class="btn btn-primary" href="/contact/">Contact us</a>`. At < 640px the 3 short links stay visible and the CTA is hidden (no hamburger, no JS).

- [ ] **Step 5: `src/components/Footer.astro`** — dark `--ink-deep` band: `LogoMark`, the 3 page links, the line "Recruitment & Staffing Platform", contact details from `site.contact` (email, phone, location), `© {new Date().getFullYear()}`.

- [ ] **Step 6: `src/layouts/BaseLayout.astro`** as per the Interfaces block; head includes charset, viewport, title, description, canonical, favicon `/favicon.svg`, Google Fonts preconnect + stylesheet `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Public+Sans:wght@400;500;600;700&display=swap`.

- [ ] **Step 7: stub `about.astro` and `contact.astro`** using `BaseLayout` with `title="About Us"` / `title="Contact"`, a matching description, and an `<h1>`.

- [ ] **Step 8: build and verify**

Run: `npm run build && grep -q "About Us" dist/about/index.html && grep -q "Contact" dist/contact/index.html && echo OK`
Expected: `Complete!` then `OK`.

- [ ] **Step 9: commit**

```bash
git add -A && git commit -m "add design tokens, base layout, header and footer"
```

---

### Task 3: Home page

**Files:**
- Create: `website/src/data/home.ts`
- Create: `website/src/components/SectionHeader.astro`, `ThreadStrip.astro`, `ModuleGrid.astro`, `ComparisonTable.astro`, `WhatsNewList.astro`, `RoleList.astro`, `GatesList.astro`, `JourneyStrip.astro`, `CtaBand.astro`
- Modify: `website/src/pages/index.astro`

**Interfaces:**
- `home.ts` exports the arrays below verbatim.
- `SectionHeader.astro` props: `heading: string; lede?: string`
- `ComparisonTable.astro` props: none (imports `comparisonRows` from `../data/home`)
- `CtaBand.astro` props: `heading?: string; actionLabel?: string; href?: string` (defaults: `"See what it would do for your agency."`, `"Get in touch"`, `"/contact/"`)

- [ ] **Step 1: `src/data/home.ts`** with exactly this content:

```ts
export const threadStages = [
  'Requirement',
  'Candidate',
  'Employee',
  'Deployed',
  'Attendance',
  'Payslip',
  'Invoice',
  'Margin',
];

export const threadFacts = [
  'Attendance cycle 22 → 21',
  'HQ approval before payroll',
  'Client pays, then salary is released',
  'F&F within 2 days of last working day',
];

export const rootCauses = [
  {
    title: 'No single system of record',
    text: 'Candidate, client, job and placement details are spread across spreadsheets, chats and laptops.',
  },
  {
    title: 'Communication is not connected to records',
    text: 'The work happens in WhatsApp and email, but nothing there is tied to a candidate or a client.',
  },
  {
    title: 'The fee agreed is not the fee invoiced',
    text: 'The rate agreed at requirement time lives somewhere else from the placement and the invoice.',
  },
  {
    title: 'Everyone means something different',
    text: '“Submitted”, “shortlisted” and “interviewed” mean different things to different recruiters.',
  },
];

export const modules = [
  {
    name: 'Client & requirements',
    text: 'Clients, sites and versioned agreements. The fee, payment terms and guarantee agreed at requirement time are frozen onto the placement.',
  },
  {
    name: 'Recruitment (ATS)',
    text: 'Vacancy approval, one candidate database, duplicate protection, an 11-stage pipeline, interview scheduling and the standard feedback form.',
  },
  {
    name: 'Placements & fees',
    text: 'Offer letters, placement records, the fee from the frozen agreement, and guarantee-period tracking.',
  },
  {
    name: 'Contract staffing',
    text: 'Deployment to a client site, salary negotiation → Head approval → offer, HRMS ID on onboarding, and true margin after statutory costs.',
  },
  {
    name: 'Workforce HRMS',
    text: 'Onboarding checklist, document vault, KYC / BGV / police verification, employee master, attendance, leave, shifts and rosters.',
  },
  {
    name: 'Payroll & compliance',
    text: 'Payroll from HQ-approved attendance, paysheets and payslips, PF, ESIC, professional tax, TDS, gratuity, insurance, compliance calendar and minimum wages.',
  },
  {
    name: 'Billing & receivables',
    text: 'GST invoices from finalised attendance and placement terms, payment tracking, TDS, receivable ageing and margin.',
  },
  {
    name: 'Portals',
    text: 'Mobile-first self-service for deployed employees, plus candidate, client and agency portals.',
  },
  {
    name: 'Analytics & MIS',
    text: 'Daily MIS, the month-end MIS pack, the CHRO dashboard and scheduled email reports.',
  },
  {
    name: 'White-label & admin',
    text: 'Your own logo, colours and domain; users and roles; masters; audit log; import and export.',
  },
];

export const comparisonRows = [
  {
    tool: 'ATS-only tools (e.g. Zoho Recruit, Recruiterflow, Manatal)',
    does: 'Tracks candidates and the hiring pipeline.',
    misses: 'Agency economics — it cannot price a contract or bill a timesheet.',
    ours: 'Carries the candidate through to payroll, invoice and margin.',
  },
  {
    tool: 'HRMS tools (e.g. Zoho People, Keka, greytHR)',
    does: 'Manages employees, leave and payroll for a company’s own staff.',
    misses: 'Candidates, clients and requirements.',
    ours: 'Starts at the requirement and turns the candidate into the employee — no re-entry.',
  },
  {
    tool: 'Enterprise staffing platforms (e.g. Bullhorn, JobDiva)',
    does: 'Deep staffing features for very large firms.',
    misses: 'Built and priced for 100+ recruiter firms, with implementation cycles measured in months.',
    ours: 'Built for the 5–50 recruiter Indian staffing agency.',
  },
  {
    tool: 'Accounting tools (e.g. Tally, Zoho Books)',
    does: 'Invoices, ledgers and tax filing.',
    misses: 'Candidates, jobs, attendance and the pipeline.',
    ours: 'Invoices come straight from finalised attendance and frozen placement terms.',
  },
  {
    tool: 'Spreadsheets, WhatsApp and email',
    does: 'Flexible and familiar.',
    misses: 'Nothing is enforced, and when a recruiter leaves, the pipeline leaves with them.',
    ours: 'One record per person, every gate enforced and every change logged.',
  },
];

export const differentiators = [
  'One thread, no re-entry',
  'White-label under your own brand',
  'India-first: GST, PF, ESIC, professional tax, TDS, gratuity, insurance, minimum wages',
  'Gates, not warnings',
  'True margin after statutory costs',
  'Mobile-first for deployed workers',
  'Every change audit-logged',
];

export const whatsNew = [
  {
    area: 'Attendance',
    title: 'Attendance and leave, consolidated properly',
    text: 'Daily check-ins and approved leave land in one monthly attendance sheet, and leave always reflects as leave, not absence.',
  },
  {
    area: 'Compliance',
    title: 'Gazette updates on the portal',
    text: 'When a government Gazette notification changes a statutory value such as minimum wages or the ESIC ceiling, the portal values are updated and a notification says what changed.',
  },
  {
    area: 'Shifts',
    title: 'Shift roster on manager approval',
    text: 'The shift roster is set automatically as soon as the reporting manager approves it.',
  },
  {
    area: 'Notifications',
    title: 'Email warnings and reminders',
    text: 'Automatic emails for probation, contract, joining date intimation, attendance and absenteeism.',
  },
  {
    area: 'Positions',
    title: 'The 7-day rule',
    text: 'If a candidate does not join within 7 days, or absconds, the position goes back to open.',
  },
  {
    area: 'Exit',
    title: 'Exit intimation',
    text: 'An exit raises its intimation automatically.',
  },
  {
    area: 'Payroll',
    title: 'Old vs new payslip difference',
    text: 'Compare the old and the new payslip, and highlight what changed — especially when minimum wages are revised.',
  },
  {
    area: 'Joining & F&F',
    title: 'POP reminder and F&F on resignation',
    text: 'A reminder is sent as the joining date approaches (POP confirmation). If an employee resigns, F&F preparation starts automatically — settlement is due within 2 days of the last working day.',
  },
];

export const roles = [
  {
    name: 'HR – Head Office',
    text: 'Approves attendance, payroll MIS, compliance and reporting across all agencies.',
  },
  {
    name: 'Agency HR',
    text: 'Onboarding, documents, attendance submission, leave and payroll coordination for the agency.',
  },
  {
    name: 'Operations Team',
    text: 'Deployment details, attendance, leave and location-wise manpower.',
  },
  {
    name: 'Recruitment Team',
    text: 'Vacancies, CV screening, interview status, selection and joining updates.',
  },
  {
    name: 'Finance Team',
    text: 'Salary sheets, invoices, billing, payment status and F&F settlements.',
  },
  {
    name: 'Management / CHRO',
    text: 'Overall MIS: manpower strength, recruitment status, compliance status and payroll summaries.',
  },
  {
    name: 'Deployed Employee',
    text: 'Phone check-in and check-out, leave application, payslips and attendance history.',
  },
];

export const gates = [
  {
    title: 'No client submission without the checklist',
    text: 'Updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.',
  },
  {
    title: 'No offer without Head approval',
    text: 'On contract deployments the offer is released only after the Head approves the salary and commercial terms.',
  },
  {
    title: 'No payroll without approved attendance',
    text: 'The agency submits; HQ HR verifies and approves; payroll reads only the closed cycle.',
  },
  {
    title: 'No salary before client payment',
    text: 'Salary release is blocked until the client’s payment is received. An exception needs management approval and a reason.',
  },
  {
    title: 'No duplicate records',
    text: 'One person, one record: PAN, Aadhaar, bank account and HRMS ID are checked. Duplicate candidates go to a conflict inbox.',
  },
  {
    title: 'Every change is logged',
    text: 'An immutable audit trail of who changed what, when, and why.',
  },
];

export const promises = [
  'Nothing is submitted to a client without complete checks.',
  'Attendance is closed only after Head Office approves it.',
  'We do not pay workers before the client pays us.',
  'Exit settlement (F&F) is done within 2 days of the last working day.',
  'Every change and approval is recorded.',
];

export const journey = [
  'Recruit',
  'Check',
  'Submit',
  'Interview',
  'Offer',
  'Join',
  'Document',
  'Deploy',
  'Attend',
  'Close attendance',
  'Payroll',
  'Client pays',
  'Pay worker',
  'Exit',
  'Settle in 2 days',
];
```

- [ ] **Step 2: build the components**
  - `SectionHeader.astro` — `<h2>{heading}</h2>` and optional `<p class="lede">{lede}</p>`; left-aligned, no eyebrow labels.
  - `ThreadStrip.astro` — signature element: the 8 `threadStages` connected by a line (dots + labels; ordered list), plus the 4 `threadFacts` as small facts. Dark `--ink` panel with paper text, marigold dots. Its layout must stay readable at 360px.
  - `ModuleGrid.astro` — grid of the 10 modules (name + text), cards with hairline border and `--surface` background.
  - `ComparisonTable.astro` — real `<table>` with 4 columns: "What agencies use today", "What it does well", "What it misses", "What this platform does"; the 5 `comparisonRows`. Give each `<td>` a `data-label` matching its column header; below 720px hide `<thead>`, stack each row as a block and show the label with `td::before { content: attr(data-label); }` so there is no horizontal scroll.
  - `WhatsNewList.astro` — the 8 `whatsNew` items: small area label (body font, sentence case, not uppercase), title, text.
  - `RoleList.astro` — the 7 roles (name + text).
  - `GatesList.astro` — the 6 gates (title + text), then a sub-heading "Five promises" and an `<ol>` of the 5 `promises`.
  - `JourneyStrip.astro` — the 15 `journey` steps as an ordered list with arrow separators (`→` via CSS `::after`), wrapping cleanly on mobile.
  - `CtaBand.astro` — full-width dark `--ink` band with `<h2>{heading}</h2>` and an accent link/button `{actionLabel}` → `{href}`.

- [ ] **Step 3: `src/pages/index.astro`** — `BaseLayout` with `title="Recruitment & Staffing Platform"` and description from `site.description`, sections in this order:
  1. Hero: `<h1>Run your whole staffing business from one login.</h1>`; `<p>Hiring, deployment, attendance, payroll, compliance and billing in one place, under your own brand.</p>`; primary link "Get in touch" → `/contact/`; secondary link "See what's inside" → `#whats-inside`; `<ThreadStrip />`
  2. `#problem` — `SectionHeader` heading "Today the business lives in five places at once." with lede "Excel files, WhatsApp, email, Tally and recruiter memory — no single home, no shared definitions."; the 4 `rootCauses`; closing line: "The answer is one continuous record: Candidate → Employee → Deployed → Attendance → Payslip → Invoice → Margin. Nothing is re-typed."
  3. `#whats-inside` — `SectionHeader` heading "One platform for the whole business."; `<ModuleGrid />`
  4. `#different` — `SectionHeader` heading "How it is different from others."; `<ComparisonTable />`; the 7 `differentiators` as a list
  5. `#whats-new` — `SectionHeader` heading "What's new in this version." with lede "New rules and automations in the next version of the platform."; `<WhatsNewList />`
  6. `#roles` — `SectionHeader` heading "Built for every role."; `<RoleList />`
  7. `#rules` — `SectionHeader` heading "The rules the system never breaks."; `<GatesList />`
  8. `#thread` — `SectionHeader` heading "How the thread runs."; `<JourneyStrip />`
  9. `<CtaBand />`

  Give each section the `.section` class and use the `.container` wrapper. The hero is the first screen: headline, sentence and actions must be visible at 1280 × 800 without scrolling.

- [ ] **Step 4: build and verify**

Run:
```bash
npm run build
for s in "Run your whole staffing business from one login." "What's new in this version" "How it is different from others" "The rules the system never breaks"; do grep -q "$s" dist/index.html && echo "OK: $s" || echo "MISSING: $s"; done
```
Expected: `Complete!` followed by four `OK:` lines.

- [ ] **Step 5: commit**

```bash
git add -A && git commit -m "build home page"
```

---

### Task 4: About Us page

**Files:**
- Create: `website/src/data/about.ts`
- Modify: `website/src/pages/about.astro`
- Reuse: `SectionHeader.astro`, `ComparisonTable.astro`, `CtaBand.astro`

- [ ] **Step 1: `src/data/about.ts`** with exactly this content:

```ts
export const pillars = [
  {
    title: 'One thread, no re-entry',
    text: 'A candidate becomes an employee, gets deployed, marks attendance, gets a payslip, appears on an invoice and in the margin report — without anyone re-typing anything.',
  },
  {
    title: 'All in one',
    text: 'ATS, client and revenue CRM, contract staffing, workforce HRMS, payroll and compliance, billing and analytics — in one login and one database.',
  },
  {
    title: 'White-label',
    text: 'Your logo, your colours, your domain. Clients and candidates see your brand, not ours.',
  },
  {
    title: 'India-first',
    text: 'GST, PF via EPFO, ESIC, professional tax, TDS, gratuity, GPA / GMC / WC insurance, state-wise minimum wages and the DPDP Act 2023.',
  },
];

export const principles = [
  {
    title: 'One thread, no re-entry',
    text: 'The placement creates the employee; the deployment creates the attendance scope; the closed attendance creates the paysheet.',
  },
  {
    title: 'Gates, not warnings',
    text: 'Submission, offer release, onboarding, payroll and disbursement are blocked until their preconditions pass.',
  },
  {
    title: 'Head Office approval inside agency workflows',
    text: 'The agency submits; HQ verifies and approves. It is a state in the system, not a comment field.',
  },
  {
    title: 'Duplicate-proof by design',
    text: 'A central candidate database with ownership, and unique-identifier checks for every employee.',
  },
  {
    title: 'Mobile-first for the deployed employee',
    text: 'Attendance, leave and payslips work on a basic smartphone over mobile data.',
  },
  {
    title: 'Audit everything that moves money or attendance',
    text: 'Every change is immutable and attributable.',
  },
  {
    title: 'Automate the monthly attendance closure',
    text: 'Daily punches rolled into one monthly sheet, exceptions surfaced, the cycle closed for payroll.',
  },
  {
    title: 'Multi-agency by default',
    text: 'An agency master, agency-scoped users and HQ-wide views inside one tenant.',
  },
];

export const roadmap = [
  {
    phase: 'Phase 0',
    title: 'Prototype',
    text: 'About 4–6 weeks. The whole flow on screen with dummy data, to confirm it matches how your agency actually works.',
  },
  {
    phase: 'Phase 1',
    title: 'Core recruitment',
    text: 'About 3–4 months. Clients, requirements, candidates, interviews, offers, placements, dashboards and reports.',
  },
  {
    phase: 'Phase 2',
    title: 'Clients and money',
    text: 'About 2–3 months. Client and candidate portals, e-sign, invoices and payment tracking, white-label domain.',
  },
  {
    phase: 'Phase 3',
    title: 'Contract staffing and payroll',
    text: 'About 3–4 months. Deployments, rate cards, timesheets, true margin, payroll with PF, ESIC, professional tax, TDS, gratuity, insurance and challans.',
  },
  {
    phase: 'Phase 4',
    title: 'Workforce HRMS',
    text: 'About 2–3 months. Employee records, onboarding documents, attendance, shifts, leave, self-service, exit and F&F.',
  },
  {
    phase: 'Phase 5',
    title: 'Performance and engagement',
    text: 'About 2–3 months. Goals and appraisals, training, announcements, surveys, HR helpdesk and expense claims.',
  },
  {
    phase: 'Phase 6',
    title: 'Scale',
    text: 'Ongoing. Smart candidate matching, job-board links, WhatsApp, mobile app and vendor portal.',
  },
];

export const neverList = [
  {
    title: 'Not a job board',
    text: 'Naukri, LinkedIn and Indeed stay where candidates are found; the platform keeps the record.',
  },
  {
    title: 'Not your accountant',
    text: 'It produces invoices and payroll data and tracks challans and deadlines; Tally or Zoho Books files the returns.',
  },
  {
    title: 'Not a background-verification or skill-testing vendor',
    text: 'Those stay with specialist vendors; the platform links to them.',
  },
  {
    title: 'Not a video-calling platform',
    text: 'Meet, Zoom and Teams do that; the platform can create the link.',
  },
  {
    title: 'Not a payment processor or lender',
    text: 'Payment gateway links, yes; lending, no.',
  },
  {
    title: 'Not biometric hardware',
    text: 'It reads from the devices you already have.',
  },
];
```

- [ ] **Step 2: `src/pages/about.astro`** — `BaseLayout` (`title="About Us"`, description "Why we're building the operating system for recruitment and staffing agencies."), sections in order:
  1. Hero: `<h1>We're building the operating system for recruitment & staffing agencies.</h1>`; lede: `One login, one database, one bill — for the whole operating life of a staffing business.`
  2. "The problem we saw" — line: "Excel files, WhatsApp messages, email, saved searches on job portals, the accountant's Tally and the phone." then the 4 root causes (import `rootCauses` from `../data/home` — do not duplicate the array).
  3. "The idea" — blockquote: "A recruitment agency should be able to run its entire business — sourcing, clients, pipeline, interviews, offers, placements, timesheets, invoices and margin — from one login, under its own brand, without a spreadsheet in sight."
  4. "What the platform is" — the 4 `pillars`
  5. "The principles we build by" — the 8 `principles` as an ordered list
  6. "How it is different" — `<ComparisonTable />`
  7. "The roadmap" — the 7 `roadmap` items (phase label, title, text)
  8. "What it will never be" — the 6 `neverList` items
  9. `<CtaBand />`

- [ ] **Step 3: build and verify**

Run: `npm run build && grep -q "The principles we build by" dist/about/index.html && grep -q "The roadmap" dist/about/index.html && echo OK`
Expected: `Complete!` then `OK`.

- [ ] **Step 4: commit** — `git add -A && git commit -m "build about page"`

---

### Task 5: Contact page, form behaviour and FAQ

**Files:**
- Create: `website/src/data/contact.ts`, `website/src/components/ContactForm.astro`, `website/src/components/FaqList.astro`
- Modify: `website/src/pages/contact.astro`

- [ ] **Step 1: `src/data/contact.ts`** with exactly this content:

```ts
export const topics = ['Book a demo', 'Product question', 'Partnership', 'Support'];

export const faqs = [
  {
    q: 'What is this platform?',
    a: 'One place to run a recruitment and staffing business: clients and requirements, candidates, interviews, offers, placements, deployments, attendance, payroll, compliance, billing and reporting.',
  },
  {
    q: 'Can we use our own brand?',
    a: 'Yes. The platform is white-label: your logo, your colours and your domain. Clients and candidates see your brand, not ours.',
  },
  {
    q: 'Is our data separate from other agencies?',
    a: 'Yes. Every record is scoped to your agency, with role-based access and an immutable audit log of every change.',
  },
  {
    q: 'Does it handle PF, ESIC, professional tax, TDS and GST?',
    a: 'Yes. PF via EPFO, ESIC within the wage ceiling (₹21,000 a month; ₹25,000 for persons with disabilities), professional tax, TDS on receipts and 18% GST on invoices. Insurance (GPA, GMC, WC) and state-wise minimum wages are tracked too.',
  },
  {
    q: 'How does attendance work?',
    a: 'Employees check in and out from their phone. The attendance cycle runs from the 22nd to the 21st. The agency submits, HQ HR verifies and approves, and only the closed cycle goes to payroll.',
  },
  {
    q: 'Do deployed workers need to download an app?',
    a: 'No. The employee experience is a mobile-first web app that works on a basic smartphone over mobile data.',
  },
];
```

- [ ] **Step 2: `src/components/ContactForm.astro`** — markup and exact behaviour
  - `<form id="contact-form" novalidate>` with fields: `name` (text, `required`, label "Your name"), `email` (email, `required`, label "Work email"), `company` (text, label "Company"), `phone` (tel, label "Phone"), `topic` (select with the 4 `topics`, default "Book a demo"), `message` (textarea, `required`, label "Message"); button text **"Send message"**.
  - Error paragraphs: `#name-error`, `#email-error`, `#message-error`, each linked to its input via `aria-describedby`.
  - Client script (`<script>` in the component) on submit:
    - `e.preventDefault()`.
    - name trimmed empty → message "Please tell us your name."
    - email trimmed empty → "Please enter your email address."; else if it fails `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` → "Please enter a valid email address."
    - message trimmed empty → "Please write a short message."
    - On errors: set `aria-invalid="true"` on each invalid field, show the message text, focus the first invalid field, hide the success panel.
    - On success: show `#form-success` (`role="status"`) with: `Thanks, ${name}. This is a demo website, so your message was not sent. You can reach us at hello@example.com.`, reset the form, clear errors.
    - No network request of any kind (no `fetch`, no form action).
  - Without JS: the `required` attributes let the browser's own validation run.
  - Side column: contact details from `site.contact` — Email, Phone, Location.

- [ ] **Step 3: `src/components/FaqList.astro`** — native `<details><summary>` for each of the 6 `faqs`.

- [ ] **Step 4: `src/pages/contact.astro`** — `BaseLayout` (`title="Contact"`, description "Get in touch about a demo, a product question or a partnership."), with:
  1. Hero: `<h1>Let's talk.</h1>`; lede: "Questions about the platform, a demo, or a partnership? Send us a message and we'll get back to you."
  2. Two-column grid (`ContactForm` + contact details) on desktop, stacked on mobile.
  3. "Questions we hear often" — `<FaqList />`.

- [ ] **Step 5: build and verify**

Run: `npm run build && grep -q 'id="contact-form"' dist/contact/index.html && grep -q "Do deployed workers need to download an app?" dist/contact/index.html && echo OK`
Expected: `Complete!` then `OK`.

- [ ] **Step 6: commit** — `git add -A && git commit -m "build contact page with demo form and FAQ"`

---

### Task 6: README and quality sweep

**Files:**
- Create: `website/README.md`

- [ ] **Step 1: write `README.md`** — how to run (`npm install`, `npm run dev`, `http://localhost:4321/`), how to build (`npm run build`, output in `dist/`), where the brand name goes later (`src/data/site.ts` → `brandName`), where the contact placeholders are (`site.contact`), where content lives (`src/data/*.ts`), where design tokens live (`src/styles/global.css`), and how to deploy `dist/` to any static host (Vercel / Netlify / Cloudflare Pages).

- [ ] **Step 2: automated checks**

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:
```bash
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
```
Expected: `3 pages OK`, `no transition: all`, `no literal colours outside global.css`.

- [ ] **Step 3: preview and click through** — `npm run preview`, open `http://localhost:4321/`: Home → About Us → Contact via header nav and footer links; active nav link is highlighted; 3 pages return 200 (`curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4321/about/` → `200`).

- [ ] **Step 4: manual checks**
  - Widths 360, 768, 1280, 1920: no horizontal scroll; hero headline + sentence + actions visible at 1280 × 800.
  - Keyboard: Tab starts at skip link; focus ring visible on paper and dark-green; FAQ opens with Enter/Space.
  - Contact form: empty submit → 3 errors and focus on name; `abc` email → email error; spaces only → errors; valid submit → success message, form reset, no network request in DevTools.
  - JS disabled (DevTools): all content and FAQ still visible.
  - Contrast: body text ≥ 4.5:1 on its background.

- [ ] **Step 5: commit** — `git add -A && git commit -m "add README and finalise website"`

---

## Final verification (after all tasks)

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:

```bash
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
grep -q "Run your whole staffing business from one login." dist/index.html && echo "hero OK"
grep -q "How it is different from others" dist/index.html && echo "comparison OK"
grep -q "What's new in this version" dist/index.html && echo "whats-new OK"
grep -q "The principles we build by" dist/about/index.html && echo "about OK"
grep -q 'id="contact-form"' dist/contact/index.html && echo "form OK"
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
git log --oneline
```

Expected: `3 pages OK`, `hero OK`, `comparison OK`, `whats-new OK`, `about OK`, `form OK`, `no transition: all`, `no literal colours outside global.css`, and one commit per task on the `three-page-website` branch.
