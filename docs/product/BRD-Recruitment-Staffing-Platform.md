# Business Requirements Document
## All-in-One Recruitment, Staffing & Workforce Platform (working title: TBD)

| Field | Value |
|---|---|
| Document type | Business Requirements Document (BRD) |
| Version | 0.5 — Draft for review |
| Date | 11 November 2026 |
| Author | Product / Business Analysis |
| Prepared for | Founder, recruitment agency (product owner) |
| Status | Draft — pending answers to Section 17 |
| Reviewers | Founder, development partner, legal/tax advisor |
| Related documents | Prototype screen list (to follow), Technical Architecture Document (to follow) |

### Change log

| Version | Date | Change | Author |
|---|---|---|---|
| 0.5 | 11 Nov 2026 | Section 17 replaced with 25 discovery questions about how the business runs, not a sign-off checklist. Removed budget, team, launch, support, pricing and market-scope questions. | — |
| 0.4 | 11 Nov 2026 | Open questions rewritten for the full platform: 75 questions grouped by module across all six phases, not Phase 1 only. Added questions for CRM, contract staffing, workforce HRMS, payroll and statutory compliance, billing, portals, analytics, performance, integrations, migration, SaaS pricing, legal and delivery. | — |
| 0.3 | 11 Nov 2026 | Repositioned as an all-in-one platform. Full module map added (CRM, ATS, placement, contract staffing, workforce HRMS, payroll and compliance, billing, portals, analytics, performance, helpdesk). Phases restructured to six; effort revised to 84-102 person-months. | — |
| 0.2 | 11 Nov 2026 | Contract staffing payroll, PF, ESI, insurance and statutory obligations confirmed as the agency's responsibility. Added statutory and insurance requirements, entities and risks. Section 17.1 reduced to the one open positioning question. | — |
| 0.1 | 10 Nov 2026 | First draft, based on founder's feature list and Zoho Recruit / Randstad / Quess benchmarking | — |

### How to read this document

- Sections 1-7 explain **why** the product exists and **who** it is for. A non-technical reader can stop after Section 7.
- Section 8 is the requirement catalogue. Every requirement has an ID (`FR-xxx`) and a priority. Developers should build from this section.
- Section 9 is the data model, Section 10 the workflows. These two sections are what a developer or agency will actually quote against.
- Section 11 defines every report with its exact columns, so there is no ambiguity later.
- Section 17 lists the questions to answer before building, grouped by how the business runs. **This document is not final until Section 17 is mostly answered.**

### Priority definitions (MoSCoW)

| Priority | Meaning |
|---|---|
| **M** — Must | Without this, the product cannot launch. Missing it blocks the release. |
| **S** — Should | Important, workaround exists. Include if schedule allows. |
| **C** — Could | Nice to have. Deferred if pressure on timeline. |
| **W** — Won't | Explicitly out of scope for the stated phase. Recorded so nobody assumes it exists. |

---

## 1. Executive summary

The founder runs a recruitment and staffing business and intends to build the software platform that runs it, then sell that platform to other recruitment and staffing agencies as a subscription product. The founder's own agency is tenant #1 and the design partner; every requirement in this document is judged against one question: **would another 10-50 recruiter agency pay a monthly subscription for this?**

The product is **all in one**: a single platform that replaces the five or six tools an agency stitches together today — spreadsheets, WhatsApp, email, an ATS, an HRMS, a payroll tool and an accounting tool.

1. **An Applicant Tracking System (ATS)** — jobs, candidates, resume parsing, pipeline, interviews, offers, placements.
2. **A client and revenue CRM** — client agreements, fee structures, submittals, client feedback, revenue per client.
3. **Staffing operations** — contract staffing, bill rates, timesheets, client invoices, gross margin and deployment.
4. **Workforce HRMS** — employee records, onboarding, documents, attendance, leave, shifts and self-service for every deployed person.
5. **Payroll and compliance** — PF, ESI, professional tax, TDS, gratuity, group insurance, payslips and statutory remittances.
6. **Billing and analytics** — invoices, receivables, expenses, margin, dashboards and reports.

The thread running through all six is continuity: a candidate becomes an employee, becomes a deployed resource, becomes a payroll line, becomes an invoice line, becomes a margin number, with no re-entry at any step.

Existing tools solve pieces of this. Zoho Recruit is a strong ATS but stops at the placement; it does not run a contract staffing book. Zoho People is an HRMS for a company's own employees and knows nothing about candidates or clients. Zoho has every module, but sells them as separate products with separate data, so the thread breaks at every boundary. Randstad and Quess are operating businesses, not software, but they define the operational standard the software must support: permanent placement fees *and* a deployed contract workforce, with margins, timesheets, payroll, insurance and compliance. Randstad and Quess are operating businesses, not software, but they define the operational standard the software must support: permanent placement fees *and* deployed contract workforce with margins, timesheets, invoicing and compliance.

The product's defensible position is the combination: **ATS + agency revenue, in one place, white-labelled to each agency's own brand.** Each tenant's clients and candidates must see the tenant's logo, colours and domain. The founder's brand must never appear.

The build is phased. Phase 0 is a clickable prototype to validate the workflow with real clients and real recruiters. Phase 1 is a multi-tenant MVP covering the ATS and permanent placement revenue. Contract staffing is Phase 3 and is deliberately excluded from the MVP: it is roughly as much engineering as everything before it.

### 1.1 Product vision statement

> A recruitment agency should be able to run its entire business — sourcing, clients, pipeline, interviews, offers, placements, timesheets, invoices and margin — from one login, under its own brand, without a spreadsheet in sight.
---

## 2. Problem statement

### 2.1 The problem for the founder's own agency

Recruitment agencies at the 5-50 recruiter scale typically run on a patchwork:

- **Candidate data** lives in Excel files, Naukri/LinkedIn saved searches, personal WhatsApp chats and recruiter memory. When a recruiter leaves, their pipeline leaves with them.
- **Client requirements** arrive as WhatsApp messages and email threads. There is no single record of what was promised, at what fee, with what replacement guarantee.
- **Pipeline status** is asked for verbally in a morning stand-up. Nobody can answer "how many candidates did we submit to Client X this month" without an hour of digging.
- **Interview scheduling** is a manual email chain between recruiter, candidate and client coordinator. No-shows are discovered at the interview time.
- **Revenue** is tracked by the accountant in Tally, months after the placement. The agency cannot see pipeline value, ageing receivables, or which client is actually profitable.
- **Reports** the founder actually needs — placements per client, time to hire, revenue per recruiter, offer-to-join ratio — require manual consolidation and are usually stale or wrong.

### 2.2 The problem for the target customer (other agencies)

Every agency above 5 recruiters has the same gap, and the market splits it in an unsatisfying way:

- **ATS-only tools** (Zoho Recruit, Recruiterflow, Manatal) track candidates and pipeline, but not agency economics. They cannot tell you gross margin per client or bill a timesheet.
- **HRMS tools** (Zoho People, Keka, greytHR) manage employees, not candidates or clients. Wrong product entirely for a recruitment agency.
- **Even Zoho, which has every module, sells them separately.** Recruit, People, Payroll, Books and Sign are five products with five data stores. Nothing carries a candidate through to payroll without an export. An agency ends up integrating four systems and still cannot answer "what does this client actually cost me".
- **Enterprise staffing platforms** (Bullhorn, JobDiva) are priced and configured for 100+ recruiter firms, with implementation cycles measured in months.
- **Accounting tools** (Tally, Zoho Books) invoice but know nothing about candidates, jobs or pipeline.

The result: agencies under 50 recruiters run the business on spreadsheets, and the spreadsheet is the single point of failure.

### 2.3 Why now

- Recruitment agencies in India are digitising rapidly post-COVID, and clients now expect portal-based shortlists and feedback rather than email attachments.
- White-label SaaS expectations are set by products like Shopify and Zoho: an agency owner now expects to put their own brand on the client-facing surface.
- AI-assisted resume parsing and candidate matching has become cheap enough to include in a sub-$50/seat product, and expensive enough to be a genuine differentiator against spreadsheet-based competitors.

---

## 3. Current process (as-is)

Documenting the current state is a prerequisite, not a formality: the MVP must replace this workflow completely, or the agency will keep the spreadsheet alive in parallel and the product will fail adoption.

| Step | Today | Pain |
|---|---|---|
| 1. Client gives a requirement | WhatsApp message, phone call, or email with a JD attached | Requirement details are lost or misremembered; no record of agreed fee |
| 2. Recruiter sources candidates | Naukri / LinkedIn search, personal network, referrals | Sourcing history is not recorded; duplicate candidates submitted to two clients |
| 3. Resume collection | Downloaded to laptop, renamed inconsistently, forwarded on WhatsApp | No central resume store; versions confused; candidate consent not recorded |
| 4. Screening | Phone call, notes in a notebook or personal Excel | Screening outcome not visible to anyone else |
| 5. Submittal to client | Email with resumes attached, or WhatsApp | No tracking of what was sent, when, or whether the client opened it |
| 6. Client feedback | Email reply, often lost in the thread | No structured rejection reason, so the same mistake repeats |
| 7. Interview scheduling | Email chain between recruiter, candidate, client | No-shows, double bookings, no calendar record |
| 8. Offer | Verbal, then PDF on email | No approval trail, no e-sign, no record of offer date vs joining date |
| 9. Joining | Candidate joins, recruiter tells accounts | Placement fee invoice raised late; guarantee period not tracked |
| 10. Contract staffing | Timesheet on WhatsApp or Excel, invoice in Tally | Margin unknown until the accountant reports; payroll runs separately |
| 11. Reporting | Manual Excel consolidation at month end | Stale, error-prone, no forward-looking pipeline view |

### 3.1 Root causes

1. **No single system of record** for candidate, client, job and placement.
2. **Communication channels are not connected to records** — WhatsApp and email carry the business, but nothing is captured.
3. **Revenue logic is decoupled from delivery** — the fee agreed at requirement stage is not the fee invoiced at placement stage.
4. **No shared definitions** — "submitted", "shortlisted" and "interviewed" mean different things to different recruiters.

### 3.2 Design principle that follows

Every requirement in Section 8 should be traceable to one of these four root causes. If a feature does not fix one of them, it belongs in a later phase.

---

## 4. Goals and success metrics

### 4.1 Business goals

| ID | Goal | Measure | Target |
|---|---|---|---|
| BG-1 | Replace spreadsheets entirely in the founder's agency | % of placements recorded in product | 100% within 60 days of MVP |
| BG-2 | Prove willingness to pay before scaling the build | Signed pilot agencies | 3 pilots by end of Phase 1 |
| BG-3 | Make agency economics visible | Time to answer "revenue this month by client" | Under 10 seconds, self-serve |
| BG-4 | Reduce recruiter admin time | Hours per week on manual reporting and coordination | 40% reduction |
| BG-5 | Protect against recruiter attrition | % of candidate pipeline retained when a recruiter leaves | 100% (system-owned, not personal) |

### 4.2 Product and operational KPIs

These are the metrics the product itself must be able to report, because they are the metrics agencies are judged on:

| KPI | Definition | Target for founder's agency |
|---|---|---|
| Time to hire | Requirement approved → candidate joined | Reduce by 25% |
| Time to fill | Requirement approved → offer accepted | Reduce by 25% |
| Submittal-to-interview ratio | Interviews scheduled ÷ candidates submitted | Improve 15% |
| Interview-to-offer ratio | Offers released ÷ interviews completed | Improve 10% |
| Offer-to-join ratio | Candidates joined ÷ offers accepted | Above 90% |
| Submission per recruiter per week | Candidates submitted ÷ active recruiters | Establish baseline, then +20% |
| Placement per recruiter per month | Placements ÷ active recruiters | Establish baseline |
| Revenue per client | Invoiced revenue per client per quarter | Visibility, no target in year 1 |
| Gross margin per contract placement | (Bill rate − pay rate) ÷ bill rate | Visibility, no target in year 1 |
| Receivable ageing | Invoices unpaid beyond agreed terms | Under 10% of revenue past 60 days |
| Statutory remittance on time | PF, ESI and professional tax remitted by the due date | 100% |
| Insurance coverage | Deployed contract candidates with active group medical and accident cover | 100% |
| Requirement ageing | Open requirements unfilled beyond SLA | Under 20% beyond 30 days |

### 4.3 What the product is

The product is an **all-in-one platform**: one login, one database, one bill, covering the entire operating life of a staffing business.

- Recruitment: clients, jobs, candidates, pipeline, interviews, offers.
- Deployment: contracts, rate cards, timesheets, client sites.
- Workforce: employee records, onboarding, documents, attendance, leave, shifts.
- Money: payroll, PF, ESI, professional tax, TDS, gratuity, insurance, invoices, receivables, margin.
- Insight: dashboards, reports, compliance alerts.

The single thread that ties it together is that **a candidate becomes an employee becomes a deployed resource becomes a payroll line becomes an invoice line becomes a margin number**, without anyone re-entering data.

### 4.4 What it is not, even at full scope

Every module in the map is in the product. These are the only permanent exclusions, because each one is a different business with its own regulation or hardware:

- Not a job board. It integrates with Naukri, LinkedIn and Indeed.
- Not an accounting ledger or statutory filing engine. It produces invoice and payroll data and tracks challans; filing stays with the accountant.
- Not a background verification, assessment or video interview provider. Integrations only.
- Not a payment processor or lender. Gateway integration only.

---

## 5. Users, roles and personas

### 5.1 Roles

The product is multi-tenant. Every user belongs to exactly one tenant (an agency), with an optional cross-tenant platform-admin role reserved for the founder's own operations team.

| Role | Scope | Core permissions |
|---|---|---|
| **Platform Admin** | Cross-tenant (founder's team only) | Create/suspend tenants, view usage, impersonate for support, manage plans. Never sees tenant candidate PII without explicit consent. |
| **Tenant Owner** | One tenant | Everything within tenant: users, branding, plans, billing, all data, exports, delete tenant |
| **Agency Admin** | One tenant | Manage users and roles, clients, jobs, all reports. Cannot change plan or delete tenant. |
| **Recruiter** | One tenant, optionally restricted to assigned clients | Own jobs, own candidates, own pipeline. Sees other recruiters' records only if tenant setting allows. |
| **Sourcing / Researcher** | One tenant | Add and screen candidates, cannot submit to client or release offers |
| **Client Manager / Account Manager** | One tenant, assigned clients | Manage client relationship, agreements, rates, client feedback. Read pipeline for their clients. |
| **Finance** | One tenant | Placements, invoices, payments, margin reports, payroll runs and statutory remittances. Read-only on candidate pipeline. |
| **Client User** | One client of one tenant, via portal | See shortlists and candidate profiles shared with them, give feedback, view interview schedule, approve offers if configured |
| **Candidate** | Themselves, via portal | View/update own profile, upload resume, see interview schedule, accept/decline offer, upload documents |
| **Deployed Employee** (Phase 4) | Themselves, via self-service | Payslips, attendance, leave balance, documents, profile updates, reimbursement claims |
| **HR / Payroll Admin** (Phase 4) | One tenant | Employee records, onboarding, attendance, leave, payroll inputs, statutory documents |
| **Vendor / Sub-vendor** (Phase 3) | One tenant, assigned requirements | Submit candidates against requirements, see status of their submittals |

### 5.2 Personas

**P1 — The Founder / Agency Owner (primary buyer)**
Runs a 25-recruiter agency. Cares about revenue per client, margin, recruiter productivity, and whether the business can run without them in the room. Buys on: does this show me my business in one screen, and can I put my logo on it for my clients. Rejects on: per-seat price too high, implementation too slow, data lock-in.

**P2 — The Senior Recruiter (primary daily user)**
Works 15 open requirements at once. Lives in search, pipeline and WhatsApp. Cares about speed: find candidate, upload resume, submit, schedule interview, in under two minutes. Rejects on: too many clicks, mandatory fields, slow resume upload.

**P3 — The Client HR Manager (portal user, not a buyer)**
Receives 8 shortlists a week from 3 agencies. Wants one place to review profiles and give feedback. Will not adopt a portal that requires a new password and a training session. This persona decides whether the agency's client renews, which decides whether the agency renews the subscription.

**P4 — The Candidate (portal user)**
Wants to know where their application stands and what the interview details are. Will use WhatsApp if offered. Consent and data privacy matter here.

**P5 — The Finance / Accounts person**
Wants invoices out on time and ageing under control. Cares about GST correctness, payment terms, and whether the placement fee matches the signed agreement.

**P6 — The Deployed Employee (Phase 4)**
Works at a client site on the agency's payroll. Wants the salary to arrive on time and correctly, the payslip to be accessible, leave to be approved without a phone call, and PF/ESI to actually be deposited. Will call HR for every one of these if the portal does not answer them, which is the workload the HRMS module exists to remove.

**P7 — The HR / Payroll Admin (Phase 4)**
Runs payroll for 300 deployed people across 20 client sites. Cares about one thing above all: no errors, no missed statutory deadline, no labour inspection finding. Judges the product on whether attendance, leave, overtime and statutory deductions arrive in the payroll run without manual reconciliation.

### 5.3 Role-permission matrix (MVP)

| Capability | Owner | Admin | Recruiter | Sourcing | Client Mgr | Finance | Client User | Candidate |
|---|---|---|---|---|---|---|---|---|
| Manage tenant users | ✔ | ✔ | — | — | — | — | — | — |
| Tenant branding & domain | ✔ | — | — | — | — | — | — | — |
| Manage clients & agreements | ✔ | ✔ | Read | — | ✔ | Read | — | — |
| Create/edit jobs | ✔ | ✔ | ✔ (own) | — | ✔ (own clients) | — | — | — |
| Add candidates | ✔ | ✔ | ✔ | ✔ | — | — | — | Self |
| Move pipeline stage | ✔ | ✔ | ✔ (own) | Screened only | — | — | Feedback only | — |
| Submit to client | ✔ | ✔ | ✔ | — | ✔ | — | — | — |
| Schedule interviews | ✔ | ✔ | ✔ | — | ✔ | — | View | View/confirm |
| Release offer | ✔ | ✔ | ✔ | — | — | — | Approve (if enabled) | Accept/decline |
| Mark joined / placement | ✔ | ✔ | Request | — | — | ✔ | — | — |
| Raise invoice | ✔ | — | — | — | — | ✔ | — | — |
| View revenue reports | ✔ | ✔ | Own only | — | Own clients | ✔ | — | — |
| Export tenant data | ✔ | — | — | — | — | — | — | Own data |
| Manage subscription | ✔ | — | — | — | — | — | — | — |

---

## 6. Business model and revenue logic

This section exists because the product's reports and invoices are only correct if the underlying commercial rules are written down. Both revenue models must be supported.

### 6.1 Model A — Permanent placement (contingency)

| Element | Rule |
|---|---|
| Fee basis | Percentage of annual CTC, typically 8.33% to 20% |
| Fee calculation | Annual CTC × agreed percentage, or a fixed fee per role, or a flat monthly salary equivalent |
| When invoiced | On candidate joining (most common) or on offer acceptance (some clients) |
| Payment terms | 30 / 45 / 60 days from invoice date |
| Replacement guarantee | Typically 90 days. If the candidate leaves within the guarantee window, the agency replaces free of charge |
| Clawback | If not replaced, the fee is refunded in full or pro-rata, per the agreement |
| GST | 18% on the service fee, invoice must carry GSTIN, SAC code and place of supply |
| TDS | Client may deduct TDS under Section 194J; the product records the deduction on receipt |

**Product implication:** a placement record must store the fee percentage or fixed fee **as agreed at requirement stage**, not as configured later. If the client's fee changes mid-year, historical placements must not be recalculated. This is a versioned agreement, not a single field on the client.

### 6.2 Model B — Contract staffing (time and material)

| Element | Rule |
|---|---|
| Commercial basis | Bill rate to client per hour / day / month; pay rate to candidate |
| Gross margin | (Bill rate − Pay rate − statutory cost − insurance premium) ÷ Bill rate. Target typically 15-35% |
| Markup | Bill rate = (pay rate + statutory cost + insurance premium) × (1 + markup %) |
| Timesheet cycle | Weekly or monthly, approved by client before invoicing |
| Invoicing | On approved timesheet, monthly in arrears |
| **Employment model** | **The candidate is on the agency's payroll. The agency is the employer of record for the contract period. This is decided, not optional.** |
| Candidate payroll | Monthly payroll run: pay rate × approved units, plus allowances |
| Statutory deductions | PF, ESI, professional tax and TDS, computed per state rules and remitted by the agency |
| Insurance | Group medical and accident cover for every deployed candidate, maintained and paid for by the agency, with the premium cost tracked against the contract margin |
| Gratuity | Accrued where applicable and included in contract costing |
| Compliance | PF and ESI registrations per state, professional tax registration, minimum wage compliance, contract labour licensing where required, labour law obligations |
| Contract lifecycle | Contract start, end date, renewal, replacement, early termination notice |
| GST | 18% on the service invoice |

**Decision recorded (11 Nov 2026):** payroll, PF, ESI, insurance and all statutory obligations for contract staff sit with the agency, not the client. Everything in Model B is therefore built on the agency being the employer of record.

**Product implication:** contract staffing needs its own entities — contract, rate card, timesheet, timesheet line, payroll run, payslip, statutory registration, insurance policy, insurance enrolment, compliance document, statutory remittance. This is why it is Phase 3 and not MVP.

**Commercial implication:** because the agency carries the compliance burden, the margin calculation must include statutory cost and insurance premium, not just pay rate. A contract that looks like 22% margin on pay rate alone can be 15% once PF, ESI, insurance and gratuity are loaded. The product must show both numbers.

### 6.3 Model C — Retained / executive search (Phase 6)

Retainer split across milestones (e.g. 30% on kick-off, 30% on shortlist, 40% on joining). Included here only so the data model does not have to be rebuilt later: the placement entity should carry a `fee_model` field with values `contingency`, `fixed`, `retainer`, `contract`.

### 6.4 Subscription model for the SaaS product itself

| Element | Proposed |
|---|---|
| Trial | 14 days, full feature access, no card required |
| Pricing unit | Per active recruiter seat per month |
| Indicative tiers | Starter (up to 5 seats), Growth (up to 25), Scale (unlimited + contract staffing) |
| Feature gates | Client portal and white-label domain in Growth and above; contract staffing in Scale |
| Billing | Monthly or annual (annual at a discount), card and bank transfer, GST invoice |
| Limits | Candidate records, resume storage, email/WhatsApp send volume |
| Dunning | 7-day grace, then read-only, then suspend after 21 days |

---

## 7. Scope — one platform, all modules

### 7.1 The all-in-one principle

The product is not a recruitment tool with add-ons. It is one system that runs a staffing business end to end: the client relationship, the hiring, the deployment, the payroll, the compliance, the billing and the reporting, in one login and one database.

This is the difference from Zoho. Zoho sells the same capabilities as a set of separate products — Recruit for hiring, People for employees, Payroll for salaries, Books for accounting, Sign for signatures — each with its own setup, user list and data that has to be kept in sync. An agency running on Zoho connects four products and still cannot follow a candidate through to payroll without exporting a spreadsheet.

Here, a placed candidate becomes an employee record. That employee is deployed to a client, submits timesheets, gets paid, is covered by insurance, generates an invoice, and appears in the margin report. Nobody re-enters anything. That continuity is the product's reason to exist, and it is the thing no single Zoho product does.

### 7.2 Module map

Everything below is in the product. The phase column is delivery order, not a scope boundary.

| # | Module | What it covers | Zoho equivalent | Phase |
|---|---|---|---|---|
| M1 | CRM and clients | Leads, clients, contacts, agreements, rates, client timeline | Zoho CRM | 1 |
| M2 | Recruitment (ATS) | Jobs, candidates, resume parsing, pipeline, search, interviews, offers | Zoho Recruit | 1 |
| M3 | Placement and revenue | Placements, fee calculation, guarantee period, revenue per client | Zoho Recruit (partial) | 1 |
| M4 | Contract staffing | Contracts, rate cards, timesheets, deployment, margin | none | 3 |
| M5 | Workforce HRMS | Employee master, onboarding, documents, attendance, leave, shifts, self-service | Zoho People | 4 |
| M6 | Payroll and compliance | Payroll runs, PF, ESI, PT, TDS, gratuity, insurance, challans, payslips | Zoho Payroll | 3 |
| M7 | Billing and finance | Invoices, payments, receivables, expenses, margin, accounting export | Zoho Books | 2 |
| M8 | Portals | Client portal, candidate portal, employee self-service | Zoho portals | 2 |
| M9 | Analytics | Dashboards, 15+ reports, scheduled delivery | Zoho Analytics | 1 |
| M10 | Platform admin | Tenants, users, roles, branding, subscription, audit | Zoho admin | 1 |
| M11 | Performance and learning | Goals, appraisals, 360 feedback, training | Zoho People | 5 |
| M12 | Helpdesk and engagement | HR tickets, announcements, surveys, eNPS | Zoho People | 5 |

### 7.3 Delivery sequence

| Phase | Duration | Modules delivered | Exit criteria |
|---|---|---|---|
| **Phase 0 — Prototype** | 4-6 weeks | Clickable UI across M1, M2, M3, M5 | 3 external agency owners confirm the workflow |
| **Phase 1 — MVP** | 3-4 months | M1, M2, M3, core of M9 and M10 | Founder's agency runs all permanent placements in the product |
| **Phase 2 — Client-facing and money** | 2-3 months | M7, M8, white-label domain, e-sign, subscription billing | 3 paying pilot tenants live |
| **Phase 3 — Contract staffing and payroll** | 3-4 months | M4, M6 | One full contract payroll cycle end to end, including PF/ESI remittance and insurance |
| **Phase 4 — Workforce HRMS** | 2-3 months | M5 | Every deployed employee managed in the product: attendance, leave, documents, self-service |
| **Phase 5 — Performance, learning, engagement** | 2-3 months | M11, M12 | An appraisal cycle and a training programme run inside the product |
| **Phase 6 — Scale** | Ongoing | AI matching, job boards, WhatsApp, mobile app, vendor portal | — |

### 7.4 What stays outside the product, permanently

A short list, because "all in one" has to stop somewhere or it becomes an operating system:

| Excluded | Why | How it is handled |
|---|---|---|
| Job boards (Naukri, LinkedIn, Indeed) | They are the source of candidates, not a feature we can replace | Integration in Phase 6 |
| Full accounting ledger and statutory return filing | A different regulated product, and every accountant already has Tally or Zoho Books | Invoice and payroll export, challan tracking |
| Background verification and skill assessments | Specialist vendors carrying their own liability | Integration |
| Video interview infrastructure | Commodity, already solved by Meet, Zoom and Teams | Integration |
| Payment processing and lending | Regulated, and not the agency's core | Payment gateway integration |
| Biometric hardware | Hardware business | Device and API import for attendance |

### 7.5 Assumptions carried by this scope

1. The founder's agency will be the first tenant and will provide real data and workflow feedback weekly.
2. English-only UI for the first year.
3. Single currency per tenant until Phase 3.
4. Cloud-hosted, browser-based, responsive web. Native app in Phase 6.
5. Tenants accept shared-database, row-level isolation. Single-tenant hosting is a Phase 6 commercial option.
6. M5, M11 and M12 manage the agency's deployed workforce and its own staff. Extending them to a client's own employees is a later commercial decision, not a later build.

---

## 8. Functional requirements

Format: `ID | Requirement | Priority | Phase | Notes`

### 8.1 Tenancy and branding

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-TEN-01 | Every tenant has a unique slug and is reachable at `{slug}.platform-domain.com` | M | 1 |
| FR-TEN-02 | All data queries are scoped to the authenticated user's tenant; cross-tenant access is impossible at the query layer, not just the UI | M | 1 |
| FR-TEN-03 | Tenant owner can upload logo, set primary colour and email sender name | S | 1 |
| FR-TEN-04 | Tenant can map a custom domain (e.g. `ats.agencyname.com`) with automatic TLS | S | 2 |
| FR-TEN-05 | Emails sent to a tenant's clients and candidates use the tenant's sender name, logo and reply-to | M | 2 |
| FR-TEN-06 | Platform admin can create, suspend and impersonate a tenant for support, with every impersonation written to an audit log | M | 1 |
| FR-TEN-07 | Tenant owner can permanently delete the tenant and all its data, with a 30-day soft-delete window | M | 2 |
| FR-TEN-08 | Tenant-level feature flags gate modules by subscription plan | M | 2 |

### 8.2 Authentication and users

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-AUTH-01 | Email + password signup and login, with email verification | M | 1 |
| FR-AUTH-02 | Google Workspace / Microsoft 365 single sign-on | S | 2 |
| FR-AUTH-03 | Password reset via emailed token | M | 1 |
| FR-AUTH-04 | Optional two-factor authentication for Owner and Admin roles | C | 2 |
| FR-AUTH-05 | Session expiry and forced logout on password change | M | 1 |
| FR-AUTH-06 | Tenant owner invites users by email; invite expires in 7 days | M | 1 |
| FR-AUTH-07 | Role assignment per Section 5.3, editable by Owner and Admin | M | 1 |
| FR-AUTH-08 | Recruiter-level record visibility toggle: "see all records" vs "see own records only", set by tenant admin | M | 1 |
| FR-AUTH-09 | Deactivating a user reassigns their open jobs and candidates to another recruiter, chosen at deactivation time | M | 1 |
| FR-AUTH-10 | Audit log of login, role change, record deletion and export, retained 12 months | M | 1 |

### 8.3 Client and CRM management

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-CLI-01 | Create a client with name, industry, website, location, GSTIN, billing address, primary contact | M | 1 |
| FR-CLI-02 | Multiple contacts per client, each with name, designation, email, phone, role (hiring manager, HR, accounts) | M | 1 |
| FR-CLI-03 | Client agreement record with fee model, fee percentage or fixed fee, payment terms, replacement guarantee days, contract start and end | M | 1 |
| FR-CLI-04 | Agreements are versioned: a rate change creates a new version with an effective date, and historical placements keep the version in force at their date | M | 1 |
| FR-CLI-05 | Client status: prospect, active, dormant, blacklisted, with reason | S | 1 |
| FR-CLI-06 | Client timeline: every job, submittal, interview, placement and note in one chronological view | S | 1 |
| FR-CLI-07 | Client owner (account manager) assignment | S | 1 |
| FR-CLI-08 | Notes and file attachments on a client record | S | 1 |
| FR-CLI-09 | Client portal invitation and access control | M | 2 |
| FR-CLI-10 | Client-level revenue summary: invoiced, received, outstanding, lifetime value | S | 2 |
| FR-CLI-11 | Duplicate client detection on name and GSTIN | C | 2 |
| FR-CLI-12 | Client hierarchy (parent company with multiple billing entities) | C | 3 |

### 8.4 Job and requirement management

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-JOB-01 | Create a job with title, client, description, mandatory skills, good-to-have skills, location, work mode, min/max experience, min/max CTC, number of positions, priority | M | 1 |
| FR-JOB-02 | Job status lifecycle: draft, open, on hold, closed-filled, closed-cancelled | M | 1 |
| FR-JOB-03 | Assign one or more recruiters to a job, with a primary owner | M | 1 |
| FR-JOB-04 | Attach a JD file and/or write the JD in rich text | M | 1 |
| FR-JOB-05 | Job-level fee override (this role pays a different percentage than the client default) | M | 1 |
| FR-JOB-06 | Job ageing counter and SLA target (days to fill) | S | 1 |
| FR-JOB-07 | Duplicate/clone a job for a similar requirement | S | 1 |
| FR-JOB-08 | Job approval workflow before publishing (optional, tenant setting) | C | 2 |
| FR-JOB-09 | Public careers page per tenant listing open jobs | S | 2 |
| FR-JOB-10 | Post a job to external boards (Naukri, LinkedIn, Indeed) via API or integration partner | C | 6 |
| FR-JOB-11 | Client-visible job status and shortlist counts in the client portal | M | 2 |
| FR-JOB-12 | Bulk close/archive jobs at period end | C | 2 |

### 8.5 Candidate management

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-CAND-01 | Create a candidate manually with name, email, phone, location, total experience, relevant experience, current CTC, expected CTC, notice period, current employer, designation | M | 1 |
| FR-CAND-02 | Upload resume (PDF, DOC, DOCX) up to 10 MB; store securely and allow preview and download | M | 1 |
| FR-CAND-03 | Parse resume on upload to prefill name, email, phone, skills, experience, employers and education, with the recruiter confirming or correcting before save | M | 1 |
| FR-CAND-04 | Multiple resumes per candidate with version history | S | 1 |
| FR-CAND-05 | Structured skills list with proficiency and years, plus free-text tags | M | 1 |
| FR-CAND-06 | Candidate source field: Naukri, LinkedIn, referral, website, agency, walk-in, internal database, other | M | 1 |
| FR-CAND-07 | Candidate status: active, in process, placed, on hold, do-not-contact, blacklisted | M | 1 |
| FR-CAND-08 | Duplicate detection on email and phone at creation, with a merge option | M | 1 |
| FR-CAND-09 | Consent capture: date, source, and the ability to mark consent withdrawn, with all future contact blocked | M | 1 |
| FR-CAND-10 | Notes and activity log per candidate | M | 1 |
| FR-CAND-11 | Bulk resume upload with a review queue for parsed results | S | 2 |
| FR-CAND-12 | Candidate documents: ID proof, payslips, offer letter, education certificates | S | 2 |
| FR-CAND-13 | Candidate portal: self-service profile update, resume upload, application status | M | 2 |
| FR-CAND-14 | Candidate right-to-erasure: delete all personal data on request, leaving an anonymised audit stub | M | 2 |
| FR-CAND-15 | CV formatting/branding: export candidate profile as the tenant's branded PDF | C | 3 |

### 8.6 Pipeline and application tracking

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PIPE-01 | An application record links one candidate to one job; a candidate may hold multiple applications | M | 1 |
| FR-PIPE-02 | Default stages: Applied, Screened, Submitted to Client, Client Shortlisted, Interview Scheduled, Interviewed, Offer Released, Offer Accepted, Joined, Guarantee Period, Closed | M | 1 |
| FR-PIPE-03 | Tenant admin can rename, reorder, add and remove stages per pipeline template | S | 2 |
| FR-PIPE-04 | Kanban board per job with drag-and-drop between stages | M | 1 |
| FR-PIPE-05 | Every stage change records who, when, from and to, and an optional reason | M | 1 |
| FR-PIPE-06 | Stage-specific required fields (e.g. cannot move to Submitted without a resume and a screening note) | S | 1 |
| FR-PIPE-07 | Side exits available from any stage: Rejected, Dropped, On Hold, Moved to Talent Pool, with a structured reason | M | 1 |
| FR-PIPE-08 | Rejection reasons configurable per tenant (skills mismatch, CTC mismatch, location, notice period, client rejected, candidate withdrew, no-show, other) | M | 1 |
| FR-PIPE-09 | Prevent the same candidate being submitted twice to the same client within a configurable window, with an override that logs a reason | M | 1 |
| FR-PIPE-10 | Bulk stage movement for multiple candidates on one job | S | 1 |
| FR-PIPE-11 | Pipeline view by job, by client, by recruiter and by stage across all jobs | M | 1 |
| FR-PIPE-12 | Age-in-stage indicator, highlighting candidates stuck beyond a threshold | S | 1 |
| FR-PIPE-13 | Talent pool: tag candidates for future roles and search them separately | S | 2 |
| FR-PIPE-14 | Client feedback capture per application (shortlist, reject, hold, with comment) from the portal | M | 2 |

### 8.7 Search and filtering

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-SRCH-01 | Keyword search across candidate name, skills, employer, designation, notes and resume text | M | 1 |
| FR-SRCH-02 | Filter candidates by skills (multi-select, AND/OR), location, total experience range, relevant experience, current CTC, expected CTC, notice period, source, status, recruiter | M | 1 |
| FR-SRCH-03 | Boolean and phrase search on resume text (`"react native" AND (fintech OR banking)`) | S | 2 |
| FR-SRCH-04 | Save a search as a reusable list, optionally shared with the team | S | 1 |
| FR-SRCH-05 | Search results sortable by relevance, experience, recency of activity, last contacted | M | 1 |
| FR-SRCH-06 | Filter jobs by client, status, location, skills, recruiter, priority, age | M | 1 |
| FR-SRCH-07 | Filter pipeline by stage, client, job, recruiter, date range | M | 1 |
| FR-SRCH-08 | Candidate match score against a job, based on skills overlap, experience band, location and CTC fit | S | 3 |
| FR-SRCH-09 | Saved search alerts (email digest of new matches) | C | 3 |
| FR-SRCH-10 | Search performance: results returned in under 1 second for 100,000 candidate records | M | 1 |

### 8.8 Interview scheduling

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-INT-01 | Schedule an interview against an application with round number, round name, date, start time, duration, timezone, mode (in-person, phone, video) | M | 1 |
| FR-INT-02 | Add panel members (client contacts and/or internal users) and the candidate | M | 1 |
| FR-INT-03 | Detect and warn on double-booking for the same panel member or candidate | S | 1 |
| FR-INT-04 | Calendar view: day, week and month, filterable by recruiter, client and panel member | M | 1 |
| FR-INT-05 | Send confirmation email to candidate and panel with an attached calendar invite (.ics) | M | 1 |
| FR-INT-06 | Automated reminders 24 hours and 2 hours before the interview | S | 1 |
| FR-INT-07 | Candidate confirm / reschedule / decline from a link, without logging in | S | 2 |
| FR-INT-08 | Record interview outcome: selected, rejected, on hold, no-show, rescheduled, with structured feedback | M | 1 |
| FR-INT-09 | Interview feedback form configurable per tenant (rating criteria and comments) | S | 2 |
| FR-INT-10 | Two-way sync with Google Calendar and Microsoft Outlook for panel availability | C | 3 |
| FR-INT-11 | Auto-generate a video meeting link (Google Meet / Zoom / Teams) on scheduling | C | 3 |
| FR-INT-12 | Interview history per candidate and per job, including all rounds and outcomes | M | 1 |

### 8.9 Offers

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-OFF-01 | Record an offer with designation, annual CTC and breakdown, joining date, offer date, location, client, reporting manager | M | 1 |
| FR-OFF-02 | Offer status: drafted, released, accepted, declined, withdrawn, joined, no-show | M | 1 |
| FR-OFF-03 | Attach the offer letter PDF | M | 1 |
| FR-OFF-04 | Track offer acceptance date and joining date separately, and compute offer-to-join lag | M | 1 |
| FR-OFF-05 | Automated follow-up reminders between offer acceptance and joining date (day 1, day 7, day 15, day before joining) | S | 2 |
| FR-OFF-06 | Internal approval workflow for offers above a CTC threshold or outside the agreed band | C | 3 |
| FR-OFF-07 | E-signature on the offer letter with an audit trail | S | 2 |
| FR-OFF-08 | Client approval of the offer from the portal | C | 3 |
| FR-OFF-09 | Auto-notify finance when an offer converts to joined | M | 2 |
| FR-OFF-10 | Counter-offer tracking: record that the candidate received a counter-offer and its outcome | S | 2 |

### 8.10 Placement and permanent fees

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PLC-01 | A placement record is created when a candidate joins, linking candidate, job, client and the agreement version in force | M | 1 |
| FR-PLC-02 | Fee calculation supports percentage of annual CTC, fixed fee, and flat monthly-salary equivalent | M | 1 |
| FR-PLC-03 | Fee is computed and displayed before the placement is confirmed, and stored immutably once confirmed | M | 1 |
| FR-PLC-04 | Replacement guarantee period recorded per placement, with an expiry date and a reminder before expiry | M | 1 |
| FR-PLC-05 | Record a guarantee replacement or refund event, with reason, date and amount, and link it to the original placement | S | 2 |
| FR-PLC-06 | Placement status: pending joining, joined, guarantee active, guarantee completed, replaced, refunded, cancelled | M | 1 |
| FR-PLC-07 | Multiple recruiters can share credit for a placement, with a split percentage | S | 2 |
| FR-PLC-08 | Placement generates an invoice draft with fee, GST, total and payment due date | M | 2 |
| FR-PLC-09 | Record invoice sent date, payment received date, amount received, TDS deducted and payment reference | M | 2 |
| FR-PLC-10 | Placement export for accounting (Tally / Zoho Books format) | S | 3 |

### 8.11 Contract staffing (Phase 3)

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-CON-01 | Contract record linking candidate, client, job, start date, end date, probation, notice period | M | 3 |
| FR-CON-02 | Rate card per contract: bill rate, pay rate, currency, unit (hour/day/month), overtime rules, markup | M | 3 |
| FR-CON-03 | Compute and display gross margin per contract and per placement | M | 3 |
| FR-CON-04 | Contract renewal, extension, replacement and early termination workflows | M | 3 |
| FR-CON-05 | Contract documents: MSA, SOW, candidate employment agreement | S | 3 |
| FR-TS-01 | Timesheet per contract per period, with daily or weekly hours entered by recruiter or candidate | M | 3 |
| FR-TS-02 | Client approval of timesheet (portal or email link), with rejection reason | M | 3 |
| FR-TS-03 | Lock approved timesheets from further edits | M | 3 |
| FR-TS-04 | Timesheet to invoice calculation with bill rate, overtime and adjustments | M | 3 |
| FR-INV-01 | Client invoice with line items, GST, PO number, due date, and PDF generation carrying tenant branding | M | 3 |
| FR-INV-02 | Invoice status: draft, sent, part-paid, paid, overdue, disputed, written off | M | 3 |
| FR-INV-03 | Receivable ageing report and payment reminders | M | 3 |
| FR-PAY-01 | Monthly payroll run per contract: pay rate × approved units, plus allowances | M | 3 |
| FR-PAY-02 | Statutory deductions: PF, ESI, professional tax, TDS, with configurable rates per state | M | 3 |
| FR-PAY-03 | Payslip generation and email to candidate | M | 3 |
| FR-PAY-04 | Payroll register export for the accountant | M | 3 |
| FR-PAY-05 | Reimbursements and ad-hoc adjustments | C | 3 |
| FR-PAY-06 | Statutory registration register: PF, ESI and professional tax registrations per state, with registration numbers, validity and renewal reminders | M | 3 |
| FR-PAY-07 | Group medical and accident insurance: policy record, per-candidate enrolment and exit, coverage dates, and premium cost allocated to the contract margin | M | 3 |
| FR-PAY-08 | Gratuity accrual per contract employee, included in contract costing | S | 3 |
| FR-PAY-09 | Statutory remittance tracking: PF, ESI and professional tax challans recorded per month with due dates and proof of payment | M | 3 |
| FR-PAY-10 | Compliance document vault per deployed candidate: UAN, ESIC number, bank details, PAN, Aadhaar, police verification, employment agreement | M | 3 |
| FR-PAY-11 | Full and final settlement on contract exit: pending salary, leave encashment, deductions and experience letter | M | 3 |
| FR-PAY-12 | Margin view that separates pay rate, statutory cost, insurance premium and true gross margin per contract | M | 3 |

### 8.12 Reports and dashboards

Detailed column specifications are in Section 11.

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-REP-01 | Role-aware dashboard: recruiter sees own numbers, owner sees tenant-wide | M | 1 |
| FR-REP-02 | All reports filterable by date range, client, recruiter, job and location | M | 1 |
| FR-REP-03 | Export any report to CSV and Excel | M | 1 |
| FR-REP-04 | Schedule a report by email (daily, weekly, monthly) to named recipients | S | 2 |
| FR-REP-05 | Charts render in under 3 seconds for a tenant with 100,000 candidates | M | 1 |
| FR-REP-06 | Drill-down from any chart number to the underlying records | S | 2 |
| FR-REP-07 | Custom report builder (choose entity, fields, filters, grouping) | C | 6 |
| FR-REP-08 | Saved report views shared with the team | S | 2 |

### 8.13 Communication and notifications

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-COM-01 | Send templated emails to candidates and clients from the platform, with merge fields | M | 1 |
| FR-COM-02 | Every email sent from the platform is logged on the candidate or client timeline | M | 1 |
| FR-COM-03 | Email templates editable per tenant, with a default library | S | 1 |
| FR-COM-04 | Inbound email reply captured onto the timeline via a per-tenant inbound address | C | 3 |
| FR-COM-05 | In-app notifications for stage changes, interview reminders, offer updates, guarantee expiry | M | 1 |
| FR-COM-06 | Email digest of daily tasks and reminders | S | 2 |
| FR-COM-07 | WhatsApp Business API messaging for candidate outreach and reminders | C | 6 |
| FR-COM-08 | Bulk email to a filtered candidate list, with unsubscribe and consent checks | S | 2 |
| FR-COM-09 | SMS fallback for interview reminders | C | 6 |

### 8.14 Tasks and activity

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-TASK-01 | Create a task linked to a candidate, job or client, with due date, assignee and priority | S | 1 |
| FR-TASK-02 | "My tasks" view with today, overdue and upcoming | S | 1 |
| FR-TASK-03 | Auto-create follow-up tasks on stage change (e.g. follow up with client 48 hours after submittal) | S | 2 |
| FR-TASK-04 | Activity feed per recruiter: calls, emails, notes, stage changes | S | 2 |

### 8.15 Subscription and billing (the SaaS layer)

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-SUB-01 | 14-day trial with full feature access and no card required | M | 2 |
| FR-SUB-02 | Plan catalogue with seat limits and feature gates | M | 2 |
| FR-SUB-03 | Self-serve upgrade and downgrade, prorated | M | 2 |
| FR-SUB-04 | Payment via card and bank transfer, with GST invoice generation | M | 2 |
| FR-SUB-05 | Usage metering: active seats, candidate records, storage, email volume | M | 2 |
| FR-SUB-06 | Dunning: reminder at 7 days, read-only at 14, suspension at 21 | M | 2 |
| FR-SUB-07 | Tenant owner billing page: invoices, payment method, plan, usage | M | 2 |
| FR-SUB-08 | Annual billing with discount | S | 3 |
| FR-SUB-09 | Coupon and referral codes | C | 3 |

### 8.16 Administration and data portability

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-ADM-01 | Tenant settings: name, logo, colours, timezone, currency, date format, working days | M | 1 |
| FR-ADM-02 | Configurable picklists: sources, rejection reasons, notice periods, locations, industries | S | 1 |
| FR-ADM-03 | Email template management | S | 1 |
| FR-ADM-04 | Pipeline template management | S | 2 |
| FR-ADM-05 | Notification preferences per user | S | 2 |
| FR-EXP-01 | Full tenant data export: candidates, jobs, clients, applications, interviews, offers, placements, as CSV plus resume files in a zip | M | 1 |
| FR-EXP-02 | Export is requestable by the tenant owner at any time, delivered within 24 hours, and logged | M | 2 |
| FR-EXP-03 | Import candidates from CSV with column mapping and validation preview | M | 1 |
| FR-EXP-04 | Import from Naukri/LinkedIn export files | C | 2 |
| FR-EXP-05 | Bulk import of clients and jobs from CSV | S | 2 |

### 8.17 Workforce management — HRMS for deployed and internal staff (Phase 4)

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-WFM-01 | Employee master record for every deployed candidate and every internal staff member: personal details, bank account, statutory IDs (UAN, ESIC, PAN, Aadhaar), emergency contact | M | 4 |
| FR-WFM-02 | Onboarding workflow with a document checklist, e-signature and task assignment, generated from a template per client or role | M | 4 |
| FR-WFM-03 | Employee document vault with expiry tracking: ID, education, police verification, certifications, insurance card | M | 4 |
| FR-WFM-04 | Deployment record: which employee works at which client, at which site, reporting to whom, from and to which date | M | 4 |
| FR-WFM-05 | Attendance capture by web punch, mobile punch, biometric or device import, or client-approved timesheet as the attendance source | M | 4 |
| FR-WFM-06 | Shift and roster management per client site, including night shifts and rotational patterns | M | 4 |
| FR-WFM-07 | Leave management: configurable policies, accrual, application, approval and balance | M | 4 |
| FR-WFM-08 | Holiday calendar per state and per client | S | 4 |
| FR-WFM-09 | Overtime, allowance and deduction rules that feed payroll automatically | M | 4 |
| FR-WFM-10 | Employee self-service portal: payslips, attendance, leave balance, documents, profile updates | M | 4 |
| FR-WFM-11 | Employee transfer between clients or sites, with full deployment history | S | 4 |
| FR-WFM-12 | Exit workflow: resignation, clearance, full and final settlement, experience letter | M | 4 |
| FR-WFM-13 | Statutory registers for labour inspection: wage register, attendance register, leave register | M | 4 |
| FR-WFM-14 | Compliance alerts: missing documents, expiring certifications, attendance gaps before payroll cut-off | M | 4 |
| FR-WFM-15 | Headcount, attrition and deployment-utilisation reporting | S | 4 |

### 8.18 Performance, learning and engagement (Phase 5)

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-HR-01 | Goals and appraisal cycles with configurable rating scales | M | 5 |
| FR-HR-02 | Self, manager and 360 feedback forms | S | 5 |
| FR-HR-03 | Training catalogue, enrolment, completion tracking and certification | S | 5 |
| FR-HR-04 | Announcements with read acknowledgement | S | 5 |
| FR-HR-05 | Engagement surveys and eNPS | C | 5 |
| FR-HR-06 | HR helpdesk: ticket categories, SLA and resolution tracking | S | 5 |
| FR-HR-07 | Expense claims and reimbursement for internal staff and deployed allowances | S | 5 |

---

## 9. Data model

### 9.1 Entity list

| Entity | Purpose | Key fields |
|---|---|---|
| Tenant | The agency account | id, slug, name, logo, theme, plan, timezone, currency, status |
| User | A person logging in | id, tenant_id, name, email, role, is_active, last_login |
| Client | The agency's customer | id, tenant_id, name, industry, gstin, address, status, owner_user_id |
| ClientContact | People at the client | id, client_id, name, designation, email, phone, contact_role |
| ClientAgreement | Versioned commercial terms | id, client_id, fee_model, fee_percent, fixed_fee, payment_terms_days, guarantee_days, effective_from, effective_to, version |
| Job | A requirement | id, tenant_id, client_id, title, description, skills_must, skills_nice, location, work_mode, exp_min, exp_max, ctc_min, ctc_max, positions, priority, status, owner_user_id, sla_days, fee_override_percent, opened_at, closed_at |
| Candidate | A person available for placement | id, tenant_id, name, email, phone, location, total_exp, relevant_exp, current_ctc, expected_ctc, notice_days, current_employer, designation, source, status, consent_at, consent_source, owner_user_id |
| Resume | Uploaded file and parsed text | id, candidate_id, file_path, file_type, parsed_text, uploaded_at, is_primary |
| Skill | Normalised skill taxonomy | id, name, category |
| CandidateSkill | Candidate to skill link | candidate_id, skill_id, years, proficiency |
| Application | Candidate applied to a job | id, tenant_id, candidate_id, job_id, stage_id, stage_entered_at, recruiter_id, submitted_at, outcome, rejection_reason_id |
| PipelineStage | Configurable stage definitions | id, tenant_id, name, sequence, is_terminal, stage_type |
| StageHistory | Immutable stage transition log | id, application_id, from_stage_id, to_stage_id, changed_by, changed_at, reason |
| Interview | A scheduled round | id, application_id, round_no, round_name, scheduled_at, duration_min, timezone, mode, location_or_link, status, outcome, feedback |
| InterviewPanel | Panel members per interview | interview_id, user_id_or_contact_id, role |
| Offer | An offer made | id, application_id, designation, ctc_annual, ctc_breakup_json, joining_date, offer_date, status, accepted_at, offer_letter_path |
| Placement | A confirmed hire | id, tenant_id, application_id, client_id, agreement_id, placement_type, joined_at, fee_amount, fee_currency, guarantee_days, guarantee_expires_at, status, recruiter_split_json |
| Contract | Contract staffing engagement | id, placement_id, client_id, candidate_id, start_date, end_date, bill_rate, pay_rate, rate_unit, markup_percent, status |
| Timesheet | Hours for a period | id, contract_id, period_start, period_end, status, submitted_by, approved_by, approved_at |
| TimesheetLine | Daily/weekly hours | id, timesheet_id, work_date, hours, overtime_hours, remarks |
| Invoice | A client invoice | id, tenant_id, client_id, placement_id_or_contract_id, invoice_no, invoice_date, due_date, subtotal, gst, total, amount_received, tds_deducted, status, pdf_path |
| Payment | Money received | id, invoice_id, received_on, amount, reference, mode |
| PayrollRun | Monthly payroll batch | id, tenant_id, period, status, total_gross, total_deductions, total_net |
| Payslip | Per-candidate payroll line | id, payroll_run_id, contract_id, gross, pf, esi, pt, tds, gratuity, net, pdf_path |
| StatutoryRegistration | PF, ESI and PT registrations held by the tenant | id, tenant_id, type, state, registration_no, valid_from, valid_to, document_path |
| InsurancePolicy | Group medical and accident policy held by the tenant | id, tenant_id, insurer, policy_no, cover_type, sum_insured, premium, valid_from, valid_to |
| InsuranceEnrolment | Candidate covered under a policy | id, policy_id, contract_id, candidate_id, member_no, enrolled_on, exited_on, premium_allocated |
| StatutoryRemittance | Monthly PF, ESI and PT remittance record | id, tenant_id, type, period, amount, due_date, paid_on, challan_no, proof_path |
| ComplianceDocument | Candidate statutory and onboarding documents | id, candidate_id, contract_id, doc_type, doc_no, expiry_date, file_path |
| Employee | Phase 4 master record for a deployed or internal person | id, tenant_id, candidate_id, employee_code, name, dob, bank_account, uan, esic_no, pan, aadhaar, joined_on, exited_on, status |
| EmployeeDeployment | Where an employee is deployed | id, employee_id, client_id, contract_id, site, reporting_manager, start_date, end_date, shift_id |
| AttendanceRecord | Daily attendance | id, employee_id, deployment_id, work_date, in_time, out_time, hours, overtime_hours, source, status |
| LeavePolicy | Configurable leave rules | id, tenant_id, name, accrual_rule, carry_forward, max_balance |
| LeaveRequest | Leave applied for | id, employee_id, policy_id, from_date, to_date, days, reason, status, approved_by |
| LeaveBalance | Balance per employee per policy | employee_id, policy_id, period, opening, accrued, used, closing |
| Shift | Shift definition | id, tenant_id, name, start_time, end_time, break_minutes |
| Roster | Employee to shift assignment | id, deployment_id, shift_id, from_date, to_date |
| Holiday | Holiday calendar | id, tenant_id, state, date, name, is_optional |
| ExpenseClaim | Reimbursement claim | id, employee_id, category, amount, receipt_path, status |
| AppraisalCycle | Phase 5 appraisal period | id, tenant_id, name, period_start, period_end, status |
| TrainingRecord | Phase 5 training enrolment and completion | id, employee_id, course_id, enrolled_on, completed_on, score |
| HelpdeskTicket | Phase 5 HR ticket | id, tenant_id, employee_id, category, subject, status, assigned_to, resolved_at |
| EmailLog | Outbound and inbound email | id, tenant_id, to_address, subject, body_ref, entity_type, entity_id, sent_at, status |
| Notification | In-app notification | id, user_id, type, title, body, read_at, entity_type, entity_id |
| Task | Follow-up item | id, tenant_id, entity_type, entity_id, title, due_date, assignee_id, priority, status |
| Attachment | Generic file link | id, tenant_id, entity_type, entity_id, file_path, file_name, size, uploaded_by |
| AuditLog | Security and compliance trail | id, tenant_id, user_id, action, entity_type, entity_id, before_json, after_json, ip, created_at |
| Subscription | Tenant's plan state | id, tenant_id, plan_id, seats, status, trial_ends_at, current_period_start, current_period_end |
| Plan | Plan catalogue | id, name, seat_limit, price_monthly, price_annual, features_json |

### 9.2 Relationships

```mermaid
erDiagram
    TENANT ||--o{ USER : has
    TENANT ||--o{ CLIENT : owns
    TENANT ||--o{ JOB : owns
    TENANT ||--o{ CANDIDATE : owns
    TENANT ||--|| SUBSCRIPTION : has
    PLAN ||--o{ SUBSCRIPTION : defines
    CLIENT ||--o{ CLIENT_CONTACT : has
    CLIENT ||--o{ CLIENT_AGREEMENT : has
    CLIENT ||--o{ JOB : requests
    JOB ||--o{ APPLICATION : receives
    CANDIDATE ||--o{ APPLICATION : submits
    CANDIDATE ||--o{ RESUME : uploads
    CANDIDATE ||--o{ CANDIDATE_SKILL : has
    SKILL ||--o{ CANDIDATE_SKILL : tagged
    APPLICATION ||--o{ STAGE_HISTORY : logs
    APPLICATION ||--o{ INTERVIEW : schedules
    APPLICATION ||--o| OFFER : produces
    APPLICATION ||--o| PLACEMENT : converts_to
    PLACEMENT ||--o| CONTRACT : may_become
    CONTRACT ||--o{ TIMESHEET : requires
    TIMESHEET ||--o{ TIMESHEET_LINE : contains
    PLACEMENT ||--o{ INVOICE : bills
    CONTRACT ||--o{ INVOICE : bills
    INVOICE ||--o{ PAYMENT : settles
    PAYROLL_RUN ||--o{ PAYSLIP : contains
    CONTRACT ||--o{ PAYSLIP : pays
    USER ||--o{ TASK : assigned
    TENANT ||--o{ AUDIT_LOG : records
```

The Phase 3 statutory and insurance entities — `StatutoryRegistration`, `InsurancePolicy`, `InsuranceEnrolment`, `StatutoryRemittance` and `ComplianceDocument` — attach to `Tenant`, `Contract` and `Candidate`. The Phase 4 workforce entities — `Employee`, `EmployeeDeployment`, `AttendanceRecord`, `LeavePolicy`, `LeaveRequest`, `LeaveBalance`, `Shift`, `Roster`, `Holiday`, `ExpenseClaim` — attach to `Candidate`, `Contract` and `Client`, and the Phase 5 entities attach to `Employee`. They are omitted from the diagram to keep it legible; their fields are listed in Section 9.1.

### 9.3 Critical data rules

1. **Tenant isolation.** Every table with tenant data carries `tenant_id`. The application layer must never accept a `tenant_id` from the client request; it is always derived from the authenticated session. Database row-level security is required as a second line of defence.
2. **Agreement versioning.** A placement references the `agreement_id` in force on the joining date. Fee amounts are snapshotted onto the placement. Changing a client's rate never rewrites history.
3. **Immutable financial records.** Confirmed placements, sent invoices and approved timesheets cannot be edited, only reversed with a new record.
4. **Soft delete everywhere.** Records are marked deleted, never removed, except on explicit GDPR/DPDP erasure where PII is scrubbed and an audit stub retained.
5. **Candidate uniqueness.** Email and phone are unique per tenant, not globally — the same person may exist in two agencies' databases.
6. **Consent is a first-class field.** No outbound communication may be sent to a candidate whose consent is withdrawn, and the block must be enforced server-side.
7. **File storage.** Resumes in object storage with per-tenant prefixes, signed URLs, and no public access. Files encrypted at rest.
8. **Stage history is append-only.** Never update a stage history row.

---

## 10. Core workflows

### 10.1 Requirement to placement (permanent)

```mermaid
flowchart TD
    A[Client requirement received] --> B[Job created and assigned]
    B --> C[Recruiter sources candidates]
    C --> D[Screening call and note]
    D --> E[Submit to client]
    E --> F{Client decision}
    F -->|Reject| G[Rejection reason logged]
    G --> C
    F -->|Shortlist| H[Interview scheduled]
    H --> I{Interview outcome}
    I -->|Reject| G
    I -->|Select| J[Offer released]
    J --> K{Offer decision}
    K -->|Declined| L[Reason logged, candidate to pool]
    K -->|Accepted| M[Joining follow-up]
    M --> N{Candidate joined}
    N -->|No-show| L
    N -->|Joined| O[Placement confirmed, fee calculated]
    O --> P[Invoice raised]
    P --> Q[Guarantee period tracked]
    Q --> R{Leaves within guarantee}
    R -->|Yes| S[Replacement or refund]
    R -->|No| T[Closed]
```

**Rules**
- A job cannot be submitted to without an attached JD.
- A candidate cannot be submitted without a resume and a screening outcome.
- An offer cannot be released without a completed interview record.
- A placement cannot be confirmed without a joining date and an agreement in force.
- Fee is calculated at placement confirmation and stored, not recomputed.

### 10.2 Contract staffing cycle (Phase 3)

```mermaid
flowchart TD
    A[Contract created from placement] --> B[Rate card agreed]
    B --> C[Candidate deployed]
    C --> D[Timesheet submitted weekly]
    D --> E{Client approval}
    E -->|Rejected| F[Corrected and resubmitted]
    F --> E
    E -->|Approved| G[Timesheet locked]
    G --> H[Client invoice raised monthly]
    G --> I[Payroll run monthly]
    H --> J[Payment received]
    I --> K[Payslip issued]
    J --> L[Margin report updated]
    K --> L
```

### 10.3 Tenant onboarding (self-serve, Phase 2)

1. Signup with email and agency name → tenant created on a subdomain, 14-day trial starts.
2. Guided setup: logo upload, currency, timezone, invite 2 recruiters.
3. Import existing candidates from CSV (or skip with sample data).
4. Create first client and first job from a template.
5. Dashboard shows an empty-state checklist until each step is done.
6. Day 10 of trial: usage summary email and upgrade prompt.

**Design constraint:** a new tenant must reach "first candidate submitted to first client" within 20 minutes of signup, without talking to sales.

### 10.4 Recruiter daily flow (the flow that decides adoption)

1. Log in → "My Day" shows tasks due, interviews today, candidates awaiting client feedback.
2. Open a job → see pipeline counts per stage.
3. Search candidates → filter by skills and experience → open profile.
4. Upload resume → parser prefills → confirm → move to Screened.
5. Submit to client → email generated from template → application moves to Submitted.
6. Client responds (Phase 2, via portal) → stage updates automatically, task created.

Every step above must be reachable in at most three clicks from the previous step. This is a hard usability requirement, not a preference.

---

## 11. Reports and dashboards

Each report below lists the exact columns and filters, so there is no interpretation gap at build time.

### 11.1 Dashboard (landing page)

| Widget | Content | Audience |
|---|---|---|
| Open jobs | Count by status, with ageing buckets (0-7, 8-15, 16-30, 30+ days) | All |
| Pipeline funnel | Count per stage for the selected period | All |
| Submittals this month | Number, versus previous month | Recruiter, Owner |
| Interviews this week | Count and list of today's interviews | All |
| Offers in flight | Released, accepted, awaiting joining | Owner, Recruiter |
| Placements this month | Count and fee value | Owner, Finance |
| Revenue this month | Invoiced, received, outstanding | Owner, Finance |
| Tasks overdue | Count and list | All |
| Top clients | Top 5 by revenue or submittals | Owner |
| Recruiter leaderboard | Placements, submittals, interviews per recruiter | Owner, Admin |

### 11.2 Placement report

Filters: date range (by joining date), client, recruiter, location, job.

Columns: Candidate name, Client, Job title, Recruiter, Offer date, Joining date, Annual CTC, Fee %, Fee amount, GST, Total invoice value, Invoice date, Payment status, Guarantee expiry, Placement status.

Totals row: placement count, total fee, total GST, total invoiced, total received, total outstanding.

### 11.3 Time to hire / time to fill

Filters: date range, client, recruiter, job, location.

Columns: Job title, Client, Opened date, First submittal date (and days), First interview date (and days), Offer date (and days), Joining date (and days), Time to submit, Time to interview, Time to offer, Time to fill, Time to hire, Positions, Positions filled.

Summary: average and median for each duration, split by client and by recruiter.

### 11.4 Revenue by client

Filters: date range, client, business unit.

Columns: Client, Placements, Contract placements, Gross fee, GST, Total invoiced, Received, Outstanding, Average fee per placement, Average time to pay, Revenue share %, Lifetime revenue.

Sort default: total invoiced descending.

### 11.5 Recruiter productivity

Filters: date range, recruiter, team.

Columns: Recruiter, Candidates added, Candidates screened, Submittals, Interviews scheduled, Interviews completed, Offers released, Offers accepted, Placements, Revenue generated, Submittal-to-interview %, Interview-to-offer %, Offer-to-join %.

### 11.6 Pipeline and funnel

Filters: date range, client, job, recruiter, stage.

Columns: Stage, Candidates currently in stage, Average days in stage, Entered this period, Exited this period, Conversion to next stage %, Drop-off count and top drop reason.

Visual: horizontal funnel chart.

### 11.7 Requirement ageing

Filters: client, recruiter, status, priority.

Columns: Job title, Client, Recruiter, Opened date, Age in days, SLA days, SLA breached (yes/no), Positions, Submitted, Shortlisted, Interviews, Offers, Status, Days since last activity.

Highlight rows beyond SLA in red.

### 11.8 Source of hire

Filters: date range, client, recruiter.

Columns: Source, Candidates added, Submittals, Placements, Conversion %, Average fee, Cost per hire (if source cost is recorded), Revenue attributed.

### 11.9 Offer and joining tracker

Filters: date range, client, recruiter, status.

Columns: Candidate, Client, Job, Offer date, CTC, Offer status, Accepted date, Joining date, Days to joining, Joined (yes/no), No-show reason, Replacement required.

### 11.10 Interview report

Filters: date range, client, recruiter, panel member, outcome.

Columns: Date, Candidate, Client, Job, Round, Panel, Mode, Status (scheduled, completed, no-show, cancelled), Outcome, Feedback submitted (yes/no), Days from submittal to interview.

### 11.11 Contract staffing margin (Phase 3)

Filters: period, client, contract, recruiter.

Columns: Contract, Candidate, Client, Bill rate, Pay rate, Unit, Approved units, Billed amount, Payroll cost, Statutory cost, Gross margin, Margin %, Invoice status, Payment status.

### 11.12 Receivable ageing (Phase 3)

Filters: client, status, due date range.

Buckets: Current, 1-30, 31-60, 61-90, 90+ days.

Columns: Invoice no, Client, Invoice date, Due date, Amount, Received, Balance, Days overdue, Bucket, Last reminder sent.

### 11.14 Workforce and deployment (Phase 4)

Filters: date range, client, site, shift, employee status.

Columns: Client, Site, Deployed headcount, Active contracts ending this month, Attendance %, Absence days, Overtime hours, Attrition %, Replacements raised, Average tenure.

### 11.15 Attendance and leave (Phase 4)

Filters: date range, client, site, employee, shift, leave type.

Columns: Employee, Client, Site, Working days, Present days, Absent days, Leave days, Overtime hours, Late marks, Payroll-ready (yes/no).

Exception view: employees with missing punches, unapproved leave or overtime beyond threshold, flagged before the payroll cut-off.

### 11.16 Payroll and statutory compliance (Phase 4)

Filters: payroll period, client, state, statutory type.

Columns: Period, Headcount paid, Gross payroll, PF employee, PF employer, ESI employee, ESI employer, Professional tax, TDS, Gratuity accrued, Insurance premium, Net paid, Due date, Remitted on, Status.

Compliance summary: registrations valid, challans filed on time, insurance coverage %, documents expiring in 30 days.

### 11.13 Report delivery requirements

- Every report exports to CSV and Excel with the same columns as displayed.
- Every report is filterable by date range and by the tenant's own dimensions.
- Numbers on any chart must be clickable through to the underlying record list (Phase 2).
- Reports must never show another tenant's data, including in aggregate totals.
- Report queries must be indexed; target under 3 seconds at 100,000 candidates per tenant.

---

## 12. Non-functional requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-01 | Page load time, authenticated app | Under 2 seconds at p95 |
| NFR-02 | Search response, 100,000 candidates | Under 1 second |
| NFR-03 | Report generation | Under 3 seconds |
| NFR-04 | Resume upload and parse | Under 15 seconds for a 5 MB PDF |
| NFR-05 | Uptime | 99.5% monthly in Phase 1, 99.9% from Phase 3 |
| NFR-06 | Concurrent users per tenant | 50 without degradation |
| NFR-07 | Data isolation | Zero cross-tenant leakage; verified by automated tests on every deploy |
| NFR-08 | Encryption | TLS 1.2+ in transit, AES-256 at rest |
| NFR-09 | Backups | Daily full, point-in-time recovery to 7 days |
| NFR-10 | Recovery objectives | RPO 24 hours, RTO 4 hours |
| NFR-11 | Browser support | Last 2 versions of Chrome, Edge, Safari, Firefox |
| NFR-12 | Responsive design | Usable on tablet; mobile web acceptable for viewing, not bulk entry |
| NFR-13 | Accessibility | WCAG 2.1 AA for core flows |
| NFR-14 | Localisation | English only in Phase 1; architecture supports adding locales |
| NFR-15 | Audit trail | Every create, update, delete on financial and candidate records logged with user, timestamp, before and after |
| NFR-16 | Data residency | India region hosting for Indian tenants |
| NFR-17 | Scalability | 500 tenants and 5 million candidate records without re-architecture |
| NFR-18 | Observability | Error tracking, uptime monitoring, slow-query alerts |
| NFR-19 | Email deliverability | SPF, DKIM and DMARC configured per sending domain |
| NFR-20 | Data retention | Configurable per tenant, default 3 years after last activity, then archived |

---

## 13. Integrations

| Integration | Purpose | Priority | Phase |
|---|---|---|---|
| Email (transactional provider) | All platform email: invites, reminders, offers, reports | M | 1 |
| Google Calendar / Microsoft 365 Calendar | Interview scheduling and panel availability | C | 3 |
| Google Meet / Zoom / Microsoft Teams | Auto-generated video interview links | C | 3 |
| Naukri | Import candidate profiles, post jobs | S | 6 |
| LinkedIn | Import profiles, post jobs | S | 6 |
| Indeed | Post jobs | C | 6 |
| WhatsApp Business API | Candidate outreach and reminders | C | 6 |
| e-Signature (e.g. Zoho Sign, DocuSign, Aadhaar eSign) | Offer letter signing | S | 2 |
| Tally | Export invoices and placements for accounting | S | 3 |
| Zoho Books / QuickBooks | Alternative accounting export | C | 3 |
| Payment gateway (Razorpay / Stripe) | Subscription billing and client invoice payment links | M | 2 |
| Resume parsing service | Parse uploaded resumes | M | 1 |
| SMS gateway | Interview reminder fallback | C | 6 |
| Zapier / webhooks | Tenant-configurable automation | C | 6 |

### 13.1 Integration principles

- No integration is a hard dependency for core function. If resume parsing is down, manual entry still works.
- Every integration failure is visible to the tenant admin, with a retry.
- Outbound webhooks are signed and retried with exponential backoff.
- Tenant API keys are stored encrypted and never logged.

---

## 14. Compliance, security and legal

### 14.1 Data protection (India DPDP Act 2023)

| ID | Requirement |
|---|---|
| COMP-01 | The platform is a **data processor** for tenant data; the tenant is the data controller. A Data Processing Agreement is part of the terms of service. |
| COMP-02 | Consent is captured for every candidate at the point of collection, with source and timestamp. |
| COMP-03 | Consent withdrawal immediately blocks all outbound communication and is logged. |
| COMP-04 | Candidate data erasure on request, with an anonymised audit stub retained for legal defence. |
| COMP-05 | Data breach notification process with a 72-hour internal escalation and documented tenant notification. |
| COMP-06 | Data retention policy configurable per tenant, with automatic archival. |
| COMP-07 | Cross-border transfer restricted to the region chosen by the tenant. |

**Why this matters commercially:** an agency selling to enterprise clients will be asked "are you DPDP compliant" in every procurement. Being able to answer yes, with a DPA, is a sales feature.

### 14.2 Financial and tax compliance

| ID | Requirement |
|---|---|
| COMP-08 | GST-compliant invoice format: GSTIN of both parties, invoice number series per tenant, HSN/SAC code, place of supply, CGST/SGST/IGST split, taxable value, tax amount in words |
| COMP-09 | Invoice numbering must be sequential and gap-free per tenant per financial year |
| COMP-10 | TDS deduction recorded on payment receipt |
| COMP-11 | Contract payroll: PF, ESI, professional tax, TDS and gratuity computed per configured state rules, with the agency as employer of record |
| COMP-12 | Payslip format compliant with the Payment of Wages Act requirements |
| COMP-13 | Records retained per statutory requirement (8 years for financial records) |
| COMP-14 | Group medical and accident insurance maintained for every deployed contract candidate, with policy, enrolment and coverage records retained |
| COMP-15 | Statutory remittance evidence (PF, ESI and professional tax challans) retained per financial year, with due dates and payment proof |
| COMP-16 | Contract labour licensing and minimum wage compliance tracked per state where the agency deploys staff |

### 14.3 Security

| ID | Requirement |
|---|---|
| SEC-01 | Role-based access control enforced server-side on every endpoint |
| SEC-02 | Tenant isolation verified by automated test suite on every release |
| SEC-03 | Resume and document files served only via short-lived signed URLs |
| SEC-04 | Passwords hashed with a modern algorithm (bcrypt/argon2) |
| SEC-05 | Rate limiting on authentication and public endpoints |
| SEC-06 | Dependency vulnerability scanning in CI |
| SEC-07 | Annual penetration test from Phase 2 |
| SEC-08 | Platform admin access to tenant data requires a logged, time-boxed impersonation with tenant notification |
| SEC-09 | Employee background checks for anyone with production data access |

### 14.4 Terms of service essentials

- Tenant owns its data; platform has a limited licence to process it.
- Tenant is responsible for candidate consent and for the accuracy of what it uploads.
- Platform is not a party to the recruitment transaction and does not guarantee placements.
- Liability cap tied to fees paid in the preceding 12 months.
- Exit: data export available for 30 days after termination, then deletion.

---

## 15. Phases, milestones and delivery

### 15.1 Phase 0 — Prototype (4-6 weeks)

| Deliverable | Detail |
|---|---|
| Screen designs | 16 screens across the four core journeys: requirement to placement, candidate to employee, employee to payroll, client to invoice |
| Clickable flow | The full requirement-to-placement path, plus the candidate-to-employee handover, clickable with dummy data |
| Design system | Colour, typography, component library |
| Feedback round | 3 external agency owners walk through it |

**Exit criteria:** the workflow is validated by at least 3 agency owners, and the founder confirms the pipeline stages match how her agency actually works.

**Deliberately not in Phase 0:** backend, authentication, real data, any integration.

### 15.2 Phase 1 — MVP (3-4 months)

| Milestone | Contents |
|---|---|
| M1.1 Foundation (weeks 1-4) | Multi-tenant schema, auth, roles, tenant settings, audit log |
| M1.2 Clients and jobs (weeks 5-7) | Client CRUD, agreements with versioning, job CRUD, assignment |
| M1.3 Candidates (weeks 6-9) | Candidate CRUD, resume upload, parsing, skills, dedupe, consent |
| M1.4 Pipeline (weeks 8-11) | Stages, kanban, stage history, side exits, guards |
| M1.5 Interviews and offers (weeks 10-13) | Scheduling, calendar, reminders, outcomes, offers |
| M1.6 Placements and reports (weeks 12-16) | Placement, fee calculation, guarantee, dashboard, 8 reports, export |
| M1.7 Hardening (weeks 15-17) | Performance, security review, tenant isolation tests, pilot migration |

**Exit criteria:** founder's agency has run 10 real placements end to end with no parallel spreadsheet.

### 15.3 Phase 2 — Client-facing and money (2-3 months)

Client portal, candidate portal, white-label branding and custom domain, e-sign, invoice generation and receivables, subscription billing, scheduled reports, notifications.

**Exit criteria:** 3 paying pilot tenants, each with at least one of their own clients using the portal.

### 15.4 Phase 3 — Contract staffing and payroll (3-4 months)

Contracts, rate cards, timesheets, approvals, invoicing, true margin, payroll runs, PF, ESI, professional tax, TDS, gratuity, insurance, challans, accounting export.

**Exit criteria:** one complete contract payroll cycle, from timesheet to payslip to PF/ESI remittance to client invoice to payment, run inside the product, with insurance enrolment recorded for every deployed candidate.

### 15.5 Phase 4 — Workforce HRMS (2-3 months)

Employee master, onboarding, document vault, deployment records, attendance, shifts and rosters, leave, employee self-service, exit and full and final settlement, statutory registers.

**Exit criteria:** every deployed employee is managed in the product, and the monthly payroll run draws attendance and leave directly from it.

### 15.6 Phase 5 — Performance, learning and engagement (2-3 months)

Goals and appraisals, 360 feedback, training catalogue, announcements, surveys and eNPS, HR helpdesk, expense claims.

**Exit criteria:** one appraisal cycle and one training programme completed inside the product.

### 15.7 Phase 6 — Scale and differentiation (ongoing)

AI matching, job board integrations, WhatsApp, mobile app, vendor portal, custom report builder, single-tenant hosting option.

### 15.8 Team and effort estimate (indicative)

| Role | P0 | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|---|
| Product / BA | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 |
| UI/UX designer | 1 | 1 | 0.5 | 0.5 | 0.5 | 0.5 |
| Backend engineer | — | 2 | 2 | 2 | 2 | 1.5 |
| Frontend engineer | 1 | 2 | 2 | 1.5 | 2 | 1.5 |
| QA | — | 1 | 1 | 1 | 1 | 1 |
| DevOps | — | 0.3 | 0.3 | 0.3 | 0.3 | 0.3 |

| Phase | Person-months |
|---|---|
| Phase 0 | 3 |
| Phase 1 | 22-26 |
| Phase 2 | 16-20 |
| Phase 3 | 20-24 |
| Phase 4 | 13-16 |
| Phase 5 | 10-13 |
| **Total to full suite** | **84-102** |

**This is the honest number for an all-in-one platform.** Zoho took years and hundreds of engineers to build the same module set. A team of 5-6 working continuously is 18-24 months to the end of Phase 5. The phases exist so that value arrives every 3-4 months instead of at the end, not because the product is smaller than it is.

---

## 16. Risks and assumptions

### 16.1 Risks

| ID | Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|---|
| R-01 | Scope creep from "one more feature" requests during prototype feedback | High | High | Phases are contractual. New requests go to a backlog with a phase assigned, not into the current phase. |
| R-02 | Founder's agency keeps using spreadsheets in parallel, so the product is never validated | High | Medium | Make the product the only place a placement can be recorded, from day one of MVP. |
| R-03 | Contract staffing is underestimated and stalls the roadmap | High | High | Keep it in Phase 3. Do not promise contract payroll to a pilot tenant before Phase 3 is tested. |
| R-04 | No paying tenants found after MVP, because the market is crowded with cheap ATS tools | High | Medium | Validate willingness to pay during Phase 0, with 3 signed letters of intent, before building Phase 1. |
| R-05 | Resume parsing quality is poor for Indian resume formats, making the key feature feel broken | Medium | High | Use a proven parsing API, always allow manual correction, measure parse accuracy before launch. |
| R-06 | Tenant data leakage | Critical | Low | Row-level security, automated isolation tests, pen test before Phase 2. |
| R-07 | DPDP non-compliance exposure | High | Medium | DPA, consent capture, erasure workflow from Phase 1. Legal review before launch. |
| R-08 | Founder's agency data is messy and migration is harder than expected | Medium | High | Run a data audit during Phase 0; budget a dedicated migration sprint. |
| R-09 | Single developer dependency | High | Medium | Documented architecture, code in version control, no single-person knowledge silos. |
| R-10 | Pricing set too low to fund the build | High | Medium | Model cost per tenant before launch; price per seat, not per tenant. |
| R-11 | Large competitors bundle similar features for free | Medium | Medium | Compete on white-label + agency economics + India-specific compliance, not on feature count. |
| R-12 | GST and payroll rules change and break calculations | Medium | Medium | Make tax rates configurable, not hard-coded. |
| R-13 | The agency is employer of record, so a payroll, PF/ESI or insurance lapse creates direct legal liability and reputational damage | High | Medium | Compute from configurable state rules, require a second check before remittance, retain challans and policy documents, and review compliance with the accountant every quarter. |
| R-14 | Contract margins look healthy on pay rate alone but collapse once statutory cost and insurance premium are loaded | High | High | Show true margin including statutory and insurance cost in every margin view, before a contract is signed. |
| R-15 | The all-in-one ambition outruns the funding, and the product is abandoned half-built with modules nobody uses | High | High | Ship value at every phase. Phase 1 must earn its own keep with placements before Phase 2 starts. Never start a phase without its funding committed. |
| R-16 | HRMS and payroll modules are started before the recruitment core is stable, so the whole platform stays half-finished | High | Medium | Enforce the phase order. M5 and M6 do not start until M1-M3 are in daily use. |

### 16.2 Assumptions

1. The founder's agency will act as design partner and provide weekly feedback and real data.
2. The founder can fund Phases 0-2 before revenue from tenants.
3. At least 3 agencies will pay for the product within 6 months of MVP.
4. Permanent placement is the primary revenue model for the first year; contract staffing follows.
5. India is the primary market for the first year.
6. English-only UI is acceptable for the first year.
7. The founder owns the brand name, domain and logo decisions.
8. A development partner can be engaged for Phase 1 within 8 weeks.
9. The full suite (Phases 0-5, roughly 84-102 person-months) will be funded across 18-24 months, not in one budget cycle.
10. Deployed employees will be given self-service access on mobile web before a native app exists.

---

## 17. Questions to answer before building

These are not a sign-off checklist. They are the questions that decide what gets built, and most of them are about how the business runs today, not about the product.

The fastest way to answer them is to talk through **one real example** of each: one placement, one deployment, one payroll run, one bad month. A worked example tells us more than a definition ever will.

Twenty-five questions. If an answer is "we haven't decided", write that — it is a decision too, and it changes the build.

### 17.1 How the business runs today

| ID | Question | What the answer decides |
|---|---|---|
| Q-01 | What tools does the agency use today, and what is the single most painful part of the process? | Where the product has to be better than a spreadsheet on day one. |
| Q-02 | Walk through the last three placements, step by step: who did what, in what order, and in which tool? | The real pipeline, the real handoffs and the real delays. This is the backbone of the ATS. |
| Q-03 | Walk through one contract deployment, from the client's call to the salary reaching the worker's account. | The contract, timesheet, invoice and payroll chain. Everything in Phases 3 and 4 follows this answer. |
| Q-04 | What does a recruiter do between login and logout? What do they do most often? | The screens that must be fast, and the ones that can be plain. |
| Q-05 | What do you personally check every day, and what do you check at month end? | The dashboard and the reports. Nothing else should be on them. |
| Q-06 | What breaks most often, and what does it cost when it does? | The first thing the product must prevent, not the first feature to build. |

### 17.2 Hiring and placement

| ID | Question | What the answer decides |
|---|---|---|
| Q-07 | What stages does a candidate actually pass through, in your own words? | The pipeline. Wrong stages make every report wrong. |
| Q-08 | What must be true before you send a candidate to a client, and what would you never send? | The guard rules before submittal. |
| Q-09 | When two recruiters hold the same candidate, or the candidate is already with another client, what is the rule? | Duplicate detection and who gets credit. |
| Q-10 | How do you set the fee, and do you invoice on joining or on offer acceptance? | The placement fee calculation and the invoice trigger. |
| Q-11 | What happens when a placed candidate leaves in 60 days? What do you do, and what does the client expect? | The guarantee, replacement and refund logic. |
| Q-12 | Who gives interview feedback, and what do you do with it after the interview? | Whether feedback lives in the product or stays in email. |

### 17.3 Contract staffing and payroll

| ID | Question | What the answer decides |
|---|---|---|
| Q-13 | How do you price a contract — hourly, daily, monthly — and how do you work out your margin? | The rate card, the timesheet unit and the true-margin calculation. |
| Q-14 | How does attendance reach you today, and who confirms the hours before you invoice? | Whether attendance is a device, a mobile punch or a paper register. This decides how big Phase 4 is. |
| Q-15 | What is the pay cycle, and what happens when a client approves a timesheet after the cut-off? | Payroll cut-off, exceptions and who absorbs the delay. |
| Q-16 | Which statutory items do you handle — PF, ESI, professional tax, gratuity, insurance — and who does them today? | What the payroll module computes, what it exports, and what stays with the accountant. |
| Q-17 | Do you pay staff before the client pays you? For how long? | Whether the product needs a cash-gap view per client. |
| Q-18 | What should a deployed worker be able to do on their own phone? | The employee self-service surface, and whether it is worth building at all. |

### 17.4 Managing people and clients

| ID | Question | What the answer decides |
|---|---|---|
| Q-19 | How do you onboard a worker before their first day? Which documents, and who checks them? | The onboarding checklist and the document vault. |
| Q-20 | What do you do when a worker does not turn up, or leaves without notice? | The absence and exit workflows, and the client notification. |
| Q-21 | What does a client ask you for that takes the longest to produce? | The client-facing report that saves the most time. |
| Q-22 | Which client or worker problems repeat every month? | The automation that pays for the product. |

### 17.5 What the product must be

| ID | Question | What the answer decides |
|---|---|---|
| Q-23 | If this product did one thing perfectly, what should it be? | The priority for Phase 1. |
| Q-24 | What must the product never allow to happen? | The hard rules — duplicates, wrong fees, unapproved payments, data leaks. |
| Q-25 | Who else will use it — team, clients, workers — and what should each of them see? | Roles, permissions and the portals. |

**Not decided yet.** Product model (SaaS vs internal), design-target tenant size, market scope and brand are open. They do not block the prototype, and they are carried as working assumptions in Section 17.6.

### 17.6 Assumptions this document is built on

| Assumption | Affects |
|---|---|
| SaaS multi-tenant product, not an internal tool | FR-TEN-*, FR-SUB-*, Section 6.4, Section 9 |
| Both permanent and contract revenue models | Section 6, FR-PLC-*, FR-CON-*, FR-TS-*, FR-PAY-* |
| India-first: GST, PF, ESI, professional tax | COMP-08 to COMP-16 |
| Contract staffing and payroll are Phase 3, not MVP | Section 7.3, Section 15 |
| Agency is employer of record for deployed staff | Section 6.2, FR-PAY-*, COMP-11 to COMP-16 |
| Permanent placement fee invoiced on joining | FR-PLC-01, Section 6.1 |
| Client portal is Phase 2 | FR-CLI-09, FR-PIPE-14 |
| 90-day replacement guarantee is the default | FR-PLC-04, Section 6.1 |
| English-only UI for year one | NFR-14 |
| Row-level multi-tenancy in a shared database | Section 9.3, NFR-07 |
| Attendance is captured digitally, not on paper registers | FR-WFM-05, FR-WFM-13 |
| Deployed employees have smartphone access for self-service | FR-WFM-10 |

---

## Appendix A — Glossary

| Term | Meaning |
|---|---|
| ATS | Applicant Tracking System — software that manages candidates against jobs |
| BRD | Business Requirements Document — this document |
| CTC | Cost to Company — total annual compensation including benefits |
| DPDP | Digital Personal Data Protection Act, 2023 (India) |
| ESI | Employees' State Insurance |
| Employer of record | The entity legally responsible for employing and paying a worker. For contract staffing here, always the agency. |
| GST | Goods and Services Tax (India) |
| HRMS | Human Resource Management System — software for managing employees |
| JD | Job Description |
| KPI | Key Performance Indicator |
| MoSCoW | Must / Should / Could / Won't — prioritisation framework |
| MSA | Master Services Agreement |
| PF | Provident Fund |
| Gratuity | Statutory payment to an employee after five years of continuous service, accrued monthly as a cost |
| RPO | Recruitment Process Outsourcing |
| SOW | Statement of Work |
| TDS | Tax Deducted at Source |
| T&M | Time and Material — billing based on hours worked |
| Tenant | One agency account on the platform, with its own data and branding |
| Time to fill | Requirement opened to offer accepted |
| Time to hire | Requirement opened to candidate joined |

## Appendix B — Screen inventory for the prototype

| # | Screen | Key elements |
|---|---|---|
| 1 | Login / signup | Email, password, agency name, trial banner |
| 2 | Dashboard | KPI cards, pipeline funnel, today's interviews, tasks, ageing jobs |
| 3 | Job list | Table with filters, status chips, ageing, owner |
| 4 | Job detail | Header, JD, pipeline board, candidate list, activity, fee terms |
| 5 | Pipeline board | Kanban columns, candidate cards, drag-and-drop, stage counts |
| 6 | Candidate list | Table with skills, experience, CTC, notice, source, status |
| 7 | Candidate profile | Header, resume preview, parsed fields, skills, applications, timeline |
| 8 | Resume upload | Drop zone, parse progress, extracted fields, confirm/correct |
| 9 | Search | Filter panel, saved searches, result list, relevance sort |
| 10 | Interview calendar | Week view, interview cards, panel, confirm status |
| 11 | Schedule interview modal | Round, date, time, mode, panel, candidate, notes |
| 12 | Offer form | CTC breakdown, joining date, offer letter upload, status |
| 13 | Placement form | Fee calculation preview, guarantee period, invoice draft |
| 14 | Client list and detail | Contacts, agreements, jobs, revenue summary, timeline |
| 15 | Reports hub | Report list, filters, chart, table, export |
| 16 | Settings | Users, roles, branding, pipeline stages, picklists, billing |

---

*End of document. Version 0.1 — draft for review. Section 17 must be closed before sign-off.*
