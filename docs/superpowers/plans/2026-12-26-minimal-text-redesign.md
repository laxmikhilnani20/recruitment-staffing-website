# Minimal-text redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the 3-page website from text-heavy (Home 1,142 words, About Us 880, Contact 276) into a minimal-text site (Home ≤ 250 words, About Us ≤ 200, Contact ≤ 150 visible) that still explains what the app is, how it is different from others, and the 8 "new version" notes from the handwritten page.

**Architecture:** Same Astro 7 static site at `/Users/laxmikhilnani/Documents/Nikita/website`. Rewrite `src/data/home.ts` and `src/data/about.ts`, shorten the FAQ answers in `src/data/contact.ts`, rewrite `src/pages/index.astro` and `src/pages/about.astro` as short sections, simplify `ModuleGrid.astro` and `WhatsNewList.astro` into compact lists, add `RulesList.astro`, then delete the text-heavy components that are no longer used. Layout, header, footer, design tokens, contact form logic and the FAQ accordion stay unchanged.

**Tech Stack:** Astro `^7.5.3` (static output), plain CSS with `:root` tokens, vanilla JS for the contact form.

**Spec:** Option B ("Editorial minimal") approved by the user in conversation on 2026-12-26.

## Global Constraints

- Brand name stays blank: `src/data/site.ts` has `brandName: ''`; no wordmark text anywhere (header shows only `LogoMark`). Page titles use "Recruitment & Staffing Platform".
- Exactly 3 pages: `/`, `/about/`, `/contact/` (`build.format: 'directory'`).
- No invented metrics, testimonials, client logos or case studies — only product facts from the documents in `/Users/laxmikhilnani/Documents/Nikita/`.
- Every colour and font comes from CSS custom properties in `:root` at the top of `src/styles/global.css`; no literal colours/font families elsewhere (use `var(--…)`).
- `overflow-x: clip` on `html` and `body`; no `transition: all`; never animate `width`, `height`, `top`, `left`; `prefers-reduced-motion: reduce` fallback; visible `:focus-visible` (`var(--ink)` outline on light surfaces, `var(--accent)` on dark surfaces such as `.site-footer` and `.cta-band`); skip link; labels on every input.
- Content must render with JS disabled; the FAQ stays native `<details>/<summary>`.
- Responsive 360px → 1920px; container max 1200px; English only; `₹` for amounts.
- **Copy budgets (visible words: built HTML with `<script>`, `<style>`, `<details>` content, `<title>` and the offscreen `.skip-link` stripped): Home ≤ 250 · About Us ≤ 200 · Contact ≤ 150.**
- Contact form behaviour stays exactly as built: ids `contact-form`, `name`, `email`, `company`, `phone`, `topic`, `message`, `name-error`, `email-error`, `message-error`, `form-success`; error strings "Please tell us your name.", "Please enter your email address.", "Please enter a valid email address.", "Please write a short message."; success string `Thanks, ${name}. This is a demo website, so your message was not sent. You can reach us at hello@example.com.`; no network request.
- No new dependencies or integrations. `npm run build` prints `Complete!`.

## Review Focus

1. Word budgets: Home ≤ 250, About Us ≤ 200, Contact ≤ 150 visible words.
2. No dead imports or unused old components left at the end (build passes after every task; components are deleted only when nothing imports them).
3. The hero "See what's inside" link still lands on an existing `#whats-inside` section.
4. 360px width: no horizontal scroll with the compact lists; hero headline, sentence and actions visible at 1280 × 800.
5. Contact form still validates with the exact messages and success text; FAQ still works with JS disabled.
6. All dark surfaces (`.site-footer`, `.cta-band`, the About quote band) use the `var(--accent)` focus outline; light surfaces use `var(--ink)`.

---

### Task 1: Minimal Home page

**Files:**
- Modify: `website/src/data/home.ts`
- Modify: `website/src/components/ModuleGrid.astro`
- Modify: `website/src/components/WhatsNewList.astro`
- Create: `website/src/components/RulesList.astro`
- Modify: `website/src/pages/index.astro`

**Interfaces:**
- `src/data/home.ts` exports exactly: `threadStages: string[]`, `threadFacts: string[]`, `modules: string[]`, `differentiators: string[]`, `whatsNew: string[]`, `rules: { figure: string; label: string }[]`.
- `ModuleGrid.astro`, `WhatsNewList.astro`, `RulesList.astro` take no props and import their arrays from `../data/home`.
- Do **not** delete any old component file in this task (About still imports `ComparisonTable` until Task 2; Task 3 deletes unused files).

- [ ] **Step 1: rewrite `src/data/home.ts`** with exactly this content:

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
  'Attendance 22 → 21',
  'HQ approval before payroll',
  'Client pays first',
  'F&F in 2 days',
];

export const modules = [
  'Clients & requirements',
  'Recruitment (ATS)',
  'Placements & fees',
  'Contract staffing',
  'Workforce HRMS',
  'Payroll & compliance',
  'Billing & receivables',
  'Portals',
  'Analytics & MIS',
  'White-label & admin',
];

export const differentiators = [
  'One database, not five tools.',
  'Gates, not warnings.',
  'True margin, not pay-rate margin.',
  'Your brand, not ours.',
  'India-first: GST, PF, ESIC, TDS, minimum wages.',
];

export const whatsNew = [
  'Attendance & leave, consolidated',
  'Gazette updates on the portal',
  'Shift roster on manager approval',
  'Email alerts: probation, contract, joining, absenteeism',
  '7-day no-show → the position reopens',
  'Exit intimation',
  'Old vs new payslip difference',
  'POP reminder → F&F on resignation',
];

export const rules = [
  { figure: '22 → 21', label: 'the attendance cycle' },
  { figure: '2 days', label: 'F&F after the last working day' },
  { figure: '7 days', label: 'no show or abscond → the position reopens' },
  { figure: 'No payroll', label: 'without HQ-approved attendance' },
  { figure: 'No salary', label: 'before the client pays' },
];
```

- [ ] **Step 2: `src/components/ModuleGrid.astro`** — compact typographic list of the 10 module names, no descriptions and no card boxes:
  - `<ul class="module-list" role="list">` with `<li>{name}</li>` for each item of `modules`.
  - `.module-list`: `display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 0; padding: 0; list-style: none;`
  - Each `li`: `font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 600; line-height: 1.15; color: var(--ink); overflow-wrap: break-word;`
  - Must not overflow at 360px.

- [ ] **Step 3: `src/components/WhatsNewList.astro`** — compact list of the 8 short items, no area labels and no paragraphs:
  - `<ul class="whats-new-list" role="list">` with `<li>{item}</li>`.
  - `.whats-new-list`: `display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px 40px; margin: 0; padding: 0; list-style: none;` and 2 columns at `min-width: 720px` (`repeat(2, minmax(0, 1fr))`).
  - Each `li`: `padding-top: 14px; border-top: 1px solid var(--border); font-size: var(--text-lg); font-weight: 500; line-height: 1.35; color: var(--ink);` with a small marigold dot before the text (`::before` circle 8px, `background: var(--accent)`).

- [ ] **Step 4: create `src/components/RulesList.astro`** — the 5 hard rules:
  - `<ul class="rules-list" role="list">`; each `<li class="rule"><span class="rule-figure">{item.figure}</span><span class="rule-label">{item.label}</span></li>`.
  - `.rules-list`: grid, 1 column, 2 columns at `min-width: 720px`, `gap: 24px 48px; margin: 0; padding: 0; list-style: none;`.
  - `.rule`: `padding-top: 18px; border-top: 1px solid var(--border);`
  - `.rule-figure`: `display: block; font-family: var(--font-display); font-size: var(--text-3xl); font-weight: 600; line-height: 1.05; color: var(--ink);`
  - `.rule-label`: `display: block; margin-top: 6px; font-size: var(--text-base); color: var(--text);`

- [ ] **Step 5: rewrite `src/pages/index.astro`**:
  - Frontmatter imports only: `BaseLayout`, `SectionHeader`, `ThreadStrip`, `ModuleGrid`, `WhatsNewList`, `RulesList`, `CtaBand`, `{ differentiators }` from `../data/home`, `{ site }` from `../data/site`.
  - `<BaseLayout title={site.productName} description={site.description}>`
  - Sections in this exact order:
    1. Hero section (`.section.hero`): unchanged markup — `<h1>Run your whole staffing business from one login.</h1>`, `<p class="hero-lede">Hiring, deployment, attendance, payroll, compliance and billing in one place, under your own brand.</p>`, actions "Get in touch" (`/contact/`) and "See what's inside" (`#whats-inside`), `<ThreadStrip />`.
    2. `#whats-inside`: `<SectionHeader heading="One platform." />` + `<ModuleGrid />`
    3. `#different`: `<SectionHeader heading="Why it's different." />` + `<ul class="differentiators" role="list" aria-label="What sets this platform apart">` rendering the 5 `differentiators` (keep the existing `.differentiators` styles: 1 column, 2 columns at 720px, marigold dot before each item).
    4. `#whats-new`: `<SectionHeader heading="What's new." />` + `<WhatsNewList />`
    5. `#rules`: `<SectionHeader heading="The rules we never break." />` + `<RulesList />`
    6. `<CtaBand />`
  - Remove the old `#problem`, comparison table, roles, gates/promises, journey sections and their now-unused CSS (`.root-causes`, `.problem-closing`); keep the `.section { scroll-margin-top: 88px; }`, `.hero`, `.hero-lede`, `.hero-actions`, `.differentiators` styles.

- [ ] **Step 6: build and verify**

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:
```bash
npm run build
grep -q "One platform." dist/index.html && echo "one-platform OK"
grep -q "Why it's different." dist/index.html && echo "different OK"
grep -q "What's new." dist/index.html && echo "whats-new OK"
grep -q "The rules we never break." dist/index.html && echo "rules OK"
grep -q "How it is different from others" dist/index.html && echo "OLD HEADING STILL PRESENT" || echo "old heading removed OK"
python3 - <<'EOF'
import re, html, pathlib
s = pathlib.Path('dist/index.html').read_text()
s = re.sub(r'<script.*?</script>|<style.*?</style>|<details.*?</details>|<title>.*?</title>', ' ', s, flags=re.S)
s = re.sub(r'<a[^>]*class="skip-link"[^>]*>.*?</a>', ' ', s, flags=re.S)
print('home words:', len(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split()))
EOF
```
Expected: `Complete!`, four `OK` lines, `old heading removed OK`, and `home words:` at most 250.
Also check in a browser (headless Chrome via CDP is fine) at 360, 768 and 1280: no horizontal scroll (`scrollWidth === clientWidth`) and the hero h1, lede and both actions are visible at 1280 × 800.

- [ ] **Step 7: commit** — `git add -A && git commit -m "minimal home page"` on branch `three-page-website`.

---

### Task 2: Minimal About Us page

**Files:**
- Modify: `website/src/data/about.ts`
- Modify: `website/src/pages/about.astro`

**Interfaces:**
- `src/data/about.ts` exports exactly: `pillars: string[]`, `principles: string[]`, `roadmap: string[]`, `neverList: string[]`.
- Reuses `BaseLayout`, `SectionHeader`, `CtaBand`; no longer imports `ComparisonTable` or `rootCauses`.

- [ ] **Step 1: rewrite `src/data/about.ts`** with exactly this content:

```ts
export const pillars = [
  'One thread, no re-entry.',
  'All in one: ATS, CRM, HRMS, payroll, compliance, billing.',
  'White-label: your logo, your colours, your domain.',
  'India-first: GST, PF, ESIC, PT, TDS, gratuity, insurance, minimum wages.',
];

export const principles = [
  'Gates, not warnings.',
  'Duplicate-proof by design.',
  'Mobile-first for the deployed worker.',
  'Audit everything that moves money or attendance.',
];

export const roadmap = [
  'Prototype',
  'Core recruitment',
  'Clients & money',
  'Contract staffing & payroll',
  'Workforce HRMS',
  'Performance & engagement',
  'Scale',
];

export const neverList = [
  'Not a job board.',
  'Not your accountant.',
  'Not a BGV or skill-testing vendor.',
  'Not video calls.',
  'Not a payment processor or lender.',
  'Not biometric hardware.',
];
```

- [ ] **Step 2: rewrite `src/pages/about.astro`**:
  - `<BaseLayout title="About Us" description="Why we're building the operating system for recruitment and staffing agencies.">`
  - Sections, in this exact order:
    1. Hero (`.section.hero`): `<span class="hero-mark" aria-hidden="true"></span>`, `<h1>The operating system for recruitment & staffing agencies.</h1>`, `<p class="hero-lede">One login, one database, one bill.</p>`
    2. Quote band (dark `--ink` background, `.section`): a `<blockquote>` with exactly: `A recruitment agency should be able to run its entire business from one login, under its own brand, without a spreadsheet in sight.` Text in `var(--paper)`, display font (`var(--font-display)`), font-size `var(--text-2xl)`, max-width about 32ch–40ch, no links inside.
    3. `#platform`: `<SectionHeader heading="What it is." lede="A candidate becomes an employee, gets deployed, marks attendance, gets a payslip, appears on an invoice and in the margin report. Nothing is re-typed." />` followed by `<ul class="pillars" role="list">` rendering the 4 `pillars` strings, each as a big one-line item (`font-size: var(--text-xl); font-family: var(--font-display); font-weight: 600; color: var(--ink);` with hairline top border and padding).
    4. `#principles`: `<SectionHeader heading="How we build." />` followed by `<ul class="principles" role="list">` rendering the 4 `principles` strings, each item with a marigold dot before the text, `font-size: var(--text-lg); color: var(--ink); font-weight: 500;`.
    5. `#roadmap`: `<SectionHeader heading="The road." />` followed by `<ol class="roadmap" role="list">` rendering the 7 `roadmap` labels as marigold pills (`background: var(--accent); color: var(--ink-deep); border: 1px solid var(--ink); border-radius: var(--radius-pill); padding: 6px 14px; font-size: var(--text-sm); font-weight: 600;`) in a flex-wrap row with `gap: 10px 12px`.
    6. `#never`: `<SectionHeader heading="What it will never be." />` followed by `<ul class="never-list" role="list">` rendering the 6 `neverList` strings, each with hairline top border, `font-size: var(--text-lg); color: var(--ink); font-weight: 500;`.
    7. `<CtaBand />`
  - Delete all the old About CSS for the removed long sections (root causes, idea quote, old pillars, old principles, old roadmap items, old never list, comparison section). Keep it clean and scoped.
  - Do **not** delete `ComparisonTable.astro` in this task (Task 3 deletes unused files after checking imports).

- [ ] **Step 3: build and verify**

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:
```bash
npm run build
grep -q "What it is." dist/about/index.html && echo "what-is OK"
grep -q "How we build." dist/about/index.html && echo "how-we-build OK"
grep -q "The road." dist/about/index.html && echo "road OK"
grep -q "What it will never be." dist/about/index.html && echo "never OK"
python3 - <<'EOF'
import re, html, pathlib
s = pathlib.Path('dist/about/index.html').read_text()
s = re.sub(r'<script.*?</script>|<style.*?</style>|<details.*?</details>|<title>.*?</title>', ' ', s, flags=re.S)
s = re.sub(r'<a[^>]*class="skip-link"[^>]*>.*?</a>', ' ', s, flags=re.S)
print('about words:', len(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split()))
EOF
```
Expected: `Complete!`, four `OK` lines, `about words:` at most 200.
Also check in a browser at 360, 768 and 1280: no horizontal scroll (`scrollWidth === clientWidth`).

- [ ] **Step 4: commit** — `git add -A && git commit -m "minimal about page"` on branch `three-page-website`.

---

### Task 3: Trim Contact FAQ, remove unused components

**Files:**
- Modify: `website/src/data/contact.ts`
- Modify: `website/src/pages/contact.astro`
- Delete: `website/src/components/ComparisonTable.astro`, `website/src/components/RoleList.astro`, `website/src/components/GatesList.astro`, `website/src/components/JourneyStrip.astro`

- [ ] **Step 1: shorten the FAQ answers in `src/data/contact.ts`** — keep `topics` exactly `['Book a demo', 'Product question', 'Partnership', 'Support']` and the same 6 questions, with these answers:

```ts
export const topics = ['Book a demo', 'Product question', 'Partnership', 'Support'];

export const faqs = [
  {
    q: 'What is this platform?',
    a: 'One place to run a recruitment and staffing business: clients, candidates, placements, attendance, payroll, compliance and billing.',
  },
  {
    q: 'Can we use our own brand?',
    a: 'Yes. Your logo, your colours and your domain — clients and candidates see your brand, not ours.',
  },
  {
    q: 'Is our data separate from other agencies?',
    a: 'Yes. Every record is scoped to your agency, with role-based access and an immutable audit log.',
  },
  {
    q: 'Does it handle PF, ESIC, professional tax, TDS and GST?',
    a: 'Yes. PF, ESIC, professional tax, TDS, 18% GST, insurance and state-wise minimum wages.',
  },
  {
    q: 'How does attendance work?',
    a: 'Employees check in and out from their phone; the cycle runs from the 22nd to the 21st, and HQ HR approves it before payroll.',
  },
  {
    q: 'Do deployed workers need to download an app?',
    a: 'No. It is a mobile-first web app that works on a basic smartphone over mobile data.',
  },
];
```

- [ ] **Step 2: shorten the Contact hero lede** in `src/pages/contact.astro`: change the `<p class="hero-lede">` text to exactly `Questions, a demo, or a partnership? Send us a message.` (h1 stays `Let's talk.`).

- [ ] **Step 3: delete the 4 unused components** after confirming nothing imports them:
```bash
grep -rn "ComparisonTable\|RoleList\|GatesList\|JourneyStrip" src/ || echo "no remaining imports"
rm src/components/ComparisonTable.astro src/components/RoleList.astro src/components/GatesList.astro src/components/JourneyStrip.astro
```
If the grep prints any import, fix that import before deleting.

- [ ] **Step 4: build and verify**

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:
```bash
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
grep -q 'id="contact-form"' dist/contact/index.html && echo "form OK"
grep -rn "ComparisonTable\|RoleList\|GatesList\|JourneyStrip" src/ || echo "no references to removed components"
python3 - <<'EOF'
import re, html, pathlib
s = pathlib.Path('dist/contact/index.html').read_text()
s = re.sub(r'<script.*?</script>|<style.*?</style>|<details.*?</details>|<title>.*?</title>', ' ', s, flags=re.S)
s = re.sub(r'<a[^>]*class="skip-link"[^>]*>.*?</a>', ' ', s, flags=re.S)
print('contact visible words:', len(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split()))
EOF
```
Expected: `Complete!`, `3 pages OK`, `form OK`, `no references to removed components`, and `contact visible words:` at most 150.
In a browser, check the contact page at 360 and 1280: empty submit shows the 3 exact error messages; a valid submit shows the exact success text and resets the form; no network request is made on submit.

- [ ] **Step 5: commit** — `git add -A && git commit -m "trim contact and remove unused components"` on branch `three-page-website`.

---

### Task 4: Update README and whole-site verification

**Files:**
- Modify: `website/README.md`

- [ ] **Step 1: update the README "Content" section** so the data-file descriptions match the new minimal content:
  - `src/data/home.ts` — Home page: thread stages and facts, module names, differentiators, what's new, rules.
  - `src/data/about.ts` — About Us page: pillars, principles, roadmap, never list.
  - `src/data/contact.ts` — Contact page: topics and FAQs.
  - Add one line: the Home and About pages are intentionally minimal (very little copy); edit the arrays in `src/data/` to change the text.
  - Also update the Notes bullet about gitignored files to mention `.DS_Store` (the `.gitignore` now lists `node_modules/`, `dist/`, `.astro/`, `.DS_Store`).

- [ ] **Step 2: run the full verification sweep** and record exact commands and raw output in your report:
```bash
cd /Users/laxmikhilnani/Documents/Nikita/website
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
python3 - <<'EOF'
import re, html, pathlib
for p in ['dist/index.html', 'dist/about/index.html', 'dist/contact/index.html']:
    s = pathlib.Path(p).read_text()
    s = re.sub(r'<script.*?</script>|<style.*?</style>|<details.*?</details>|<title>.*?</title>', ' ', s, flags=re.S)
    s = re.sub(r'<a[^>]*class="skip-link"[^>]*>.*?</a>', ' ', s, flags=re.S)
    print(p, len(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split()))
EOF
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
git log --oneline
```
  Expected: `Complete!`; `3 pages OK`; word counts `dist/index.html` ≤ 250, `dist/about/index.html` ≤ 200, `dist/contact/index.html` ≤ 150; `no transition: all`; `no literal colours outside global.css`.

- [ ] **Step 3: browser verification** at 360, 768, 1280 and 1920 on all 3 pages (headless Chrome via CDP is fine; Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`; keep throwaway scripts in `/private/var/folders/vn/sgc45zc91bxg8j9hkx3tzhfr0000gn/T/opencode/`; stop any preview server you start):
  - every page: `scrollWidth === clientWidth`;
  - Home at 1280×800: hero h1, lede, both action links visible without scrolling;
  - nav links Home / About Us / Contact and "Contact us" CTA work; active link has `aria-current="page"`;
  - Contact: form empty submit → 3 errors; invalid email → email error; valid submit → exact success text; zero network requests on submit;
  - FAQ opens with Enter/Space and with JS disabled;
  - focus ring: `var(--ink)` on light surfaces, `var(--accent)` inside `.site-footer`, `.cta-band` and the About quote band (if focusable);
  - no console errors, no failed requests.

- [ ] **Step 4: commit** — `git add -A && git commit -m "update README and verify minimal site"` on branch `three-page-website`.

---

## Final verification (after all tasks)

Run from `/Users/laxmikhilnani/Documents/Nikita/website`:

```bash
npm run build
test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK"
python3 - <<'EOF'
import re, html, pathlib
for p in ['dist/index.html', 'dist/about/index.html', 'dist/contact/index.html']:
    s = pathlib.Path(p).read_text()
    s = re.sub(r'<script.*?</script>|<style.*?</style>|<details.*?</details>|<title>.*?</title>', ' ', s, flags=re.S)
    s = re.sub(r'<a[^>]*class="skip-link"[^>]*>.*?</a>', ' ', s, flags=re.S)
    print(p, len(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split()))
EOF
grep -q "Run your whole staffing business from one login." dist/index.html && echo "hero OK"
grep -q "One platform." dist/index.html && echo "one-platform OK"
grep -q "Why it's different." dist/index.html && echo "different OK"
grep -q "What's new." dist/index.html && echo "whats-new OK"
grep -q "The rules we never break." dist/index.html && echo "rules OK"
grep -q "The operating system for recruitment & staffing agencies." dist/about/index.html && echo "about hero OK"
grep -q 'id="contact-form"' dist/contact/index.html && echo "form OK"
grep -rn "transition: all" src/ || echo "no transition: all"
grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"
git log --oneline
```

Expected: `Complete!`; `3 pages OK`; word counts Home ≤ 250, About ≤ 200, Contact ≤ 150; all grep `OK` lines; `no transition: all`; `no literal colours outside global.css`; the redesign commits on the `three-page-website` branch.
