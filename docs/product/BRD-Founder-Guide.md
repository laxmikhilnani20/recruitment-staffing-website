# Your Software, In Plain English
## A founder's guide to the Recruitment & Staffing Platform

| Field | Value |
|---|---|
| Based on | Business Requirements Document, Version 0.5, 11 November 2026 |
| Written for | The founder and owner |
| Date | 16 November 2026 |
| Version | 1.0 — Draft |

**Read this one first.** If you can follow this document, you understand the whole product. The detailed technical version is for the developer; you never need to open it.

A note before we start: wherever a business word appears that you might not expect someone to know (for example "margin" or "PF"), it is explained the first time it shows up. Nothing here needs a technical background.

---

## 1. The whole idea, in one page

You run a recruitment and staffing business. This document describes the software that will run it.

Today the business runs on a patchwork: Excel files, WhatsApp messages, email, saved searches on job portals, the accountant's Tally, and your phone. Every tool holds one piece, and none of them talk to each other.

**The idea is simple: one piece of software that does all of it.**

One login. One place where a client's requirement is recorded together with the fee you agreed, candidates are collected and screened and sent to the client, interviews are set up without a long email chain, offers and joinings are tracked, invoices go out and payments are chased, contract workers are paid correctly with PF, ESI and insurance handled, and you can see the whole business — revenue, margin, who is performing — on one screen.

And it carries **your own brand**: your logo, your colours, your domain. When your clients and candidates log in, they see your company, not ours.

**The one thread running through everything:**

A person's CV enters the system once. That same person becomes an employee, gets deployed to a client, submits a timesheet, gets a payslip, appears on an invoice, and shows up in your margin report — without anyone re-typing anything at any step.

That thread is the product. Everything else is detail.

The plan builds it in stages, so something useful exists every few months instead of waiting for everything. First a clickable prototype (to make sure the flow matches how your agency actually works), then the core hiring part your agency uses for real placements, then the money and client-facing parts, then contract staffing and payroll, then the workforce side.

---

## 2. The problem, as it is today

Here is where the business leaks today. Each of these is something the software must stop.

**1. A client gives a requirement over WhatsApp or a phone call.**
The details live in someone's memory or a chat thread. If that person leaves, or the chat is lost, so is the requirement. There is no record of what was promised, or at what fee.

**2. Candidates live in Excel files and recruiters' laptops.**
Ten recruiters, ten spreadsheets, plus saved searches on Naukri and LinkedIn. When a recruiter leaves, their pipeline leaves with them. The agency owns nothing.

**3. Nobody can answer simple questions without an hour of digging.**
"How many candidates did we send Acme Corp this month?" "What is our revenue so far?" Today these take a manual count or a round of emails.

**4. Interviews are an email chain between three people.**
Recruiter emails the client, client emails the candidate, recruiter loses track. Double-bookings happen. No-shows are discovered when the candidate simply does not arrive.

**5. Money is invisible until the accountant reports.**
A placement happens in March. The invoice goes out in May. The revenue appears in Tally in June. You cannot see, in real time: what is owed, by whom, since when, and what each client is actually worth.

**6. Reports are built by hand at month-end.**
By the time the report exists, it is stale. The forward-looking view — the pipeline — does not exist as a report at all.

**7. Contract staffing is the deepest gap.**
Timesheets on WhatsApp or Excel, invoices raised separately, payroll run separately, margin unknown until someone adds it up afterwards. And if the numbers are wrong, the agency (as the employer) carries the consequences.

The pattern behind all of this:

- There is no **one home** for the business's records.
- The **communication** (WhatsApp, email) is where the work happens — but it is not connected to any record.
- The **fee agreed** with the client at the start is not the **fee invoiced** at the end — they are tracked in different places.
- Everyone uses the **same words** ("shortlisted", "submitted", "interviewed") to mean **different things**.

Every feature in the software traces back to fixing one of these four. If a feature does not fix one of them, it belongs to a later step — it is not the point.

---

## 3. The journeys

This is the part that matters most, because this is how the business actually runs. Each journey has a simple picture and a plain walkthrough.

### Journey 1 — How a CV on a laptop becomes a joined employee

```mermaid
flowchart TD
    A["Client asks: we need 3 Java developers"] --> B["Requirement recorded: role, budget, fee agreed"]
    B --> C["Recruiter finds candidates — Naukri, LinkedIn, referrals"]
    C --> D["Recruiter screens: phone call, notes"]
    D --> E["Best CVs sent to the client"]
    E --> F{"Client says"}
    F -->|"No, with a reason"| C
    F -->|"Shortlist"| G["Interviews scheduled"]
    G --> H{"Interview result"}
    H -->|"No"| C
    H -->|"Yes"| I["Offer released"]
    I --> J{"Candidate decides"}
    J -->|"No"| C
    J -->|"Yes"| K["Candidate joins"]
    K --> L["Placement confirmed. Fee calculated. Invoice raised."]
    L --> M["Guarantee clock starts — usually 90 days"]
    M --> N{"Candidate leaves within the window?"}
    N -->|"Yes"| O["Agency replaces free, or refunds"]
    N -->|"No"| P["Done. Placement closed."]
```

**In plain words:**

1. The client tells you they need to hire. Today that lands as a WhatsApp message. In the software it becomes a proper record: the role, the salary range, and — crucially — the fee you agreed, stored at that moment (Section 4 explains why that matters).
2. The recruiter goes hunting: Naukri, LinkedIn, referrals. The software remembers where each candidate came from.
3. The recruiter calls the candidate and makes notes. In the software those notes are visible to the team, not stuck in a notebook.
4. The best CVs go to the client from the software, so there is a record of exactly what was sent and when.
5. The client replies yes or no. In the software a "no" comes with a reason (too expensive, wrong skills, wrong location) — so the same mistake is not repeated next month.
6. Interviews: scheduled in one place, reminders go out automatically, no double-booking.
7. The offer is recorded with the salary breakdown and joining date, so the gap between "offer accepted" and "joined" is tracked. That gap is where candidates silently disappear today.
8. Joining: the moment a candidate joins, the fee is calculated and the invoice is drafted. Nobody has to wait for the accountant to notice.
9. The 90-day guarantee clock starts on its own. If the candidate leaves inside that window, the replacement or refund obligation comes out of the record, not out of memory.

### Journey 2 — A recruiter's day

1. Log in → one screen: today's interviews, follow-ups due, candidates waiting for the client's feedback.
2. Open a requirement → see how many candidates are at each stage.
3. Search candidates by skills, experience, salary band → open a profile.
4. Upload a CV → the software reads it and fills the fields (name, phone, skills, experience) → the recruiter confirms or corrects.
5. Send to the client → the email goes out from a template → the candidate moves to "sent to client".
6. The client replies through their portal (that arrives later in the build) → the stage updates on its own.

The software must follow one hard rule: **every step above is at most three clicks from the previous one.** If the recruiter finds it slower than their Excel sheet, they will go back to the Excel sheet, and the product fails. This flow decides everything.

### Journey 3 — How a client's requirement becomes money

Simplest way to see it:

- The requirement is recorded, and the fee is agreed and stored **with that requirement**, at that time.
- The candidate joins → the fee is calculated from what was agreed, not re-decided later.
- The invoice goes out on its own: fee + 18% GST + due date.
- Payments are tracked: what came in, what is late, by how many days.
- The questions you ask yourself today — which client pays on time, which client is profitable, what is each client worth — become answers on a screen.

### Journey 4 — The monthly money cycle (contract staffing)

```mermaid
flowchart TD
    A["Worker deployed to a client site"] --> B["Timesheet filled — weekly or monthly"]
    B --> C{"Client approves the hours?"}
    C -->|"No"| D["Corrected and sent again"]
    D --> C
    C -->|"Yes"| E["Timesheet locked — cannot be edited"]
    E --> F["Client invoiced for the hours"]
    E --> G["Payroll run for the worker: salary + PF + ESI + tax deductions"]
    G --> H["Payslip generated"]
    F --> I["Client pays"]
    H --> J["True margin known: bill rate minus pay, minus statutory costs"]
    I --> J
```

**In plain words:** a worker is placed at a client's site, on your payroll. They submit a timesheet. The client confirms the hours. Those confirmed hours become two things at once: an invoice to the client, and a payroll entry for the worker. The worker gets a payslip with the right deductions. And you finally see the true margin on that contract — not bill rate minus pay, but after the cost of PF, ESI, insurance and gratuity (Section 4 explains that difference, because it is the difference between a profitable contract and an expensive one).

### Journey 5 — The worker's phone

A person working at a client's site, paid by you, should be able to — without calling anyone:

- see this month's payslip
- check their leave balance and apply for leave
- mark their attendance
- see their documents (offer letter, ID proof)

Today every one of those is a phone call to your HR. The point of the software is to take that workload off HR entirely.

---

## 4. How the software makes the business money

Two revenue models today. Both must work in the software, because reports and invoices are only correct if the money rules are written down.

### The main one — Permanent placement

You find a candidate. The client hires them permanently. The client pays you a fee.

- The fee is usually a percentage of the candidate's annual salary (CTC). Typical range: 8.33% to 20%.
- Example: the candidate's salary is ₹12,00,000 a year, the fee agreed at 10% → the fee is ₹1,20,000, plus 18% GST.
- Invoiced when the candidate joins (most clients) or when the offer is accepted (some clients).
- Payment usually arrives 30 to 60 days after the invoice.
- If the candidate leaves within 90 days, you replace them for free — or refund part or all of the fee, according to the agreement. This is the "guarantee period".

**Why the software is strict about this:** the fee is stored **as it was agreed when the requirement was taken** — never re-decided at invoicing time. If a client's fee changes next year, last year's invoices must not silently change with it. The agreement is a living record with dates, not a single number sitting on a client's profile. One wrong fee on a big placement is real money.

### The second one — Contract staffing (deployed workers)

Here the worker is on **your payroll**. You are the employer of record, with everything that carries: PF, ESI, professional tax, insurance, labour law. This is decided, not optional.

You charge the client a "bill rate" and pay the worker a "pay rate". The gap is your margin. But the gap is smaller than it looks.

Worked example (the numbers below are illustrative, not your actual figures):

| Item | Amount |
|---|---|
| You bill the client per month | ₹50,000 |
| You pay the worker per month | ₹40,000 |
| Looks like margin | ₹10,000 — about 20% |
| Now add: employer PF, ESI, gratuity accrual, insurance premium | about ₹5,500 |
| **True margin** | **about ₹4,500 — about 9%** |

The software always shows **both numbers**: the "naive margin" and the "true margin after statutory costs". A contract that looks like 22% on pay alone can be 15% once PF, ESI, insurance and gratuity are loaded. A contract you cannot see the true cost of is a contract you cannot price.

### The third one — Retained roles (later step)

Senior searches are often paid in instalments (for example 30% on start, 30% on shortlist, 40% on joining). The software is designed to hold this from day one, so nothing has to be rebuilt later.

---

## 5. Who sees what

Every person who logs in sees only their part of the business. Not an afterthought — a client's trust depends on it.

| Who | What they see and do |
|---|---|
| **You (the owner)** | Everything: all clients, all candidates, all money, all reports. Your brand settings. Who else can log in. |
| **Office admin** | Manage users, clients, requirements, reports. Cannot change the subscription. |
| **Recruiter** | Their own requirements, their own candidates, their own pipeline. (A setting decides whether they see colleagues' records too.) |
| **Sourcing team** | Can add and screen candidates — but not send them to clients or release offers. |
| **Account / client manager** | Their clients: agreements, rates, feedback. Their clients' pipeline. |
| **Accounts person** | Invoices, payments, margin, payroll — but not candidate details. |
| **Your client (their own login)** | The candidates you shared with them, their feedback, interview schedules — sitting under **your** brand, not ours. |
| **Candidate (their own login)** | Their own profile, their application status, interview details. |
| **Deployed worker (their own login)** | Their payslip, attendance, leave, documents. |
| **Support team (us)** | Can help fix problems — only through a logged, time-limited access that you are notified about. Never silent. |

---

## 6. What the software will deliberately **not** do

Honest boundaries matter. Each of these is either someone else's product or a regulated business of its own. The software connects to them; it does not become them.

- **Not a job board.** Naukri, LinkedIn and Indeed remain where candidates are found. The software imports from them and keeps the record.
- **Not your accounting system or your tax filing.** It produces correct invoices and payroll data, and tracks challans and deadlines — but your accountant stays in Tally or Zoho Books, and the returns get filed there.
- **Not a background-verification or skill-testing vendor.** Those stay with specialist vendors; the software links to them.
- **Not a video-calling platform.** Meet, Zoom and Teams do that; the software can create the link for you.
- **Not a payment processor or a lender.** Payment gateway links, yes. Lending, no.
- **Not biometric hardware.** It reads from the devices you already have.

---

## 7. The build plan, step by step

Value arrives in stages. Each one ends with something you can see and use.

### Step 0 — A clickable prototype (about 4-6 weeks)
The whole flow on screen with dummy data: requirement → candidate → client → interview → offer → joining. Clickable but not real yet (no passwords, no live data).
**At the end you will see:** whether the flow matches how your agency actually works — and you can correct it before a single line of real code is written. We also walk it through with 3 other agency owners, to check it is not only *your* way of working.

### Step 1 — The core your own agency runs on (about 3-4 months)
Clients and agreements, requirements, candidates and CVs, the pipeline, interviews, offers, placements and fees, dashboards and reports — the recruitment engine, real this time, with real data.
**At the end you will see:** your agency running 10 real placements end to end in the software, with no spreadsheet running in parallel.

### Step 2 — Clients and money (about 2-3 months)
Client portal (shortlists and feedback, under your brand), candidate portal, e-signature, invoices and payment tracking, subscription billing for other agencies, white-label domain.
**At the end you will see:** 3 other agencies paying to use it, each with their own clients sitting in their own portal.

### Step 3 — Contract staffing and payroll (about 3-4 months)
Contracts, rate cards, timesheets, true margin, monthly payroll with PF, ESI, professional tax, TDS and gratuity, insurance, challans and records, compliance documents.
**At the end you will see:** one full month of a contract worker — timesheet → payslip → PF/ESI paid → invoice paid by the client — run inside the software.

### Step 4 — The workforce side (about 2-3 months)
Employee records for everyone on your payroll, onboarding documents, attendance, shifts, leave, self-service for workers, exit and full-and-final settlement.
**At the end you will see:** workers handling their own payslip and leave on their phone — and HR not fielding those calls.

### Step 5 — People performance (about 2-3 months)
Goals and appraisals, training, announcements, surveys, HR helpdesk, expense claims.

### Step 6 — Growth and polish (ongoing)
Smart candidate matching, job-board links, WhatsApp messages, mobile app, vendor portal.

One honest note: **contract staffing (Step 3) is roughly as much work as everything before it.** It sits there on the plan not because it matters less — it is where a big share of the staffing business's income lives, and where the biggest compliance risks sit — but because it deserves its own full stage.

---

## 8. The questions only you can answer

These are not a quiz. They are the things that decide what gets built, and most of them are about how the business runs today, not about technology. "We haven't decided" is a perfectly good answer; it changes the plan too.

The fastest way to answer is to talk through one real example of each: one real placement, one real deployment, one payroll month, one bad month. A real example tells us more than any definition.

### How the business runs today

1. What tools does the agency use today, and what is the single most painful part of the process?
2. Walk me through the last three placements: who did what, in what order, in which tool?
3. Walk me through one contract deployment, from the client's phone call to the salary landing in the worker's account.
4. What does a recruiter do between login and logout? What do they do most often?
5. What do you check every day, and what do you check at month-end?
6. What breaks most often, and what does it cost when it does?

### Hiring and placement

7. What stages does a candidate actually pass through, in your own words?
8. What must be true before you send a candidate to a client, and what would you never send?
9. When two recruiters hold the same candidate, or the candidate is already with another client, what is the rule?
10. How do you set the fee, and do you invoice on joining or on offer acceptance?
11. What happens when a placed candidate leaves within 60 days — what do you do, and what does the client expect?
12. Who gives interview feedback, and what do you do with it after the interview?

### Contract staffing and payroll

13. How do you price a contract — hourly, daily, monthly — and how do you work out your margin?
14. How does attendance reach you today (device, phone punch, paper register), and who confirms the hours before you invoice?
15. What is the pay cycle, and what happens when a client approves a timesheet after the salary cut-off?
16. Which statutory items do you handle — PF, ESI, professional tax, gratuity, insurance — and who does them today?
17. Do you pay staff before the client pays you? For how long?
18. What should a deployed worker be able to do on their own phone?

### Managing people and clients

19. How do you onboard a worker before their first day — which documents, and who checks them?
20. What do you do when a worker does not turn up, or leaves without notice?
21. What does a client ask you for that takes the longest to produce?
22. Which client or worker problem repeats every month?

### What the product must be

23. If this product did one thing perfectly, what should that one thing be?
24. What must it never allow to happen — duplicates, wrong fees, unapproved payments, data leaks?
25. Who else will use it — team, clients, workers — and what should each of them see?

---

## 9. A short word list

Only the words you will actually hear in meetings about this product.

| Word | What it means here |
|---|---|
| ATS | "Applicant Tracking System" — software that tracks candidates against open roles. The hiring engine. |
| Pipeline | The stages a candidate moves through: applied → screened → sent to client → shortlisted → interview → offer → joined. |
| CRM | The client side: who the client is, what was agreed, what was sent, what they said back. |
| HRMS | Software for managing employees — records, attendance, leave, documents, payslips. |
| Payroll | The monthly run that calculates and pays salaries, minus deductions like PF and tax. |
| CTC | Cost to Company — a candidate's total annual compensation, including benefits. |
| Placement | A confirmed hire. You invoice a fee for it. |
| Fee | The money the client pays you when one of your candidates joins them permanently. Usually a percentage of the candidate's annual salary. |
| Statutory / compliance | Government-mandated duties: PF, ESI, professional tax, gratuity, insurance, registrations, filings. "Employer" duties. |
| Bill rate | What you charge the client for a deployed worker, per hour, day or month. |
| Pay rate | What you pay the worker. Bill rate minus pay rate, minus statutory costs, is your margin. |
| Margin | What is left after every real cost. Two versions exist: the simple one, and the true one after PF, ESI and insurance. The software always shows both. |
| Guarantee period | Usually 90 days. If your placed candidate leaves in that window, you replace them free or refund. |
| Time to hire | Days from "requirement opened" to "candidate joined". |
| Time to fill | Days from "requirement opened" to "offer accepted". |
| PF | Provident Fund — retirement savings. Part comes from the worker's salary, part is the employer's cost, by law. |
| ESI | Employees' State Insurance — health insurance for lower-paid workers, with employer and employee contributions. |
| Gratuity | A payment an employee earns after five years of continuous service, accrued monthly as a cost. |
| GST | Goods and Services Tax — the 18% tax added to your service fees on an invoice. |
| TDS | Tax Deducted at Source — tax a client can cut from your fee before paying you. |
| PO | Purchase Order — the client's own document that authorises an invoice. |
| Vendor | A sub-agency that supplies candidates to you. |
| Portal | A login for someone outside your team — a client sees their shortlists, a worker sees their payslip — under your brand. |

---

## A note on the rest

Everything above is the business truth of the product. The technical detail — every requirement with an ID, every data table, every security rule — lives in the full **Business Requirements Document** in the same folder. It is written for the developer. This guide is for you.

If anything in this document does not match how your business actually runs, that is not a wording problem — it is a decision, and Section 8 is where those decisions get written down.