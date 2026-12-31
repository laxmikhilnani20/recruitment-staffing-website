# OneHRDesk final website: design direction

**Date:** 2026-12-30
**Status:** Approved by the owner on 2026-12-30, including the five copy tweaks in section 18. Implementation plan: `docs/superpowers/plans/2026-12-30-final-website.md`.
**Repo:** `/Users/laxmikhilnani/Documents/Nikita/website`
**Live site:** <https://laxmikhilnani20.github.io/recruitment-staffing-website/>

**Change after approval (owner request, 2027-01-01):** the brand logo is now the OneHRDesk triangle mark (three linked nodes: two purple, one orange, joined by a lavender line) plus the "OneHRDesk" wordmark with "HR" in purple. It lives in `src/components/LogoMark.astro`, the Header and Footer wordmarks and `public/favicon.svg`, with the new `--logo-*` tokens in `src/styles/global.css`. The per-employee price changed from ₹900 to **₹850** per employee per month everywhere on the site. Everything else in this document stands.

## 1. Intent and why

OneHRDesk is a Recruitment & Staffing Platform that runs a workforce business end to end: hiring, candidate management, onboarding and deployment, managing already-deployed employees, workforce management, payroll and compliance, billing, reporting and growth. The current site is a three-page Astro site (Home, About Us, Contact) built as a minimal product explainer. This design turns it into the official, production-quality website and digital identity of OneHRDesk.

The site has two jobs, equally:

1. **Pitch.** Convince staffing agencies and companies that OneHRDesk is worth adopting.
2. **Product guide.** Explain what OneHRDesk actually does, through visuals rather than paragraphs.

Both audiences are independent potential customers: staffing agencies that hire and deploy workers, and companies that onboard and manage their own workforce. Neither is an afterthought.

The creative concept is **"one thread, two doors, one platform"**:

- **One thread:** the product's promise is one continuous record, from a client requirement to the margin on the invoice. The site is built, laid out and animated around that thread.
- **Two doors:** staffing agencies and companies each get a front door and a solution page of equal depth.
- **One platform:** a shared Platform manual for the four module families and twelve modules.

## 2. Goals, non-goals, anti-goals

**Goals**

- A first-time visitor understands what OneHRDesk is within seconds and remembers it after leaving.
- Staffing agencies and companies both have an equivalent, convincing path.
- Every module and the core workflows are explained with interactive visuals.
- The site feels premium, modern, minimal and distinctive while keeping the existing brand identity.
- It works on every device and stays usable with JavaScript off and with reduced motion.

**Non-goals (not in this build)**

- No live contact form, no real contact details, no live social accounts, no analytics or tracking.
- No real product screenshots and no backend.
- No change to the GitHub Pages deployment or the Astro static setup.
- No new runtime dependencies.

**Anti-goals (would mean the design failed)**

- A generic SaaS look: repeated card grids, pill badges, eyebrow labels, gradients, stock illustrations.
- A technical document, or the content-heavy single-scroll Home kept as it is.
- A company audience that feels secondary.
- Any claim the product documentation does not support, or an illustration presented as a real screenshot.
- Broken accessibility, mobile layout or base-path links.

## 3. Constraints

- **Brand (kept exactly):** colours from the `:root` tokens in `src/styles/global.css` (ink `#103B32`, ink-deep `#0C2620`, paper `#F7F4EC`, mist `#EAF0EA`, surface `#FFFFFF`, accent `#E39A1C`, accent-strong `#C7830E`, accent-soft `#F5E3BB`, teal `#1B6B58`, teal-soft `#D9E8E3`, sand `#F1E8D4`, text `#1F2421`, muted `#5F645B`, border `#DDD8C8`, success/warning/danger), fonts Fraunces (display) and Public Sans (body), `LogoMark`, favicon, brand name **OneHRDesk**, product name "Recruitment & Staffing Platform". No new colours and no gradients.
- **Technical:** Astro `^7.5.3`, `output: 'static'`, `site: 'https://laxmikhilnani20.github.io'`, `base: '/recruitment-staffing-website'`, `build: { format: 'directory' }`, `withBase()` for every internal link and asset, existing `.github/workflows/deploy.yml`, existing `dev` / `build` / `preview` scripts.
- **Contact form:** demo only. Exact ids (`contact-form`, `name`, `email`, `company`, `phone`, `topic`, `message`, `name-error`, `email-error`, `message-error`, `form-success`), exact error strings ("Please tell us your name.", "Please enter your email address.", "Please enter a valid email address.", "Please write a short message."), success string using `hello@onehrdesk.com`, no network request. Contact details stay placeholders (`hello@onehrdesk.com`, `+91 00000 00000`, `India`).
- **Language and money:** English only, `₹` for amounts.
- **Accessibility:** content visible with JavaScript off, `prefers-reduced-motion` honoured, `:focus-visible` ring, skip link, labels on every input, 44px targets, contrast per the existing tokens.

## 4. Decisions already made

- Home headline: **"Run your whole workforce from one login."** The existing line "Run your whole staffing business from one login." moves to the staffing agencies page.
- Sitemap: **13 pages plus a 404** (section 7).
- Both staffing agencies and companies can independently buy and use OneHRDesk. Both get equal-depth pages.
- Modules: **4 family pages** with the 12 modules as anchorable blocks, not 12 separate pages.
- Pricing stays public and exact: Flat ₹10,000 per month for up to 50 employees on payroll; Per employee ₹850 per employee per month; prices exclude 18% GST; 14-day free trial; annual billing comes at a discount.
- Contact form and contact details stay placeholders/demo.
- Illustrative interface mockups are allowed when clearly labelled. No invented features, numbers, logos or testimonials.
- Social links keep the existing placeholder URLs.
- No separate Trust/security page for now: a section on the companies page and on About.
- The updates page is called "Updates" and its intro becomes "New in OneHRDesk."

## 5. Design principles

1. **One idea per screen.** Outside the manual blocks, about 80 words are visible on a screen at a time.
2. **Only real facts.** Every sentence comes from the existing copy or the product documents. No invented numbers, testimonials, logos or screenshots.
3. **Show, do not list.** Every product claim has a diagram, an illustrative interface mockup or an interactive demo.
4. **Both audiences equal.** Anything shown for agencies has an equivalent for companies.
5. **Motion explains.** Every animation corresponds to a product rule: the thread, the 22 to 21 cycle, the three gates.
6. **Brand kept, usage changed.** Same tokens, fonts and logo; bigger type, more whitespace, fewer cards, editorial composition.
7. **Progressive enhancement.** Content is visible and meaningful with JavaScript off; reduced motion turns motion off.

## 6. Content truth: confirmed, illustrative, proposed

Every piece of content falls into one of three classes.

| Class | Meaning | How it appears on the site |
|---|---|---|
| **Confirmed** | Stated in the product documents (`docs/product/`) or the existing website copy | As-is |
| **Illustrative** | A diagram or interface mockup that visualises confirmed functionality; not a real screenshot | Always captioned, e.g. a small "Illustrative interface" label in the mockup |
| **Proposed** | New copy, page names or design ideas written for the site; not a product claim | Comes to the owner for review before going live |

Rules:

- No functionality is claimed unless a product document or the existing website copy supports it.
- No numbers are invented. The numbers allowed on the site are those in the docs and existing copy: ₹10,000, ₹850, 50 employees, 18% GST, 14-day trial, 12 modules, 4 families, 8 roles, 3 gates, 22 to 21 cycle, F&F in 2 days, 7-day no-show, first 90 days for early attrition.
- Where documents disagree, the existing website copy and the owner's latest decision win. (For example, BRD 6.4's per-seat SaaS tiers are not used; the site uses the flat ₹10,000 / ₹850 pricing.)
- Illustrative mockups never carry made-up names, counts, salaries or dates. They show field labels and confirmed phrases only.

**Confirmed functionality per module** (evidence base for the Platform pages):

| # | Module | Family | Confirmed functionality (source in `docs/product/`) | Visual concept | Status |
|---|---|---|---|---|---|
| 1 | Clients & requirements | Recruit | Client master (code, name, GSTIN, billing address, contacts, sites); requirement capture (position, skills, experience, criteria, positions, budget, bill rate, fee terms) and status; versioned agreement (fee model fixed or % of annual CTC, payment terms, replacement guarantee, invoicing trigger); fee, payment terms and guarantee frozen onto the placement; client portal access (FR-CRM-01 to FR-CRM-06, BR-FEE-01, BR-GUAR-01) | Requirement record with an agreement chip reading "Frozen onto placement" | Confirmed + illustrative mockup |
| 2 | Recruitment (ATS) | Recruit | Vacancy approval before publishing; one central candidate database with ownership; duplicate detection (phone, email, PAN, resume hash, name + DOB) and conflict flow; 11-stage pipeline from CV sourcing to onboarding and HRMS registration; CV screening; interview scheduling; standard feedback form (technical and functional assessment, overall suitability, selection/rejection, remarks); client submission gate (updated CV, agreed salary, previous payslips, KYC, BGV, police verification, client eligibility criteria); POP follow-up reminders; recruitment MIS feed (FR-ATS-01 to FR-ATS-12, BR-SUBMIT-01, BR-FB-01, BR-DUP-01) | Pipeline stepper plus the submission-gate checklist | Confirmed + illustrative mockup |
| 3 | Placements & fees | Recruit | Offer letter with the agreed salary structure, released after approvals; placement record (candidate, client, requirement, agreed CTC, frozen fee arrangement, offer date, joining date, HRMS ID); fee fixed or % of annual CTC; invoice trigger per agreement; guarantee window, expiry alerts, free-replacement search and refund/clawback obligation (FR-PLC-01 to FR-PLC-06) | Placement record with a guarantee-period bar | Confirmed + illustrative mockup |
| 4 | Contract staffing | Deploy | Deployment record (employee, client, position, site/location, start date, salary structure, bill rate, status); deployment pipeline (client requirement → CV shortlist → salary negotiation → Head approval → offer release → onboarding confirmation); Head approval blocks offer release; HRMS ID on onboarding, employee record created from the placement; site validated on every attendance record; cost model (salary, PF, ESIC, bonus, gratuity, professional tax, admin and recruitment cost, service charge, taxes); margin before and after statutory load; deployment dashboard (FR-CS-01 to FR-CS-09, BR-DEPLOY-01, BR-OFFER-01) | Deployment sequence and a true-margin breakdown | Confirmed + illustrative mockup |
| 5 | Workforce HRMS | Deploy | Onboarding checklist and pre-joining documents (CV, PAN, Aadhaar, bank, insurance details, education, previous employment, UAN, payslips); document vault with expiry; KYC, BGV and police verification; employee master with unique identifiers (HRMS ID, PAN, Aadhaar, bank), duplicate blocked; mobile check-in/check-out with timestamp and site; leave policies, balances, approvals and monthly reconciliation; attendance history and regularization; attendance cycle 22nd to 21st (configurable); agency submits, HQ HR verifies and approves; automatic monthly attendance report and closure; absenteeism flow (warning, follow-up, escalation, resignation request after 7 days, exit); 7-day no-show reopens the position; exit checklist, LWD, and F&F settlement with a 2-day SLA and escalation (FR-WF-01 to FR-WF-14, BR-DOC-01, BR-ATT-01, BR-ATT-02, BR-ABS-01, BR-FF-01) | Onboarding checklist and the 22 to 21 cycle dial | Confirmed + illustrative mockup |
| 6 | Payroll & compliance | Pay & comply | Payroll run from finalized, approved attendance (salary structure, payable days, overtime/arrears, deductions); payroll blocked without approved attendance; paysheet from finalized attendance, version-controlled re-issue; disbursement only after the client's payment is received (exception needs management approval and a reason); PF (EPFO, UAN), ESIC (wage ceiling), professional tax, TDS, gratuity; insurance (GPA, GMC with eligible dependants, WC) for ESIC-ineligible employees; state-wise minimum wages; compliance calendar with reminders and challan/ECR tracking; payslips via self-service; payroll MIS (headcount, gross/net, deductions, employer cost, payable vs disbursed, pending-approval ageing) (FR-PAY-01 to FR-PAY-10, BR-PAY-02, BR-DISB-01, BR-STAT-01) | 22 to 21 cycle dial and a payslip breakdown | Confirmed + illustrative mockup |
| 7 | Billing & receivables | Pay & comply | GST invoices (18%, GSTIN, SAC, place of supply) from placement fees or finalized attendance/monthly in arrears; invoice timing per agreement and credit period tracking; payment recording including TDS under Section 194J, allocation against invoices, receivable ageing; F&F billed as a separate settlement; margin reporting per deployment combining billing, payroll cost and statutory cost (FR-BIL-01 to FR-BIL-05, BR-FEE-01) | Invoice → payment → margin ledger | Confirmed + illustrative mockup |
| 8 | Portals | Run & grow | Deployed employee self-service (mobile-first: personal details, check-in/out, leave application and tracking, attendance history, regularization requests, payslips); candidate portal (application status, interview schedule, offer accept/decline, document upload, KYC); client portal (shortlists/profile review, interview feedback, schedule, offer approval where configured); agency/partner portal (submitted attendance, payroll coordination, documents and compliance submissions) (FR-POR-01 to FR-POR-04) | Phone frame with four tiles (attendance, leave, payslips, profile) | Confirmed + illustrative mockup |
| 9 | Analytics & MIS | Run & grow | Daily MIS (open positions, closed against requirements, daily recruitment progress, pending positions, interview and selection status); month-end consolidated recruitment MIS; attendance and leave MIS (cycle summary, pending approvals ageing, leave tracker exceptions, location-wise manpower); compliance MIS (PF/ESIC/insurance status, expiring policies, missing documents); finance MIS (invoices, payments, receivable ageing, payroll payable, F&F); CHRO dashboard; scheduled email reports (FR-AN-01 to FR-AN-07) | Dashboard tabs for Daily, Month-end, Attendance, Compliance, Finance, CHRO | Confirmed + illustrative mockup |
| 10 | Attrition data | Run & grow | Existing website copy: attrition overall and by client, site, agency, role and tenure; voluntary vs involuntary; early attrition in the first 90 days; exit reasons; cost of every exit; guarantee-period replacements it triggers. BRD supports attrition and replacement reporting (FR-WFM-15; workforce report columns include Attrition %, Replacements raised, Average tenure) | Attrition panel | Existing website copy + limited doc support. Do not add claims beyond it |
| 11 | Manpower budget | Run & grow | Existing website copy only: the year's people plan by month, client and site; approved headcount, planned hires and exits, salary and statutory cost, expected revenue and true margin; actual payroll and billing beside the budget | Budget plan panel | Existing website copy only. Do not add claims beyond it |
| 12 | White-label & admin | Run & grow | Tenant branding, logo, colours, custom domain; users and roles with record-level RBAC; masters (agency, client, site, designation, department, cost centre, document types, leave types, notification templates); immutable audit log; import and export; tenant config (cycles, SLA, statutory parameters); agency master with empanelment status (FR-PLT-01 to FR-PLT-08, section 9 of the App Module Design) | Brand and access settings panel | Confirmed + illustrative mockup |

**Confirmed workflows** that the site will visualise:

1. The thread, 8 stages: Requirement → Candidate → Employee → Deployed → Attendance → Payslip → Invoice → Margin (existing `src/data/home.ts`).
2. Follow one candidate, 8 steps with rules (existing `walkthrough` in `src/data/home.ts`).
3. The three gates: no submission without the checklist; no payroll without HQ-approved attendance; no salary before the client pays.
4. The 22 to 21 attendance and payroll cycle: daily punches, cycle 22nd to 21st, agency submits, HQ HR verifies and approves, paysheet, client payment, salary release, invoice, margin.
5. Contract deployment sequence: client requirement → CV shortlist → salary negotiation → Head approval → offer release → onboarding confirmation → HRMS ID → attendance and leave → exit/LWD → attendance finalization → paysheet → salary after client payment.
6. Candidate pipeline: sourced → screening → interview → selected → salary negotiation → offer approval → offer released → accepted → documents and KYC → onboarded.
7. Exit and F&F: exit record, checklist, F&F statement, 2-day SLA, escalation. Visualised in the Workforce HRMS module block on `/platform/deploy/` and as a step in the Companies lifecycle.

## 7. Site architecture

### 7.1 Sitemap (13 pages plus 404)

| # | Route | Page | Primary audience | Purpose |
|---|---|---|---|---|
| 1 | `/` | Home | Both | The pitch in about 60 seconds: two doors, the one thread, the rules, the platform, the price |
| 2 | `/platform/` | Platform overview | Both | The manual hub: 4 families, 12 modules, thread map, why one login is enough |
| 3 | `/platform/recruit/` | Recruit | Both | Clients & requirements, Recruitment (ATS), Placements & fees |
| 4 | `/platform/deploy/` | Deploy | Both | Contract staffing, Workforce HRMS, onboarding, documents, attendance, leave, shifts |
| 5 | `/platform/pay-and-comply/` | Pay & comply | Both | Payroll & compliance, Billing & receivables, the 22 to 21 cycle |
| 6 | `/platform/run-and-grow/` | Run & grow | Both | Portals, Analytics & MIS, Attrition data, Manpower budget, White-label & admin |
| 7 | `/how-it-works/` | How it works | Both | Follow one candidate in 8 steps, the 3 gates, built to be easy, who uses it |
| 8 | `/solutions/staffing-agencies/` | For staffing agencies | Staffing agencies | Hire, deploy, pay, bill and see the true margin |
| 9 | `/solutions/companies/` | For companies | Companies | Onboard, deploy, pay and manage the whole workforce in one portal |
| 10 | `/pricing/` | Pricing | Both | Two plans, the notes, the pricing FAQ |
| 11 | `/about/` | About us | Both | Vision, pillars, principles, roadmap, what it will never be |
| 12 | `/contact/` | Contact | Both | Demo form, contact details, FAQ |
| 13 | `/updates/` | Updates | Both | New in OneHRDesk: the 8 notes |
| 14 | `/404` | Not found | Everyone | Clear exit back to Home and Platform |

URL conventions: trailing slashes (Astro `build.format: 'directory'`), all internal links through `withBase()`, module anchors under their family page (for example `/platform/pay-and-comply/#payroll-compliance`).

### 7.2 Navigation

**Header (desktop, from `min-width: 1024px`)**

- `LogoMark` + "OneHRDesk" wordmark, then: **Platform ▾**, **Solutions ▾**, **How it works**, **Pricing**, **About**, and a **Get in touch** primary button.
- Platform menu: Platform overview, Recruit, Deploy, Pay & comply, Run & grow.
- Solutions menu: For staffing agencies, For companies.
- Dropdowns use native disclosure (`<details>`/`<summary>`) so they work without JavaScript; a small script closes them on Escape and on outside click.

**Header (below 1024px)**

- `LogoMark` + wordmark (wordmark visible from 360px; hidden only below 360px) and a menu button.
- The menu opens a full-screen sheet with the same groups as large text, plus the "Get in touch" button. Native disclosure, Escape closes, focus returns to the trigger, background scroll locked.
- Header height: 64px mobile, 80px desktop. `scroll-padding-top` matches (about 96px).

**Footer**

- Dark ink-deep mast with the 3px marigold top border (existing).
- Brand block: logo mark (paper tone), "OneHRDesk", "Recruitment & Staffing Platform", social links.
- Link groups: Platform (5), Solutions (2), Company (About, Pricing, Updates, Contact).
- Contact details: email, phone, location.
- © year (existing).

**Every inner page**

- Breadcrumbs at the top (`Home / Platform / Deploy`), with `aria-current="page"` on the last item.
- A one-sentence definition under the H1.
- A **Next up** row at the bottom linking the next two or three relevant pages.
- Any page is at most two clicks from Home.

**Primary CTA wording:** "Get in touch" in the header, hero and CTA band, linking to `/contact/`.

### 7.3 Shared page skeleton

```
Header (sticky)
  Breadcrumbs (inner pages)
  Page hero: H1, one-sentence lede, thread rule
  Page sections...
  Next up
  CTA band (except Contact)
Footer
```

## 8. Homepage: concept and section sequence

The Home is the pitch. It must be short, visual and memorable, and it must hand each audience off to its own door.

| # | Scene | What you see | What it explains | Motion |
|---|---|---|---|---|
| 1 | Hero | Headline "Run your whole workforce from one login.", one-sentence lede, "Get in touch" + "Explore the platform", a marigold thread rule | What OneHRDesk is in one line | Thread rule scales in; rise stagger on headline, lede, buttons |
| 2 | Two doors | Two large links: **Staffing agencies** ("Hire, deploy, pay and bill from one thread.") and **Companies** ("Onboard, manage and pay your whole workforce.") | Which path is yours | Reveal with stagger; hover-gated underline and arrow shift |
| 3 | The thread | "One record, from requirement to margin." Pinned scroll story over the 8 stages with a stage word, one-sentence detail and a record card that updates | The product's core idea: a candidate becomes an employee, is deployed, marks attendance, is paid, is invoiced, becomes margin | Sticky panel; 8px rise on stage change; rail progress fills; dot fills |
| 4 | The rules | "The rules we never break." The 3 gates with lock icons, then the 3 facts | What the system refuses to let happen | Lock shackles close once in view |
| 5 | The platform | "Twelve modules, one login." Four family rows with module names (Recruit 3, Deploy 2, Pay & comply 2, Run & grow 5) | There are 12 modules in 4 families, one per page | Reveal; family row hover/focus highlights |
| 6 | Pricing | The two prices as one editorial statement: ₹10,000 a month for up to 50 employees on payroll, or ₹850 per employee per month; link to Pricing | The price model is simple | Reveal |
| 7 | CTA band | "See what it would do for your business." with "Get in touch" | The next step | Reveal |
| 8 | Footer | Full sitemap, social links, contact | Everything is reachable | None |

### 8.1 Hero (the opening)

- Full-width paper. The thread enters from the top edge, runs down the left gutter to a marigold dot beside the headline, then turns and runs horizontally under the headline and off to the right.
- H1: **"Run your whole workforce from one login."** (Fraunces, new display size token, roughly `clamp(3rem, 7vw, 5.5rem)`).
- Lede: "Hiring, onboarding, deployment, attendance, payroll, compliance and billing in one place, under your own brand." (proposed addition of "onboarding" to the current sentence, for the company audience).
- Actions: primary "Get in touch" (to `/contact/`), secondary "Explore the platform" (to `/platform/`).
- No other content on the first screen. Headline, sentence and actions are above the fold at 1280×800 and at 360×640.

### 8.2 Two doors

Two equal columns on desktop, stacked on mobile, separated by a hairline border, no card backgrounds:

```
For staffing agencies  →            For companies  →
Hire, deploy, pay and bill           Onboard, manage and pay
from one thread.                     your whole workforce.
```

Each links to its Solutions page.

### 8.3 The thread story (the signature)

- 8 stages: Requirement, Candidate, Employee, Deployed, Attendance, Payslip, Invoice, Margin.
- Desktop (900px and up): a horizontal rail of the 8 stages above the panel. Mobile: a vertical rail.
- As the page scrolls through 8 stage triggers, the active stage changes: stage word in Fraunces, one-sentence detail, and a record card with that stage's fields (real fields only):

| Stage | Record card fields |
|---|---|
| Requirement | Position · Skills · Experience · Budget · Fee agreed |
| Candidate | One central database · Duplicate protection · Clear ownership |
| Employee | HRMS ID created once · Joining date · KYC / BGV / Police verification |
| Deployed | Client · Site · Shift · Location validated |
| Attendance | Check-in · Check-out · Cycle 22 → 21 · HQ approval |
| Payslip | Gross · PF · ESIC · Professional tax · TDS · Gratuity · Net |
| Invoice | Placement fee or finalised attendance · GST-ready · Payment terms |
| Margin | True margin after statutory cost · Insurance · Receivables to payment |

- Controls: each stage in the rail is a button with `aria-pressed`; pressing one scrolls to that stage. The panel is `aria-live="polite"` (as the current ThreadDiagram is). Panel text changes use `rise-sm`.
- With JavaScript off: all 8 stages are rendered as a vertical list of stage name, detail and fields, as the current ThreadDiagram does.
- The section ends with "See the whole journey" linking to `/how-it-works/`.

### 8.4 The rules

The 3 gates as in `src/data/home.ts` (`gates`) plus `gateFacts`. Gate items use the existing lock icon in an ink circle with accent icon, as GateFlow does today.

### 8.5 The platform

Four family rows with index (01 to 04), family name, family line, module names in small type, and an arrow link to the family page.

### 8.6 Pricing preview

One statement with both prices, the three notes in small text, and a link "See pricing".

## 9. Page-by-page design direction

### 9.1 `/` Home

As in section 8.

### 9.2 `/platform/` Platform overview

- **H1:** "Twelve modules, one login."
- **Lede:** the existing site description or "Everything from the first client requirement to the margin on the invoice."
- **Sections:**
  1. The thread map: 8 stages, each tagged with its family (mapping in §9.3) and linking to that family's page.
  2. Four family rows (number, name, line, module list, link).
  3. "Why one login is enough": the 5 `differentiators` as a ruled list.
  4. A short gates teaser: the 3 gate titles, linking to `/how-it-works/#gates`.
  5. CTA band.
- **Interaction:** family rows expand their module list on hover, focus and click.

### 9.3 Family pages (shared template)

Route and H1: `/platform/recruit/` "Recruit.", `/platform/deploy/` "Deploy.", `/platform/pay-and-comply/` "Pay & comply.", `/platform/run-and-grow/` "Run & grow."

Sections, in order:

1. Breadcrumbs + page hero: family name, family line as the lede, and a small thread segment showing which stages this family owns.
2. Family signature visual (per family, below).
3. Module blocks, one per module, in the order of `moduleGroups` in `src/data/home.ts`, each with an anchor id:

| Family | Module | Anchor |
|---|---|---|
| Recruit | Clients & requirements | `#clients-requirements` |
| Recruit | Recruitment (ATS) | `#recruitment-ats` |
| Recruit | Placements & fees | `#placements-fees` |
| Deploy | Contract staffing | `#contract-staffing` |
| Deploy | Workforce HRMS | `#workforce-hrms` |
| Pay & comply | Payroll & compliance | `#payroll-compliance` |
| Pay & comply | Billing & receivables | `#billing-receivables` |
| Run & grow | Portals | `#portals` |
| Run & grow | Analytics & MIS | `#analytics-mis` |
| Run & grow | Attrition data | `#attrition-data` |
| Run & grow | Manpower budget | `#manpower-budget` |
| Run & grow | White-label & admin | `#white-label-admin` |

4. "Next family" link (Recruit → Deploy → Pay & comply → Run & grow → How it works).
5. CTA band.

**Module block anatomy (every module):**

```
[icon]  Module name                                        (anchor)
        What it does: the existing one-to-three-sentence detail from home.ts
        Inside: up to 4 short bullets from the product doc (confirmed only)
        Who uses it: role names from the 8 roles
        Rule: the gate this module enforces, where one applies
        [Illustrative interface mockup or diagram]  "Illustrative interface"
```

**Family signature visuals:**

- **Recruit:** three linked records (Requirement → Candidate → Placement), with a condensed pipeline strip and the submission-gate checklist.
- **Deploy:** the deployment record (employee, client, site, shift) with the onboarding document checklist and KYC/BGV/police chips, the 22 to 21 cycle, and the exit and F&F flow (exit record → exit checklist → F&F statement → 2-day SLA → escalation) inside the Workforce HRMS block.
- **Pay & comply:** the 22 to 21 cycle: daily check-in and check-out, agency submits, HQ HR verifies and approves, paysheet, client pays, salary released, GST invoice, margin. A quiet statutory row: PF, ESIC, Professional tax, TDS, Gratuity, Insurance, Minimum wages, 18% GST.
- **Run & grow:** a tabbed "command view" with five panels matching its five modules: Portals (phone mockup), Analytics & MIS (dashboard tabs), Attrition data (attrition panel), Manpower budget (month plan panel), White-label & admin (brand and access panel).

**Family mapping for the 8 thread stages (builder call, settled):**

| Family | Thread stages owned | Note |
|---|---|---|
| Recruit | 1 Requirement, 2 Candidate | |
| Deploy | 3 Employee, 4 Deployed, 5 Attendance | Workforce HRMS owns attendance, leave, shifts and the employee master |
| Pay & comply | 6 Payslip, 7 Invoice, 8 Margin | Billing & receivables owns margin reporting |
| Run & grow | None | Cross-cutting: the family wraps the whole thread (portals, MIS, attrition, manpower budget, white-label and admin). Its hero shows the full thread as a wrapping layer, labelled as such, not an empty segment. |

**Content per family** (from `src/data/home.ts` and the product docs):

- Recruit, "Find the role, the people and the fee." Modules 1 to 3 above.
- Deploy, "Put the right person on the right site." Modules 4 to 5.
- Pay & comply, "Payroll, statutory and the invoice." Modules 6 to 7.
- Run & grow, "Portals, insight, manpower planning and your own brand." Modules 8 to 12.

### 9.4 `/how-it-works/` How it works

- **H1:** "Follow one candidate."
- **Lede:** "From a client requirement to the margin on the invoice, in eight steps." (existing)
- **Sections:**
  1. The 8-step walkthrough (existing `walkthrough`: title, text, rule) with Previous/Next, numbered dots and "Step n of 8" counter. With JS off, all 8 steps are shown as a vertical list.
  2. `#gates` "The rules we never break." The 3 gates and 3 gate facts.
  3. "Built to be easy." The 6 `easyPoints`.
  4. "Who uses it." The 8 `roles` as an interactive role switcher: role buttons with icon, name, detail; selecting one shows its detail panel. With JS off or reduced motion, all roles are listed.
  5. CTA band.

### 9.5 `/solutions/staffing-agencies/` For staffing agencies

- **H1:** "For staffing agencies."
- **Lede (proposed):** "Hire, deploy, pay and bill from one login, under your own brand."
- **Sections:**
  1. **What you run here:** the four families with agency benefit lines (Recruit: find the role, the people and the fee. Deploy: put the right person on the right site and keep attendance clean. Pay & comply: payroll only from approved attendance, GST invoices, true margin. Run & grow: portals, MIS, attrition, manpower budget, your own brand).
  2. **The monthly cycle:** the 22 to 21 story as a visual, from daily punches to HQ approval, paysheet, client payment, salary, invoice and margin.
  3. **Built for your team:** Recruitment Team, Agency HR, HR – Head Office, Operations Team, Finance Team, Management / CHRO, each with its one-line job from `roles`.
  4. **What your clients and candidates see:** client portal (shortlists, feedback, schedule), candidate portal (status, interview, offer), employee self-service, under your own brand.
  5. **Why it is different and what you control:** the 5 differentiators, the 3 gates, and a short Controls list: records scoped to your organisation, role-based access, an immutable audit log, duplicate-proof candidate and employee records (sources: `src/data/contact.ts`, `src/data/home.ts`, FR-PLT-03, FR-PLT-04).
  6. **Price and next step:** pricing teaser, "Get in touch" CTA, cross-link to "For companies".

### 9.6 `/solutions/companies/` For companies

Equal depth and the same section count as the agencies page.

- **H1:** "For companies."
- **Lede (proposed):** "Hire, onboard, deploy, pay and manage your whole workforce from one login, under your own brand."
- **Sections:**
  1. **What you run here:** the same four families, with company benefit lines (Recruit: one candidate database, approvals and a standard feedback form. Deploy: onboard every employee once, verify documents and run attendance, leave, shifts and rosters across sites. Pay & comply: payroll from approved attendance, PF, ESIC, professional tax, TDS, gratuity, insurance, GST invoices and true margin. Run & grow: employee self-service, daily and month-end MIS, attrition, manpower budget, white-label).
  2. **The employee lifecycle:** Hire → Offer → Onboard and verify → Deploy (client/department, site, shift) → Attendance 22 → 21 → Payroll and payslip → Reports → Exit and F&F.
  3. **Built for your team:** HR – Head Office, Recruitment Team, Operations Team, Finance Team, Management / CHRO, Deployed Employee, each with its one-line job from the 8 `roles` (no separate Admin role: the 8-role list is fixed, and the tenant administrator duties sit with HR – Head Office and Management / CHRO in the product docs' role model).
  4. **What your employees see:** the mobile-first employee portal (web app, no download): check-in and check-out, leave, payslips, attendance history, personal details.
  5. **Why it is different and what you control:** the 5 differentiators, the 3 gates, and the same Controls list as the agencies page (records scoped to your organisation, role-based access, immutable audit log, duplicate-proof records).
  6. **Price and next step:** pricing teaser, "Get in touch" CTA, cross-link to "For staffing agencies".

### 9.7 `/pricing/` Pricing

- **H1:** "Pricing."
- **Lede:** "Two ways to pay. Every module included."
- **Sections:** the two plan cards (Flat ₹10,000 per month, up to 50 employees on payroll; Per employee ₹850 per employee, per month), the 3 notes (18% GST, 14-day free trial, annual discount), the pricing FAQ ("How is OneHRDesk priced?" and its answer from `src/data/contact.ts`), a link to `/contact/#faq`, and the CTA band.

### 9.8 `/about/` About us

- **H1:** "The operating system for recruitment & staffing agencies." (existing)
- **Lede:** "One login, one database, one bill." (existing)
- **Sections:**
  1. Hero.
  2. Dark quote band: the existing quote.
  3. "One record, CV to margin." Led by the existing paragraph, then the 4 pillars as a connected thread list.
  4. "The rules we build by." The 4 principles with icons.
  5. "From prototype to scale." The 7 roadmap steps as a numbered timeline.
  6. "What it will never be." The 6 never items as a ruled list.
  7. CTA band.
- **Trust content on About** stays inside the existing pillars and principles ("White-label", "India-first", "Audit everything that moves money or attendance", "Duplicate-proof by design"), with the same facts as the Controls list on the two Solutions pages. No new About section.

### 9.9 `/contact/` Contact

- **H1:** "Let's talk." Lede: "Questions, a demo, or a partnership? Send us a message."
- **Sections:** the demo contact form and the contact details card (unchanged behaviour), then the FAQ "Questions we hear often" (7 items from `src/data/contact.ts`).

### 9.10 `/updates/` Updates

- **H1:** "Updates." **Lede:** "New in OneHRDesk: eight additions. Open any note for the detail."
- **Sections:** the 8 `whatsNew` notes as native `<details>`, then the CTA band.

### 9.11 `/404`

- **H1:** "This thread ends here."
- One line of text, links to Home, Platform and Contact.

## 10. How the two audiences move

| | Staffing agency | Company |
|---|---|---|
| First stop from Home | "Staffing agencies" door → `/solutions/staffing-agencies/` | "Companies" door → `/solutions/companies/` |
| Pitch | Run the whole staffing business: clients and requirements, ATS, placements, contract staffing, payroll, compliance, billing, margin | Hire, onboard, deploy, pay and manage the whole workforce: employee records, documents and verification, site/shift deployment, attendance and leave, payroll and compliance, employee portal, MIS |
| Core platform pages | Recruit, Deploy, Pay & comply, Run & grow | Deploy, Pay & comply, Run & grow, plus Recruit where they review candidates |
| Roles highlighted | Recruitment Team, Agency HR, HR – Head Office, Operations Team, Finance Team, Management / CHRO | HR – Head Office, Recruitment Team, Operations Team, Finance Team, Management / CHRO, Deployed Employee |
| Proof | The 22 to 21 cycle, gates, true margin after statutory cost, white-label, India-first statutory set | Mobile-first employee self-service, one employee record, role-scoped access and audit log, one dashboard for leadership |
| Shared | Pricing, How it works, About, Contact, the same 12 modules and gates | Same |

Example paths:

- Agency: Home → For staffing agencies → Platform → Recruit / Deploy / Pay & comply / Run & grow → How it works → Pricing → Contact.
- Company: Home → For companies → Platform → Deploy / Pay & comply / Run & grow → How it works → Pricing → Contact.
- Manual reader: Home → Platform → family pages → How it works.
- Quick evaluator: Home → Pricing → Contact.

## 11. How modules and workflows are presented

- **Family page template:** hero with thread segment → family visual → module blocks → next family → CTA.
- **Module blocks** show the existing detail, up to four confirmed "Inside" bullets, the roles that use it, the rule it enforces where applicable, and an illustrative visual.
- **Workflows** are shown as visuals, not paragraphs: the thread (section 8.3), follow one candidate (section 9.4), the gates, the 22 to 21 cycle, the deployment sequence and the candidate pipeline (section 6).
- **Illustrative mockups** are labelled "Illustrative interface" in small text near the mockup. No mockup uses invented names, counts, salaries or dates; fields are labels and confirmed phrases.
- **Depth control:** platform pages may carry real detail (they are the manual). Home, Solutions and How it works carry one idea per screen.

## 12. Visual language

### 12.1 Colour roles (existing tokens only)

| Role | Token |
|---|---|
| Canvas | `--paper` |
| Headlines, dark bands | `--ink`, `--ink-deep` |
| Thread, active states, highlights | `--accent`, `--accent-strong` hover, `--accent-soft` tint |
| Icons, secondary labels, connectors | `--teal`, `--teal-soft` |
| Alternating bands | `--mist`, `--sand` |
| Panels that lift | `--surface` |
| Body text, secondary text | `--text`, `--muted` |
| Rules | `--border` |
| Form validation | `--success`, `--warning`, `--danger` |

On mist, sand and accent-soft surfaces, text uses `--ink` or `--text` (not `--muted`).

### 12.2 Typography

- Display: Fraunces, weights 500 to 600, `letter-spacing: -0.02em`, `font-variation-settings: 'SOFT' 50, 'WONK' 1`.
- Add one display token for the Home hero and page titles (working name `--text-display`, roughly `clamp(3rem, 7vw, 5.5rem)`), keeping the existing scale.
- Body: Public Sans 1rem, line-height 1.65; lede `--text-lg`; labels `--text-sm`.
- Prices, 22 → 21, counts: `font-variant-numeric: tabular-nums`.

### 12.3 Layout and rhythm

- Container 1200px, gutter `clamp(20px, 5vw, 48px)`, section padding `clamp(48px, 6vw, 80px)` and up to about 120px on hero-level bands.
- Full-width colour bands alternate paper, mist, sand and ink.
- Asymmetric 5/7 and 7/5 desktop grids; oversized stage words; hairline rules; generous whitespace.
- No repeated card grids, no icon-in-circle badge rows, no eyebrow labels, no gradients.
- One radius per nesting level (`--radius-sm` 8px, `--radius-md` 16px, `--radius-pill` 999px).
- `overflow-x: clip` on `html` and `body` (existing).
- `img, svg { max-width: 100% }` (existing); display headings get `overflow-wrap: break-word; min-width: 0` (existing).

### 12.4 Component inventory

- **Existing, kept and restyled:** `BaseLayout`, `Header`, `Footer`, `CtaBand`, `SectionHeader`, `Icon`, `LogoMark`, `FaqList`, `ContactForm`.
- **Evolved:** `ThreadDiagram` → Thread Story; `ModuleGroups` → family rows and module blocks; `GateFlow` → gate locks; `RoleGrid` → role switcher; `Walkthrough` → walkthrough stepper; `PricingCards` → price lockup; `WhatsNewList` → update list.
- **New:** `PageHero`, `Breadcrumbs`, `NextUp`, `RecordCard`, `CycleDial`, `FamilyVisual` (four variants), `MobileNav`, `ThreadRule` (the marigold line with the dot), `StatLockup`.
- **Icons:** the existing inline SVG map at 1.75 stroke width, plus only what is needed (menu, close, chevron, arrow).

### 12.5 Signature elements

1. The thread rule: a 2px marigold line with a dot, under every page title and connecting stages.
2. The top scroll thread (existing `.scroll-thread`).
3. The record card: the same candidate's record evolving from Requirement to Margin.
4. The 22 → 21 cycle dial.
5. The gate locks.
6. Family index rows with oversized family names.

## 13. Motion and interaction

All motion uses `transform` and `opacity` only, the existing tokens (`--dur-micro` 120ms, `--dur-short` 200ms, `--dur-long` 280ms, `--dur-reveal` 700ms, `--ease`, `--ease-in-out`), and switches off under `prefers-reduced-motion: reduce`.

| Moment | What animates | What it explains | Fallback |
|---|---|---|---|
| Page change | Logo mark persists (`transition:name`), content fades with a small vertical offset, thread rule sweeps | Continuity: still on one thread | Reduced motion: instant |
| Hero | Rise stagger on headline, lede, buttons; thread rule scales in | The thread starts here | Visible by default |
| Scroll reveals | `[data-reveal]` fade and 20px rise with `--i` stagger (existing) | Reading rhythm | Reduced motion: shown at once |
| Thread story | Stage word and detail swap with `rise-sm`; rail progress scales; active dot fills | One record through 8 stages | JS off: all 8 stages as a list |
| Gate locks | Lock shackles close once in view | These steps are enforced | Static locks |
| 22 → 21 cycle | Ring/dot advances; stage labels swap | The monthly cycle and HQ approval | Static labelled diagram |
| Role switcher | Panel text swaps with `rise-sm`; `aria-current` moves | Who does what | All roles listed |
| Walkthrough | Step swap with `rise-sm`; dots and counter update | One candidate's journey | JS off: all 8 steps |
| Details and FAQs | Existing plus/minus marker, `rise-sm` on open | Native and accessible | Native |
| Micro-interactions | Nav underline, logo rotate on hover (hover-gated), button lift 1px, focus rings | Feedback | Not needed |

Rules: no `transition: all`; never animate `width`, `height`, `top` or `left`; hover-only effects inside `@media (hover: hover) and (pointer: fine)`; no motion library; no scroll hijacking (native scroll always).

## 14. Mobile and accessibility

**Mobile first**

- Breakpoints: base 360px, then 560px, 720px, 900px, 1024px, 1280px.
- No horizontal scroll at 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920px.
- Touch targets at least 44px; no hover-only content or controls.
- Header 64px tall on mobile with the menu sheet; `scroll-padding-top` about 96px.
- Hero uses `svh` units with a `vh` fallback; headline, sentence and actions visible at 360×640.
- The thread story uses a vertical rail and stacked panel on mobile; the walkthrough and role switcher work with taps only.
- Mobile menu: native disclosure, closes on Escape and on link click, locks background scroll, returns focus to the menu button.
- Body text never below 16px; display type uses `clamp()`.

**Accessibility**

- Skip link (existing), semantic landmarks, exactly one H1 per page, ordered H2/H3.
- All interactive widgets are real `<button>`/`<a>`/`<details>`; `aria-pressed` for thread stages, `aria-current` for nav, dots and roles, `aria-live="polite"` on the thread panel, `aria-expanded` only where custom disclosure is used.
- Visible `:focus-visible` ring: `--ink` on light surfaces, `--accent` on dark surfaces (existing).
- Dropdown and mobile menu keyboard operable, Escape closes, no focus traps except the open mobile sheet.
- Reduced motion: all animation and transitions disabled, all content visible.
- JavaScript off: all content visible; thread and walkthrough fall back to lists; details/FAQ native; form uses native validation.
- Contrast: existing token combinations only; `--muted` never on tinted bands; `--accent` never used for body text on paper.
- No motion-triggered zoom or parallax.

**Test matrix**

- Widths: 320, 360, 375, 768, 1024, 1280, 1440, 1920.
- States: JS on, JS off, `prefers-reduced-motion: reduce`, keyboard only.
- All 14 routes, plus in-page anchors and base-path links.

## 15. Technical plan

### 15.1 Unchanged

- `astro.config.mjs`: `site: 'https://laxmikhilnani20.github.io'`, `base: '/recruitment-staffing-website'`, `output: 'static'`, `build: { format: 'directory' }`.
- `.github/workflows/deploy.yml` (withastro/action@v6, actions/deploy-pages@v5).
- `package.json` scripts `dev`, `build`, `preview`; Astro `^7.5.3`; no new runtime dependencies.
- `src/data/site.ts` contact placeholders and `withBase()`.
- `src/components/ContactForm.astro` behaviour, ids, strings.
- Existing token names and values in `src/styles/global.css`.

### 15.2 Routes to create or keep

```
src/pages/index.astro
src/pages/platform/index.astro
src/pages/platform/recruit.astro
src/pages/platform/deploy.astro
src/pages/platform/pay-and-comply.astro
src/pages/platform/run-and-grow.astro
src/pages/how-it-works.astro
src/pages/solutions/staffing-agencies.astro
src/pages/solutions/companies.astro
src/pages/pricing.astro
src/pages/about.astro
src/pages/contact.astro
src/pages/updates.astro
src/pages/404.astro
src/pages/sitemap.xml.ts
```

`sitemap.xml.ts` is a static endpoint that builds the URL list from `Astro.site` plus the base path, so no dependency is needed.

### 15.3 Data

- `src/data/site.ts`: brand, description, nav with children (Platform and Solutions), contact, social.
- `src/data/home.ts`: thread (add the record card fields per stage and the family mapping), moduleGroups, gates, gateFacts, easyPoints, roles, walkthrough, whatsNew, differentiators.
- `src/data/platform.ts` (new): family slug, name, tone, line, anchor ids, per-module "Inside" bullets, roles,
  and visual key.
- `src/data/solutions.ts` (new): the content differences for the two Solutions pages.
- `src/data/about.ts`, `src/data/contact.ts`, `src/data/pricing.ts`: existing content.

### 15.4 Components

- Layout and chrome: `BaseLayout.astro` (per-page Open Graph tags, canonical, title rule), `Header.astro` (dropdowns, mobile sheet), `Footer.astro` (sitemap groups), `MobileNav.astro`, `PageHero.astro`, `Breadcrumbs.astro`, `NextUp.astro`, `CtaBand.astro`, `SectionHeader.astro`.
- Home: `ThreadStory.astro`, `RecordCard.astro`, `GateLocks.astro`, `FamilyRows.astro`.
- Platform: `ModuleBlock.astro`, `FamilyVisual.astro` (Recruit, Deploy, PayComply, RunGrow), `CycleDial.astro`, `ThreadMap.astro`.
- How it works: `Walkthrough.astro`, `RoleSwitcher.astro`.
- Shared: `Icon.astro`, `LogoMark.astro`, `PricingCards.astro`, `FaqList.astro`, `ContactForm.astro`, `UpdateList.astro`.

### 15.5 Scripts

- `BaseLayout` inline head script keeps the `js` class and the 2.5s safety timeout (existing).
- `ThreadStory`: IntersectionObserver on 8 stage triggers; updates stage button states, stage word, detail and record card; clicking a stage scrolls to its trigger; initialises on `astro:page-load` and guards with `data-ready`.
- `Walkthrough`: existing previous/next/dots logic, initialises on `astro:page-load` with `data-ready`.
- `RoleSwitcher`: button list plus one live panel; `aria-current`; `rise-sm` on swap.
- `FamilyVisual` Run & grow tabs and ContactForm use the same `astro:page-load` pattern (`ContactForm` keeps `data-astro-rerun`).
- `Header`: close dropdowns on Escape and outside click; mobile sheet behaviour.

### 15.6 SEO and metadata

- Per page: unique `<title>` (Home `OneHRDesk | Recruitment & Staffing Platform`; others `<Page> | OneHRDesk`), meta description, canonical (existing), Open Graph title/description/type/url, Twitter card summary.
- `sitemap.xml` generated from the route list.
- `public/robots.txt` stays as is.
- Semantic headings, descriptive link text.

### 15.7 Verification

- `npm run build` prints `Complete!`.
- New `npm run verify` (`scripts/verify.mjs`, zero dependencies) checks:
  - every route exists in `dist/` (including `dist/404.html`);
  - page titles;
  - 12 module blocks across the four family pages;
  - the pricing strings on `/pricing/` and the Home preview;
  - the contact form ids and error strings in `dist/contact/index.html`;
  - every internal `href` starts with `/recruitment-staffing-website/` and resolves to a file in `dist/`;
  - no `transition: all`, no `var(--dur)`, no hardcoded `animation: rise [0-9]`, no literal hex colours outside `global.css`, no `mouseenter` in the thread story.
- Browser checks at the test matrix widths: no horizontal scroll, no console errors, JS off, reduced motion, keyboard pass, fake contact form still validates with the exact strings.
- GitHub Pages build path works (`/recruitment-staffing-website/` prefix on nav, assets, favicon, breadcrumbs).

### 15.8 Build order

1. **Foundation:** `--text-display` token, `BaseLayout` meta, `Header` dropdowns and mobile sheet, `Footer` sitemap, `PageHero`, `Breadcrumbs`, `NextUp`, `404`, `sitemap.xml.ts`, `scripts/verify.mjs`.
2. **Home:** hero, two doors, Thread Story (with record cards), gate locks, family rows, pricing preview, CTA.
3. **Platform hub and four family pages:** thread map, family rows, module blocks with "Inside" bullets and illustrative visuals, family visuals.
4. **How it works:** walkthrough, gates, easy points, role switcher.
5. **Solutions pages:** staffing agencies and companies, symmetrical depth.
6. **Pricing, About, Contact, Updates.**
7. **Motion, SEO, accessibility and responsive sweep;** update `README.md` with the new site map and data locations.

## 16. Left to the builder

Exact pixel values for spacing and sizes not named above, component internal markup, CSS class names, and small copy joins are the builder's calls, as long as they respect the tokens, the accessibility rules and the content-truth rules in section 6.

## 17. Calls made after the builder check (for the owner to check while reading)

1. **No separate Admin role.** The role list stays the 8 `roles` in `src/data/home.ts`. The Companies page highlights 6 of them (HR – Head Office, Recruitment Team, Operations Team, Finance Team, Management / CHRO, Deployed Employee); the Agencies page highlights 6 (the same list with Agency HR in place of Deployed Employee).
2. **Trust content** lives in the "Why it is different and what you control" section of both Solutions pages (records scoped to your organisation, role-based access, immutable audit log, duplicate-proof records) and in the existing About pillars and principles. No new Trust page and no new About section.
3. **Family mapping of the 8 thread stages:** Recruit owns stages 1 to 2, Deploy owns 3 to 5, Pay & comply owns 6 to 8, Run & grow is cross-cutting and owns none (§9.3).
4. **Exit and F&F** is visualised inside the Workforce HRMS module block on `/platform/deploy/` and appears as a lifecycle step on the Companies page.

## 18. Approval checklist

1. Home headline **"Run your whole workforce from one login."** (confirmed by the owner).
2. The 13-page sitemap plus 404 (confirmed by the owner).
3. Proposed copy tweaks (owner's decision; defaults if no answer: apply the first four as written and keep "For staffing agencies." as the agencies page H1 with the original line as the opening statement of its first section):
   - Home lede: add "onboarding" ("Hiring, onboarding, deployment, attendance, payroll, compliance and billing in one place, under your own brand.").
   - CTA band heading: "See what it would do for your business." instead of "See what it would do for your agency."
   - Contact FAQ: "your agency" becomes "your organisation".
   - Updates intro: "New in OneHRDesk." instead of "Eight additions from the next version."
   - Agencies page hero: keep the original line "Run your whole staffing business from one login." as the opening statement (not as an eyebrow label).
4. After the owner's approval: write the implementation plan, then build in the order of section 15.8.
