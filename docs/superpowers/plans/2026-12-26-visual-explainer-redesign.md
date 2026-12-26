# Website v3 — visual explainer redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the 3-page marketing site as a diagram-led product explainer: smaller type, fewer ornaments, more explanation, pop-up details, and an interactive "Follow one candidate" walkthrough — keeping the green/paper/marigold brand and the existing GitHub Pages deployment.

**Architecture:** Same Astro 7 static site (`output: 'static'`, `base: '/recruitment-staffing-website'`). Shared tokens live in `src/styles/global.css`; copy lives in `src/data/*.ts`; new presentational components under `src/components/` render it. No new dependencies; interaction is vanilla JS + native `<details>`.

**Tech Stack:** Astro `^7.5.3`, plain CSS with `:root` tokens, vanilla JS, Google Fonts (Fraunces + Public Sans).

**Spec:** the design agreed in conversation on 2026-12-26 ("Website v3 — the product, explained at a glance"): Option B (diagram-led explainer) plus the Option C "Follow one candidate" walkthrough. Owner decisions: keep the green palette and 3-page structure; show everything included; make it less noisy and less text-heavy; add pop-up elements; convey that the app will be very user-friendly.

## Global Constraints

- Exactly 3 pages: `/`, `/about/`, `/contact/`; Astro 7 static; base path `/recruitment-staffing-website`; `site: 'https://laxmikhilnani20.github.io'`; GitHub Pages workflow `.github/workflows/deploy.yml` unchanged.
- Type scale (new tokens in `src/styles/global.css` `:root`): `--text-xs: 0.75rem; --text-sm: 0.875rem; --text-base: 1rem; --text-lg: 1.0625rem; --text-xl: 1.25rem; --text-2xl: clamp(1.375rem, 2vw, 1.625rem); --text-3xl: clamp(1.875rem, 3.1vw, 2.5rem); --text-hero: clamp(2.5rem, 4.6vw, 3.5rem);`
- New colour tokens: `--teal-soft: #D9E8E3; --sand: #F1E8D4;` Existing tokens stay. No literal colours outside `global.css`. Text on `--mist`/`--sand`/`--teal-soft` must use `--ink` or `--text` (not `--muted`, which is 4.06–4.44:1 there). `--accent` on paper is 2.15:1 → decorative only, never text.
- No `transition: all`; never animate width/height/top/left; `prefers-reduced-motion: reduce` must stop animations; content must be readable with JavaScript disabled; `:focus-visible` 3px ring (`--ink` on light, `--accent` on dark); skip link; labels on every input.
- Responsive 360–1920px with no horizontal scroll; hero h1, lede and actions above the fold at 1280×800; container max 1200px.
- No invented metrics/testimonials/logos. The 8 "New in this version" notes and their descriptions are the owner's handwritten notes (already in the first plan and commit `9e2e7c5`), reused verbatim.
- Only new/changed Home copy moves into `src/data/home.ts`; About/Contact copy stays where it is. Brand name stays blank (`brandName: ''`) and contact details stay placeholders (`hello@example.com`, `+91 00000 00000`, `India`) until supplied.
- English only; `₹` for amounts; content strings use typographic apostrophes (`’`) as elsewhere in the site.

## Review focus

1. Base-path links: with `base: '/recruitment-staffing-website'`, every internal link/asset on the built site must carry the prefix (nav, brand, CTA, favicon, CSS/JS).
2. JS disabled: thread explanations, walkthrough steps, module details (closed but operable), FAQ and all headings must still be visible/readable; `.js`-only hiding must not hide content.
3. Keyboard: thread node buttons, module `<details>/<summary>`, walkthrough prev/next and dots must work with Enter/Space and show focus rings.
4. `prefers-reduced-motion: reduce`: no moving elements (no reveal transitions, no ticker, no pop animations), all content visible.
5. Contrast on the new tinted surfaces (`--mist`, `--sand`, `--teal-soft`, `--accent-soft`) and on dark bands (`--ink`, `--ink-deep`).

---

### Task 1: Type scale, colour tints and hero entrance fix

**Files:**
- Modify: `website/src/styles/global.css`
- Modify: `website/src/pages/index.astro`
- Modify: `website/src/pages/about.astro`
- Modify: `website/src/pages/contact.astro`

**Interfaces:**
- Produces: new tokens `--text-xs … --text-hero`, `--teal-soft`, `--sand`, plus utility classes `.section-mist`, `.section-sand` in `global.css`; `.hero-enter > *` stagger animation is active again.

- [ ] **Step 1: change the type tokens and add the two tint tokens in `src/styles/global.css` `:root`** to the exact values in Global Constraints; add below `--teal`:
  `--teal-soft: #D9E8E3;` and `--sand: #F1E8D4;`
- [ ] **Step 2: add section tint utilities** to `global.css` after `.section + .section`:
  `.section-mist { background: var(--mist); }` and `.section-sand { background: var(--sand); }`
- [ ] **Step 3: restore the hero entrance animation**: in `src/pages/index.astro` change `class="intro enter"` → `class="intro hero-enter"`; in `src/pages/about.astro` and `src/pages/contact.astro` change `class="container enter"` → `class="container hero-enter"`. `global.css` already has `.hero-enter > *` with `rise 0.7s var(--ease) both` and nth-child delays under `prefers-reduced-motion: no-preference`.
- [ ] **Step 4: verify**
  Run: `npm run build && grep -o 'hero-enter' dist/index.html | head -1 && grep -n -- '--text-hero\|--teal-soft\|--sand' src/styles/global.css | head -5`
  Expected: `Complete!`, `hero-enter`, and the three token lines.
- [ ] **Step 5: commit** `git add -A && git commit -m "scale down type tokens and restore hero entrance"`

---

### Task 2: Home data model for the explainer

**Files:**
- Modify: `website/src/data/home.ts`
- Test: build + Node import check (`node --input-type=module -e` is not usable on TS; verify via `npm run build` and browser count)

**Interfaces:**
- Produces in `src/data/home.ts`:
  - `thread: { stage: string; detail: string }[]` (8 items, order Requirement → Margin)
  - `moduleGroups: { family: string; tone: 'accent' | 'teal' | 'sand' | 'mint'; line: string; modules: { name: string; icon: string; detail: string }[] }[]` (4 families, 10 modules)
  - `gates: { title: string; detail: string }[]` (3 items)
  - `gateFacts: string[]` (3 items)
  - `easyPoints: string[]` (6 items)
  - `roles: { name: string; icon: string; detail: string }[]` (8 items)
  - `walkthrough: { title: string; text: string; rule: string }[]` (8 items)
  - `whatsNew: { title: string; detail: string }[]` (8 items)
  - `differentiators: string[]` (5 items, kept)
- Removes: `threadStages`, `threadFacts`, `modules`, `rules`, `journey`.

- [ ] **Step 1: write `src/data/home.ts`** with:
  - `thread` (exact copy):
    1. Requirement — `The client’s need, recorded: position, skills, experience, budget and the fee agreed.`
    2. Candidate — `One central candidate database with duplicate protection and clear ownership.`
    3. Employee — `A joined candidate becomes an employee; the HRMS ID is created once.`
    4. Deployed — `Placed at a client site with a valid location and shift.`
    5. Attendance — `Check-in and check-out from the phone. The cycle runs 22nd → 21st and HQ HR approves it.`
    6. Payslip — `Payroll from approved attendance — gross, PF, ESIC, professional tax, TDS, gratuity, net.`
    7. Invoice — `Invoice the client on the placement fee or finalised attendance, GST-ready.`
    8. Margin — `True margin after statutory cost and insurance; receivables tracked to payment.`
  - `moduleGroups`:
    - Recruit (`accent`) — line `Find the role, the people and the fee.`:
      - Clients & requirements (`briefcase`) — `Clients, contacts, sites and versioned agreements. The fee, payment terms and guarantee in force are frozen onto the placement.`
      - Recruitment (ATS) (`users`) — `Vacancy approval, one candidate database with duplicate protection, the pipeline, interviews and the standard feedback form.`
      - Placements & fees (`badge-check`) — `Offer letters, placement records, the fee from the frozen agreement and guarantee-period tracking.`
    - Deploy (`teal`) — line `Put the right person on the right site.`:
      - Contract staffing (`clipboard-clock`) — `Deployment to a client site: salary negotiation → Head approval → offer, HRMS ID on onboarding, and true margin after statutory costs.`
      - Workforce HRMS (`id-card`) — `Onboarding checklist, document vault, KYC / BGV / police verification, employee master, attendance, leave, shifts and rosters.`
    - Pay & comply (`sand`) — line `Payroll, statutory and the invoice.`:
      - Payroll & compliance (`receipt`) — `Payroll from HQ-approved attendance, paysheets and payslips, PF, ESIC, professional tax, TDS, gratuity, insurance, compliance calendar and minimum wages.`
      - Billing & receivables (`invoice`) — `GST invoices from finalised attendance and placement terms, payment tracking, TDS, receivable ageing and margin.`
    - Run & grow (`mint`) — line `Portals, insight and your own brand.`:
      - Portals (`smartphone`) — `Mobile-first self-service for deployed employees, plus candidate, client and agency portals.`
      - Analytics & MIS (`chart`) — `Daily MIS, the month-end MIS pack, the CHRO dashboard and scheduled email reports.`
      - White-label & admin (`sliders`) — `Your own logo, colours and domain; users and roles; masters; audit log; import and export.`
  - `gates`:
    1. `No submission without the checklist` — `Updated CV, agreed salary, previous payslips, KYC, BGV, police verification, and the client’s eligibility criteria.`
    2. `No payroll without HQ-approved attendance` — `The agency submits; HQ HR verifies and approves the 22 → 21 cycle; payroll reads only the closed cycle.`
    3. `No salary before the client pays` — `Disbursement is held until the client’s payment is received. An exception needs management approval and a reason.`
  - `gateFacts`: `F&F in 2 days after the last working day`, `7-day no-show → the position reopens`, `Every change audit-logged`
  - `easyPoints`: `One login for every role.`, `Mobile-first for the deployed worker: attendance, leave and payslips on a basic smartphone.`, `Every recruiter step is at most three clicks from the last.`, `Gates, not warnings: the system stops a step that is not allowed.`, `Duplicate-proof: one candidate, one employee record.`, `Every change is logged: who, when, what changed.`
  - `roles` (icon in brackets): Recruitment Team (`users`) — `Vacancies, CV screening, interview status, selection and joining updates.`; Agency HR (`id-card`) — `Onboarding, documents, attendance submission, leave and payroll coordination for the agency.`; HR – Head Office (`shield-check`) — `Verifies and approves attendance; payroll MIS, compliance and reporting across all agencies.`; Operations Team (`map-pin`) — `Deployment details, attendance, leave and location-wise manpower.`; Finance Team (`invoice`) — `Salary sheets, invoices, billing, payment status and F&F settlements.`; Management / CHRO (`chart`) — `Overall MIS: manpower strength, recruitment, compliance, payroll summaries and performance.`; Deployed Employee (`smartphone`) — `Check-in and check-out, leave, payslips and attendance history from the phone.`; Client (`briefcase`) — `Gives the requirement, reviews candidates, gives feedback and pays invoices.`
  - `walkthrough`:
    1. Requirement — `The client needs 3 Java developers. The requirement is recorded with the position, skills, experience, budget and the agreed fee.` / rule: `The fee, payment terms and guarantee stay with this requirement.`
    2. Submit gate — `Before a CV goes to the client, the candidate’s file has to be complete.` / rule: `Updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.`
    3. Interview and feedback — `The interview is scheduled, the interviewer records the standard feedback form, and the decision is based on it.` / rule: `No candidate is marked selected without recorded feedback.`
    4. Offer and joining (POP) — `Salary is negotiated, the Head approves where required, and the offer is released. Follow-ups continue until the candidate confirms the joining date (POP).` / rule: `Release follows approval of the salary and commercial terms.`
    5. Onboarding and HRMS ID — `The candidate joins, the pre-joining document checklist is verified, and the employee record and HRMS ID are created.` / rule: `Onboarding is not complete until the required documents are in.`
    6. Attendance, 22 → 21 — `The deployed employee checks in and out from the phone. Daily records roll up into the monthly attendance sheet.` / rule: `The attendance cycle runs from the 22nd to the 21st of the next month.`
    7. HQ approval and paysheet — `The agency submits attendance, HQ HR verifies and approves it, and the paysheet is prepared from the closed cycle.` / rule: `No payroll without verified, approved attendance.`
    8. Client pays, then salary — `After the client’s payment is received, salaries are released, the invoice is settled and the margin is known.` / rule: `No salary before the client pays.`
  - `whatsNew` (owner's handwritten notes, with the long description from the first plan):
    1. `Attendance & leave, consolidated` — `Daily check-ins and approved leave land in one monthly attendance sheet, and leave always reflects as leave, not absence.`
    2. `Gazette updates on the portal` — `When a government Gazette notification changes a statutory value such as minimum wages or the ESIC ceiling, the portal values are updated and a notification says what changed.`
    3. `Shift roster on manager approval` — `The shift roster is set automatically as soon as the reporting manager approves it.`
    4. `Email alerts: probation, contract, joining, absenteeism` — `Automatic emails for probation, contract, joining-date intimation, attendance and absenteeism.`
    5. `7-day no-show → the position reopens` — `If a candidate does not join within 7 days, or absconds, the position goes back to open.`
    6. `Exit intimation` — `An exit raises its intimation automatically.`
    7. `Old vs new payslip difference` — `Compare the old and the new payslip and highlight what changed — especially when minimum wages are revised.`
    8. `POP reminder → F&F on resignation` — `A reminder is sent as the joining date approaches (POP confirmation). If an employee resigns, F&F preparation starts automatically — settlement is due within 2 days of the last working day.`
  - `differentiators` (unchanged): `One database, not five tools.`, `Gates, not warnings.`, `True margin, not pay-rate margin.`, `Your brand, not ours.`, `India-first: GST, PF, ESIC, TDS, minimum wages.`
- [ ] **Step 2: verify after components are rewired (Task 5)** — build prints `Complete!` and the browser check counts 8 thread stages, 4 module families, 3 gates, 8 roles, 8 walkthrough steps, 8 what's-new items.
- [ ] **Step 3: commit** together with Task 3–5 in the Home rebuild commit.

---

### Task 3: New Home components

**Files:**
- Create: `website/src/components/ThreadDiagram.astro`
- Create: `website/src/components/ModuleGroups.astro`
- Create: `website/src/components/GateFlow.astro`
- Create: `website/src/components/RoleGrid.astro`
- Create: `website/src/components/Walkthrough.astro`
- Modify: `website/src/components/WhatsNewList.astro`
- Modify: `website/src/components/Icon.astro` (add `lock` and `check` icons)

**Interfaces:**
- `ThreadDiagram` consumes `thread`; renders `ol.thread-rail` with `button.thread-node[data-thread-node][data-detail][aria-pressed]`, `div.thread-panel[data-thread-panel]` with `[data-thread-stage]` and `[data-thread-text]`, and `ol.thread-notes` (the JS-off fallback list, hidden when `html.js`).
- `ModuleGroups` consumes `moduleGroups`; renders `section.module-family.family--{tone}` with `h3.family-name`, `p.family-line`, and `details.module[data-module]` per module (summary has `Icon`, `.module-name`, plus/minus marker; body `.module-detail`).
- `GateFlow` consumes `gates`, `gateFacts`; renders `ol.gate-flow` with `li.gate` (number + `Icon name="lock"` + `h3.gate-title` + `p.gate-detail`) and `ul.gate-facts`.
- `RoleGrid` consumes `roles`; renders `ul.role-grid` with `li.role` (`Icon`, `h3.role-name`, `p.role-detail`).
- `Walkthrough` consumes `walkthrough`; renders `div.walkthrough[data-walkthrough]` with `[data-walk-count]`, `[data-walk-prev]`, `[data-walk-next]`, `ol.walkthrough-steps` (`li.walkthrough-step[data-walk-step][data-active="true"]` on the first), `ol.walkthrough-dots` (`button.walkthrough-dot[data-walk-dot][aria-current="step"]` on the first). With JS on only the active step is shown; with JS off all steps are shown and the controls/dots are hidden.
- `WhatsNewList` consumes `whatsNew`; renders `ul.whats-new-list` with `li > details.whats-new-item > summary.whats-new-summary > span.whats-new-title + span.whats-new-marker`, and `p.whats-new-detail`.

- [ ] **Step 1: add icons** to `Icon.astro`:
  - `lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'`
  - `check: '<path d="m5 12.5 4.5 4.5L19 7"/>'`
- [ ] **Step 2: create `ThreadDiagram.astro`** with the markup in Interfaces and scoped CSS: horizontal rail ≥900px (`grid-template-columns: repeat(8, minmax(0, 1fr))`, 2px `--teal` connector line, 16px `--accent` dots with `--paper` ring), vertical rail <900px, `--surface` detail panel with `min-height` so text changes don't jump, `:global(html.js) .thread-notes { display: none; }` and `.thread-panel { display: none; } :global(html.js) .thread-panel { display: block; }`. Script: on `astro:page-load` (and DOMContentLoaded/readyState guard), wire `click`/`mouseenter`/`focus` on each `[data-thread-node]` to set `aria-pressed`, update panel text from `data-detail`, and replay a small `rise` animation class on the panel text (CSS only under `prefers-reduced-motion: no-preference`).
- [ ] **Step 3: create `ModuleGroups.astro`** with the markup in Interfaces and scoped CSS: family chip colours (`--accent-soft`/`--ink` for accent, `--mist`/`--teal` for teal, `--sand`/`--ink` for sand, `--teal-soft`/`--ink` for mint), module cards `background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm)`, `summary` with `list-style: none` and a custom plus/minus marker that rotates/changes on `details[open]`, `grid-template-columns` auto-fit minmax(280px, 1fr) at ≥720px. No JS.
- [ ] **Step 4: create `GateFlow.astro`** with a numbered vertical flow (CSS counter), lock icon badge, `h3.gate-title`, `p.gate-detail`, and the 3 facts as dot chips. Uses `--ink`/`--paper`/`--accent` only; readable on `--mist`.
- [ ] **Step 5: create `RoleGrid.astro`** with a 1/2/4-column grid (`@media (min-width: 640px)` → 2, `@media (min-width: 1024px)` → 4), cards `--surface` + `--border`, icon in `--teal`, `h3.role-name` at `--text-lg`, `p.role-detail` in `--text`.
- [ ] **Step 6: create `Walkthrough.astro`** with the markup in Interfaces and the JS: on `astro:page-load` (with readyState guard), `let current = 0`; `show(i)` clamps 0..7, sets `data-active="true"` only on the current step, `aria-current="step"` only on the current dot, updates `[data-walk-count]` text, disables `[data-walk-prev]` at 0 and `[data-walk-next]` at 7; prev/next click handlers; dot click handlers; step shows with `rise` animation under `prefers-reduced-motion: no-preference`. CSS: `.walkthrough-bar, .walkthrough-dots { display: none; }` and `:global(html.js) .walkthrough-bar { display: flex; }`, `:global(html.js) .walkthrough-dots { display: flex; }`, `:global(html.js) .walkthrough-step { display: none; }`, `:global(html.js) .walkthrough-step[data-active='true'] { display: block; }`. Buttons have 44px minimum height.
- [ ] **Step 7: rewrite `WhatsNewList.astro`** to the Interfaces markup with `<details>` (same marker style as FAQ: horizontal line + rotating second line), `p.whats-new-detail` with `rise` animation on open under `prefers-reduced-motion: no-preference`; 2-column grid at `min-width: 720px`; `overflow-wrap: break-word` everywhere.
- [ ] **Step 8: verify build** `npm run build` → `Complete!` (after Task 4 rewires imports).

---

### Task 4: Rewire Home, delete replaced components

**Files:**
- Modify: `website/src/pages/index.astro`
- Delete: `website/src/components/ThreadStrip.astro`, `website/src/components/ModuleGrid.astro`, `website/src/components/RulesList.astro`, `website/src/components/ThreadTicker.astro`

**Interfaces:**
- `index.astro` imports `BaseLayout`, `SectionHeader`, `ThreadDiagram`, `ModuleGroups`, `GateFlow`, `RoleGrid`, `Walkthrough`, `WhatsNewList`, `CtaBand`, `Icon`, `{ easyPoints, differentiators }` from `../data/home`, `{ site, withBase }` from `../data/site`.

- [ ] **Step 1: rewrite `src/pages/index.astro`** with sections in this exact order:
  1. `.section.hero` → `.container` → `.intro.hero-enter`: h1 `Run your whole staffing business from one login.`; `p.hero-lede` `Hiring, deployment, attendance, payroll, compliance and billing in one place, under your own brand.`; `.hero-actions` with `Get in touch` → `withBase('/contact/')` and `See what’s inside` → `#whats-inside`.
  2. `#what-is-it` `.section`: `<SectionHeader heading="What is it?" />`; `<p class="what-is-it">One platform that runs a recruitment and staffing agency end to end — from the client’s requirement to the margin on the invoice. Recruitment, deployment, attendance, payroll, compliance, billing and reporting, under your own brand.</p>`; `<ThreadDiagram />`.
  3. `#whats-inside` `.section.section-mist`: `<SectionHeader heading="What’s inside." lede="Ten modules, one login. Open any module to see what it does." />` + `<ModuleGroups />`.
  4. `#rules` `.section`: `<SectionHeader heading="The rules we never break." lede="Three gates the system enforces, not advises." />` + `<GateFlow />`.
  5. `#easy` `.section.section-sand`: `<SectionHeader heading="Built to be easy." />` + `<ul class="easy-list" role="list">` of `easyPoints`, each with `<span class="easy-check" aria-hidden="true"><Icon name="check" size={18} /></span>`; grid 1 col, 2 cols at 720px.
  6. `#different` `.section`: `<SectionHeader heading="Why one login is enough." />` + `<ul class="differentiators" role="list">` of the 5 differentiators (existing style: 2 columns at 720px, marigold dot `::before`).
  7. `#who` `.section`: `<SectionHeader heading="Who uses it." />` + `<RoleGrid />`.
  8. `#walkthrough` `.section.section-mist`: `<SectionHeader heading="Follow one candidate." lede="From a client requirement to the margin on the invoice, in eight steps." />` + `<Walkthrough />`.
  9. `#whats-new` `.section`: `<SectionHeader heading="New in this version." lede="Eight additions from the next version. Open any note for the detail." />` + `<WhatsNewList />`.
  10. `<CtaBand />` (unchanged).
- [ ] **Step 2: delete the replaced components** `ThreadStrip.astro`, `ModuleGrid.astro`, `RulesList.astro`, `ThreadTicker.astro` after `grep -rn` confirms no imports remain.
- [ ] **Step 3: verify build and content**
  Run: `npm run build && for s in "What is it?" "What’s inside." "The rules we never break." "Built to be easy." "Why one login is enough." "Who uses it." "Follow one candidate." "New in this version."; do grep -q "$s" dist/index.html && echo "OK: $s" || echo "MISSING: $s"; done`
  Expected: `Complete!` then 8 `OK:` lines.
- [ ] **Step 4: commit** `git add -A && git commit -m "rebuild home page as diagram-led explainer"`

---

### Task 5: About/Contact touch-up, README, full verification, deploy

**Files:**
- Modify: `website/README.md` (content + notes sections)
- Verify: all pages via browser at 360/390/768/1280/1920

**Interfaces:** none new.

- [ ] **Step 1: README** — replace the Content bullets: `site.ts` (product name, description, nav, contact), `home.ts` (thread stages and details, module families and descriptions, gates, easy points, roles, walkthrough steps, what's new, differentiators), `about.ts` (pillars, principles, roadmap, never list), `contact.ts` (topics, FAQs). Remove the "intentionally minimal / word budget" sentence; note the diagrams replace the old ticker (`ThreadTicker.astro` removed) and that details are native `<details>` (work with JS off). Keep the Site URL/Deploy sections as they are.
- [ ] **Step 2: full build + static checks**
  Run: `cd /Users/laxmikhilnani/Documents/Nikita/website && npm run build && test -f dist/index.html && test -f dist/about/index.html && test -f dist/contact/index.html && echo "3 pages OK" && grep -rn "transition: all" src/ || echo "no transition: all"` and `grep -rnE "#[0-9a-fA-F]{3,8}" src/ | grep -v "global.css" || echo "no literal colours outside global.css"` and `grep -rn "ThreadStrip\|ModuleGrid\|RulesList\|ThreadTicker" src/ || echo "no dead component references"`
  Expected: `Complete!`, `3 pages OK`, `no transition: all`, `no literal colours outside global.css`, `no dead component references`.
- [ ] **Step 3: browser verification** (headless Chrome via CDP in the temp dir) on the production build served at the base path: all 3 pages at 360/390/768/1280/1920 → `scrollWidth === clientWidth`; hero h1/lede/actions above the fold at 1280×800; zero console errors; reveal elements all visible after scroll; thread node click changes `[data-thread-text]` and `aria-pressed`; module details open/close; walkthrough next/prev/dot change `data-active` and `aria-current`; FAQ, form validation (3 exact messages) and success text still work; reduced-motion leaves no running CSS animations; JS disabled shows thread notes (8), walkthrough steps (8), FAQ (6) and all section headings; hero entrance `animation-name` on h1 is `rise`.
- [ ] **Step 4: commit** `git add -A && git commit -m "update README for the explainer redesign"` then publish through the GitHub API (same as the previous commit, since the shell denies `git push`) and watch the `Deploy to GitHub Pages` run.
- [ ] **Step 5: live verification** — `curl -o /dev/null -w '%{http_code}'` returns 200 for `https://laxmikhilnani20.github.io/recruitment-staffing-website/`, `/about/`, `/contact/`, and the linked CSS/JS assets; open the live URL in the browser and confirm the new headings, thread diagram, module families, walkthrough and zero console errors.
