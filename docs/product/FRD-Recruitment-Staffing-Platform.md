# Functional Requirements Document (FRD)

## All-in-One Recruitment, Staffing & Workforce Platform (working title: TBD)

| Field | Value |
|---|---|
| Document type | Functional Requirements Document |
| Version | 1.0 — Draft for review |
| Date | 6 December 2026 |
| Author | Product / Business Analysis |
| Status | Draft — pending answers to Section 6 (open questions) |
| Sources | BRD v0.5 (`BRD-Recruitment-Staffing-Platform.md`); `Questioneries .docx` — 25 discovery questions with as-is answers |
| Reviewers | Founder, development partner, legal/tax advisor |

### How to read this document

- Section 1 maps the roles discovered in the questionnaire to the BRD role model.
- Section 2 is the requirement catalogue. Every requirement has an ID (`FR-…`), a priority, a delivery phase, and the source it came from (`Q-xx` = questionnaire answer; `BRD x.y` = existing BRD section).
- Section 3 is the business-rule catalogue (`BR-…`) — the exact numbers and gates the business confirmed (cycles, SLAs, wage ceilings, formulas, submission gates).
- Sections 4–6 cover non-functional requirements, assumptions, and open questions.

### Priority definitions (MoSCoW)

| Priority | Meaning |
|---|---|
| **M** — Must | Cannot launch without it. |
| **S** — Should | Important, workaround exists. |
| **C** — Could | Nice to have; deferred under pressure. |
| **W** — Won't | Out of scope for the stated phase; recorded so nobody assumes it exists. |

### Phases

| Phase | Modules delivered |
|---|---|
| 0 — Prototype | Clickable UI across M1, M2, M3, M5 |
| 1 — MVP | M1 CRM, M2 ATS, M3 Placement, core M9 Analytics, M10 Platform |
| 2 — Client-facing and money | M7 Billing, M8 Portals, subscription billing |
| 3 — Contract staffing and payroll | M4 Contract staffing, M6 Payroll & compliance |
| 4 — Workforce HRMS | M5 full (employee master, onboarding, docs, self-service) |
| 5 — Performance and engagement | M11, M12 |
| 6 — Scale | Integrations, mobile app, vendor portal, AI matching |

---

## 1. Roles

The questionnaire (Q-25) defines seven operating roles. The BRD defines the platform role model. Both must coexist:

| Questionnaire role (Q-25) | Maps to BRD role | Additional access the questionnaire requires |
|---|---|---|
| HR – Head Office | Agency Admin / HR-Payroll Admin | Attendance approval authority, payroll MIS, all-agency visibility, compliance and reporting |
| Agency HR | HR / Payroll Admin (scoped to the agency) | Onboarding, documentation, attendance, leave, payroll coordination for that agency's workforce |
| Operations Team | Client Manager / Account Manager + operations views | Deployment details, attendance, leave, **location-wise manpower data** (Q-22, Q-25) |
| Recruitment Team | Recruiter / Sourcing | Vacancies, CV screening, interview status, selection, joining updates |
| Finance Team | Finance | Salary sheets, invoices, billing, payment status, F&F settlements |
| Management / CHRO | Tenant Owner | Overall MIS, manpower strength, recruitment status, compliance, payroll summaries, performance reports |
| Deployed Employees | Deployed Employee (portal) | Personal details, mobile attendance marking, leave applications, salary slips, attendance history |
| *(new)* Platform Admin | Platform Admin | Tenant/subscription administration only; no tenant PII access without consent |

### Two-level operating model (from the questionnaire answers)

The answers describe an organisation where **Head Office oversees several empanelled agencies** (Q-08: "information … collected from multiple agencies"; Q-14: "All agencies have their respective HRMS portals"; Q-22: agency-caused leave/location data errors). The platform therefore must support, inside a tenant:

1. **Agency master** (partner / sub-vendor entity) — each empanelled agency, its contacts, its onboarding/attendance/payroll responsibilities, and its performance.
2. **Scoped users** — Agency HR users see only their own agency's workforce; Head Office users see all agencies.
3. **HQ approval steps** — attendance finalization and payroll approval sit with the Head Office (Q-14), not the agency, even when the agency submits the data (Q-15).

The multi-tenant SaaS model of the BRD (each agency as a tenant buying the product) is preserved as a separate, parallel structure: agencies-as-partners (inside a tenant) and agencies-as-tenants (buying the SaaS).

---

## 2. Functional requirements

Format: `ID | Requirement | Priority | Phase | Source`

### 2.1 M10 — Platform, tenancy and administration

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-PLT-01 | Tenant has unique slug, branding and custom domain; founder's brand never shown to the tenant | M | 1 | BRD 8.1 |
| FR-PLT-02 | User management with roles from Section 1, invitation, activation, deactivation | M | 1 | BRD 8.2, Q-25 |
| FR-PLT-03 | Role-based access control enforced at record level (agency scope, client scope, own-records scope) | M | 1 | Q-24, Q-25 |
| FR-PLT-04 | Immutable audit log: every create/update/approval records actor, timestamp, old and new values; salary and attendance fields are logged with reason codes | M | 3 (M for payroll-critical fields) | Q-24 |
| FR-PLT-05 | Masters: agency, client, client site/location, position/designation, department, cost centre, document type, leave type, notification templates | M | 1 | Q-03, Q-25 |
| FR-PLT-06 | Agency master with contacts, empanelment status, and per-agency performance records | M | 3 | Q-08, Q-14 |
| FR-PLT-07 | Data import from spreadsheets and legacy HRMS (Hamara HR / HR Stop exports) with validation and duplicate report | S | 3 | Q-01 |
| FR-PLT-08 | Tenant-scoped configuration: attendance/payroll cycles, SLA windows, escalation matrix, statutory parameters | M | 3 | Q-15 |

### 2.2 M1 — CRM and client management

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-CRM-01 | Client master: code, name, GSTIN, billing address, SPOC contacts, sites/locations | M | 1 | Q-03, Q-10 |
| FR-CRM-02 | Client requirement (job) capture: position, skills, experience, job criteria, number of positions, client, budget, bill rate, client, fee terms | M | 1 | Q-03 |
| FR-CRM-03 | Requirement status: open / on hold / closed; ageing view used for daily management MIS | M | 1 | Q-05 |
| FR-CRM-04 | Versioned client agreement: fee model (fixed or % of annual CTC), payment terms, replacement guarantee terms, invoicing trigger | M | 1 | Q-10 |
| FR-CRM-05 | Fee, guarantee period and invoicing trigger are frozen onto the placement record at requirement stage; historical records never recalculated on client rate change | M | 1 | BRD 6.1 |
| FR-CRM-06 | Client contact portal access (see M8): requirements, shortlists, feedback, interview schedule | S | 2 | BRD 5.1 |

### 2.3 M2 — Recruitment (ATS)

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-ATS-01 | Job/vacancy creation with approval workflow before publishing (only approved vacancies are posted) | M | 1 | Q-04 |
| FR-ATS-02 | Candidate master: contact details, skills, experience, expected salary, current/previous salary, source, owning recruiter, resume | M | 1 | Q-08 |
| FR-ATS-03 | Centralised candidate database with ownership, submission dates and status; the single source that prevents duplication across recruiters and agencies | M | 1 | Q-09 |
| FR-ATS-04 | Duplicate detection on candidate create/submit (phone, email, PAN, resume hash, name+DOB); warn, block or merge per rule, flag the duplicate for resolution | M | 1 | Q-09 |
| FR-ATS-05 | Pipeline stages exactly as operated: CV Sourcing & Application → CV Screening → Initial Coordination → Interview Scheduling → Interview & Evaluation → Selection → Salary Negotiation → Offer Release → Offer Acceptance & Joining Confirmation → Documentation & KYC → Onboarding & HRMS Registration | M | 1 | Q-07 |
| FR-ATS-06 | CV screening: shortlist/reject with reason code; bulk actions for recruiters | M | 1 | Q-02, Q-04 |
| FR-ATS-07 | Interview scheduling: interviewer/lhiring team, mode, slot, reminders; calendar view | M | 1 | Q-02, Q-04 |
| FR-ATS-08 | Standardised interview feedback form capturing: candidate name, position, interviewer details, technical and functional assessment, overall performance and suitability, selection/rejection status, remarks | M | 1 | Q-12 |
| FR-ATS-09 | Candidate submission to client is **gated**: system blocks submission until the pre-submission checklist is complete AND eligibility criteria are met (see BR-SUBMIT-01) | M | 1 | Q-08 |
| FR-ATS-10 | POP follow-up engine: automated reminders to candidates for offer acceptance and date-of-joining confirmation until POP is confirmed | M | 1 | Q-02 |
| FR-ATS-11 | Recruitment MIS feed: source of hire, interview/selection status, daily progress — feeding FR-AN-01 | M | 1 | Q-04, Q-05 |
| FR-ATS-12 | Job posting to external platforms (Naukri, LinkedIn, Indeed) via integration | C | 6 | BRD 7.4 |

### 2.4 M3 — Placement and permanent fees

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-PLC-01 | Offer letter generation with the agreed salary structure; release only after required approvals (see BR-OFFER-01) | M | 1 | Q-02, Q-03 |
| FR-PLC-02 | Placement record: candidate, client, requirement, agreed CTC, fee arrangement (as frozen at requirement stage), offer date, joining date, HRMS ID | M | 1 | Q-03, Q-10 |
| FR-PLC-03 | Placement fee calculation: fixed fee or % of annual CTC per the client agreement; fee visible before joining is marked | M | 1 | Q-10 |
| FR-PLC-04 | Invoice trigger per agreement: on joining (default) or on offer acceptance/milestone | M | 2 | Q-10 |
| FR-PLC-05 | Replacement-guarantee tracking: guarantee window per agreement, expiry alerts, free-replacement search triggered automatically when a guaranteed placement exits inside the window | M | 2 | Q-11, BRD 6.1 |
| FR-PLC-06 | Refund/clawback obligation recorded per agreement when guarantee candidate is not replaced | S | 2 | Q-11 |

### 2.5 M4 — Contract staffing and deployment

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-CS-01 | Deployment record: employee, client, position, site/location, start date, salary structure, bill rate, status (active/ended) | M | 3 | Q-03 |
| FR-CS-02 | Deployment request pipeline mirroring the operating sequence: client requirement → CV shortlist shared with client → salary negotiation → Head approval → offer release → onboarding confirmation (see BR-DEPLOY-01) | M | 3 | Q-03 |
| FR-CS-03 | Salary negotiation: record candidate expectation vs client budget, proposed package, commercial terms; route for approval to the concerned Head | M | 3 | Q-03 |
| FR-CS-04 | Offer release is blocked until Head approval is recorded; approval and approver are audit-logged | M | 3 | Q-03 |
| FR-CS-05 | Employee ID (HRMS ID) is generated on onboarding confirmation; employee record is created from the placement — no re-entry of candidate data | M | 3 | Q-03 |
| FR-CS-06 | Attendance and leave management per M5, per deployment; site/location stored and validated on every attendance record | M | 3 | Q-03, Q-22 |
| FR-CS-07 | Contract cost model: employee cost (salary, statutory benefits), statutory costs (PF, ESIC, bonus, gratuity, professional tax), administrative/recruitment costs, service charge, taxes | M | 3 | Q-13 |
| FR-CS-08 | Margin calculation: contract price = total cost + service charges + applicable taxes; margin % = (selling price − total cost) ÷ selling price × 100; show margin before and after statutory load | M | 3 | Q-13, BRD 6.2 |
| FR-CS-09 | Deployment status dashboard: manpower strength, location-wise deployment, open vs filled positions per client | M | 3 | Q-05, Q-25 |

### 2.6 M5 — Workforce HRMS: onboarding, documents, attendance, leave, exit

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-WF-01 | Onboarding checklist per new joiner with the pre-joining document set (see BR-DOC-01); join date cannot be set complete until the checklist is complete | M | 3 | Q-19 |
| FR-WF-02 | Document capture, storage, classification, expiry tracking (PAN, Aadhaar, bank, education, UAN, salary slips, insurance details incl. spouse/children) | M | 3 | Q-08, Q-19 |
| FR-WF-03 | KYC and verification workflow: KYC verified, BGV status, police verification status — each with outcome date, vendor and remarks; required before client submission of candidates and tracked through deployment | M | 3 | Q-08 |
| FR-WF-04 | Employee master with unique identifiers (employee/HRMS ID, PAN, Aadhaar, bank account); duplicate employee creation blocked | M | 3 | Q-24 |
| FR-WF-05 | Site/location assignment with mandatory validation against client site master; wrong-location events surfaced on the monthly leave/attendance exception report | M | 3 | Q-22 |
| FR-WF-06 | Mobile self-service attendance: daily check-in and check-out from the phone, with timestamp and site/location; late/missing punch handling | M | 4 | Q-18 |
| FR-WF-07 | Leave: policy setup, leave application, approval by Agency HR or Head Office per policy, balances, and a leave tracker that reconciles leave against attendance monthly | M | 4 | Q-18, Q-22 |
| FR-WF-08 | Attendance history and attendance regularization requests from employee self-service | S | 4 | Q-18 |
| FR-WF-09 | Attendance cycle 22nd → 21st; payroll cycle 1st → 31st (configurable per tenant, defaults per BR-ATT-01/BR-PAY-01) | M | 3 | Q-15 |
| FR-WF-10 | Attendance submission by the agency; review/verification and final approval by Head Office HR; pending or delayed approvals tracked with follow-up | M | 3 | Q-14, Q-15 |
| FR-WF-11 | Automatic monthly attendance report generation and reconciliation/closure (the "one thing done perfectly") — daily check-in/check-out rolled up to a monthly attendance sheet, exceptions listed, closure locked for payroll | M | 3 | Q-23 |
| FR-WF-12 | Absenteeism / no-notice-absence workflow: warning letter → follow-up communication → escalation → resignation request after 7 days without response → exit process (automated timers and templates) | M | 3 | Q-20 |
| FR-WF-13 | Exit process: resignation/termination, last working day (LWD) update in HRMS, exit formalities checklist, exit documentation | M | 3 | Q-03, Q-20 |
| FR-WF-14 | F&F settlement run separately from monthly salary: auto-compiled statement, 2-day SLA timer, escalation on breach, settlement recorded against the exit | M | 3 | Q-03 |

### 2.7 M6 — Payroll and compliance

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-PAY-01 | Payroll run per cycle from finalized attendance: salary structure, payable days, overtime/arrears, deductions | M | 3 | Q-03 |
| FR-PAY-02 | Payroll is blocked for any employee whose attendance is not finalized/approved (no payroll without verified, approved attendance) | M | 3 | Q-24 |
| FR-PAY-03 | Paysheet preparation with the finalized monthly attendance; share the paysheet with the concerned stakeholders/agencies for salary processing; version-controlled re-issue on correction | M | 3 | Q-03 |
| FR-PAY-04 | Salary disbursement is released only after the corresponding client payment is received — the disbursement step is blocked or flagged with reason "client payment pending" | M | 3 | Q-17 |
| FR-PAY-05 | Statutory computation and remittance tracking: PF via EPFO (with UAN linkage), ESIC per wage-ceiling eligibility, professional tax, TDS, gratuity accrual | M | 3 | Q-16, BRD 6.2 |
| FR-PAY-06 | Insurance management: ESIC-ineligible employees covered by applicable insurance; GPA, GMC (with eligible dependants) and WC policies with policy, coverage and enrolment records | M | 3 | Q-16 |
| FR-PAY-07 | Minimum wage compliance: state-wise minimum wage reference values; payroll warnings when a structure falls below applicable minimum wage | S | 3 | Q-16 |
| FR-PAY-08 | Statutory compliance calendar (PF/ESIC/PT due dates) with reminders; document repository; challenge/declaration tracking (Challans, ECR) | M | 3 | Q-16, BRD 14.2 |
| FR-PAY-09 | Payslips to employees via self-service; payslip history available | M | 4 | Q-25 |
| FR-PAY-10 | Payroll MIS: headcount, gross/net, deductions, employer cost, payable vs disbursed, pending-approval ageing | M | 3 | Q-25 |

### 2.8 M7 — Billing, invoicing and receivables

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-BIL-01 | Client invoice generation: placement fee invoices (fixed or % of annual CTC) and contract staffing invoices on finalized attendance/monthly in arrears; GST 18% with GSTIN, SAC, place of supply | M | 2 | Q-10, BRD 6.2 |
| FR-BIL-02 | Invoice timing per agreement: after candidate joining or agreed milestone; contractual credit period tracked | M | 2 | Q-10 |
| FR-BIL-03 | Payment recording including TDS deducted under Section 194J; receipt allocation against invoices; receivable ageing | M | 2 | BRD 6.1 |
| FR-BIL-04 | F&F settlement billed as a separate settlement, not inside the monthly salary cycle | M | 3 | Q-03 |
| FR-BIL-05 | Margin reporting per deployment/contract combining billing, payroll cost and statutory cost | S | 3 | Q-13, BRD 11.11 |

### 2.9 M8 — Portals

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-POR-01 | Deployed employee self-service (mobile-first PWA): personal details, attendance marking (check-in/out), leave application and tracking, attendance history, regularization requests, salary slips | M | 4 | Q-18, Q-25 |
| FR-POR-02 | Candidate portal: application status, interview schedule, offer accept/decline, document upload, KYC submission | S | 2 | BRD 5.1 |
| FR-POR-03 | Client portal: shortlists/profile review, interview feedback, schedule, offer approval (where configured) | S | 2 | BRD 5.1 |
| FR-POR-04 | Agency/partner portal: submitted attendance, payroll coordination, document and compliance submissions | S | 3 | Q-14, Q-25 |

### 2.10 M9 — Analytics, MIS and dashboards

| ID | Requirement | Priority | Phase | Source |
|---|---|---|---|---|
| FR-AN-01 | Daily management MIS: number of open positions, positions closed against requirements, daily recruitment progress, pending positions, interview and selection status | M | 1 | Q-05 |
| FR-AN-02 | Month-end consolidated recruitment MIS: position/designation, candidate salary structure, experience, date of joining, KYC documentation status, insurance details, position-wise hiring and closure status | M | 1 | Q-05 |
| FR-AN-03 | Attendance & leave MIS: cycle-wise attendance summary, pending approvals ageing, leave tracker exceptions, location-wise manpower | M | 3 | Q-05, Q-22, Q-25 |
| FR-AN-04 | Compliance MIS: PF/ESIC/insurance coverage status, expiring policies, missing documents | S | 3 | Q-16 |
| FR-AN-05 | Finance MIS: invoices, payments, receivable ageing, payroll payable, F&F settlements | S | 3 | Q-25 |
| FR-AN-06 | Scheduled report delivery (email) for daily and month-end packs | S | 3 | BRD 11.13 |
| FR-AN-07 | CHRO dashboard: manpower strength, recruitment status, compliance status, payroll summaries in one view | S | 4 | Q-25 |

### 2.11 Guardrails the product must enforce (Q-24)

Q-24 is a list of things the product "must never allow". Each is a functional guard:

| ID | Guard | Enforced by |
|---|---|---|
| FR-GRD-01 | No unauthorized changes: role-restricted edit rights, approval on sensitive changes, all changes audit-logged | FR-PLT-03, FR-PLT-04 |
| FR-GRD-02 | No incorrect attendance: attendance locked after finalization; corrections only via regularization/approval with reason; duplicates rejected | FR-WF-11, FR-WF-08 |
| FR-GRD-03 | No duplicate employee entries: unique-identifier checks at onboarding | FR-WF-04 |
| FR-GRD-04 | No payroll without verified, approved attendance: payroll gate | FR-PAY-02 |
| FR-GRD-05 | No salary disbursement before client payment: disbursement gate | FR-PAY-04 |
| FR-GRD-06 | No candidate submission before the verification checklist: submission gate | FR-ATS-09, BR-SUBMIT-01 |
| FR-GRD-07 | No offer release without Head approval on contract deployments | FR-CS-04 |

---

## 3. Business rules

| ID | Rule | Source |
|---|---|---|
| BR-SUBMIT-01 | Before a candidate is submitted to a client, the record must contain: updated CV with relevant qualifications/experience; expected and agreed salary; previous salary slips (where applicable); required KYC documents; BGV status; police verification status (where applicable) — and the profile must meet the client's eligibility criteria | Q-08 |
| BR-DOC-01 | Documents required before a worker's first day: CV, PAN, Aadhaar, bank account details, insurance details (spouse, child 1, child 2 where applicable), educational certificates, previous employment/experience documents, UAN, previous salary slips | Q-19 |
| BR-OFFER-01 | Offer letter release follows Head approval of the proposed salary and commercial terms on contract deployments; agency acts only when instructed | Q-03 |
| BR-DEPLOY-01 | Deployment sequence: client requirement → CV shortlist shared → salary negotiation → Head approval → offer release → onboarding confirmation → HRMS ID creation → attendance & leave → exit/LWD update → attendance finalization → paysheet sharing → salary disbursement after client payment | Q-03 |
| BR-ATT-01 | Attendance cycle runs from the 22nd of every month to the 21st of the following month | Q-15 |
| BR-PAY-01 | Payroll cycle runs from the 1st to the 31st of every month | Q-15 |
| BR-ATT-02 | Attendance flow: agency submits via HRMS portal → Head Office HR reviews and verifies → Head Office HR gives final approval; delayed approvals are followed up for timely finalization | Q-14, Q-15 |
| BR-PAY-02 | Payroll may not be processed on unverified/unapproved attendance | Q-24 |
| BR-DISB-01 | Employee salaries are released only after the corresponding client payment is received | Q-17 |
| BR-FF-01 | F&F settlement is separate from regular monthly salary and must be completed within 2 days of the last working day, with exit formalities and documentation | Q-03 |
| BR-ABS-01 | Absence without intimation: warning letter/absenteeism notice → follow-up communication → continued absence → resignation request after 7 days without response → processing per company policy and exit formalities | Q-20 |
| BR-STAT-01 | Statutory scope handled by the agency: PF via EPFO; ESIC within the prescribed wage ceiling (₹21,000/month; ₹25,000 for persons with disabilities); insurance coverage for employees not covered by ESIC; GPA per agreed policy; GMC per agreed policy including eligible dependants; WC policy; state-wise minimum wages | Q-16 |
| BR-FEE-01 | Placement fee is fixed or a percentage of the candidate's annual CTC, mutually agreed per client agreement; invoiced after candidate joining or the agreed milestone; payment per contractual credit period | Q-10 |
| BR-GUAR-01 | If a placed candidate leaves during the guarantee period, F&F is processed per exit/contract terms; replacement or refund obligation is per the agreement | Q-11 |
| BR-PRICE-01 | Contract price = total cost + service charges + applicable taxes. Total cost includes employee cost (salary, wages, statutory benefits), statutory costs (PF, ESIC, bonus, gratuity, professional tax), administrative costs | Q-13 |
| BR-MARGIN-01 | Profit margin % = (selling price − total cost) ÷ selling price × 100 | Q-13 |
| BR-DUP-01 | A centralised candidate database tracks ownership, submission dates and status; the same candidate submitted by two recruiters/agencies is flagged as a conflict, not silently accepted | Q-09 |
| BR-FB-01 | Interview feedback is recorded on a standardized Interview Feedback Form: candidate, position, interviewer, technical and functional assessment, overall performance/suitability, selection/rejection status, remarks | Q-12 |
| BR-GEN-01 | The product must never allow: unauthorized changes, incorrect attendance, duplicate employee entries, payroll without verified attendance; ensure data security, role-based access, accurate employee and salary records, tracked changes and approvals, no duplicate payroll entries | Q-24 |

---

## 4. Non-functional requirements

| ID | Requirement | Source |
|---|---|---|
| NFR-01 | Multi-tenant isolation: every record carries tenant, agency and client scope; queries filtered by role scope server-side (not only in the UI) | BRD 12 |
| NFR-02 | Sensitive data (PAN, Aadhaar, bank, documents) encrypted at rest and in transit; document access is permissioned and audited | Q-24 |
| NFR-03 | Full auditability: every change and approval traceable with actor, timestamp, prior and new values; audit records immutable | Q-24 |
| NFR-04 | Mobile-first employee experience: attendance and leave usable on a basic smartphone over 3G/4G; tolerant of intermittent connectivity (queued submissions with client-side validation) | Q-18 |
| NFR-05 | Data accuracy controls: unique constraints, duplicate detection, validation on critical fields (salary, dates, site/location, documents) | Q-22, Q-24 |
| NFR-06 | SLA timers and escalation for F&F (2 days), attendance approval delays, POP follow-ups | Q-03, Q-15 |
| NFR-07 | Reports and MIS exportable (PDF/Excel) and deliverable by email; exact column definitions owned by the analytics module | Q-05 |
| NFR-08 | DPDP Act 2023 compliance: consent capture, purpose limitation, retention and deletion support | BRD 14.1 |
| NFR-09 | Performance: p95 page load under 2s for recruiter screens; paysheet for 1,000 employees generated within 5 minutes (indicative targets) | Product |
| NFR-10 | Availability target 99.5%; nightly backup with 30-day retention; audit logs retained per statutory and tenant policy | Product |
| NFR-11 | India INR, en-IN locale; timestamps stored in IST; cycles and statutory parameters configurable per tenant | Q-15, Q-16 |

---

## 5. Assumptions

1. The platform serves the founder's own operation first (tenant #1). The two-level model (Head Office → empanelled agencies) exists inside a tenant via the Agency master.
2. "NHIT" and the portals "Hamara HR" and "HR Stop" are the client/ecosystem's mandated HR tools. Until clarified, the product **replaces** these for the founder's agencies and **integrates/imports** where parties outside the platform must keep using them (FR-PLT-07).
3. The agency is the employer of record for contract staff; payroll and statutory obligations sit with the agency (BRD decision, confirmed by Q-16/Q-17).
4. Mobile attendance via the phone app/portal is acceptable evidence of presence; biometric integration is out of scope for the stated phases (BRD 7.4).
5. English-only UI; INR only.
6. All 25 questionnaire answers reflect the as-is process; the product deliberately automates the manual follow-up layers described in Q-01/Q-06 rather than reproducing them.

---

## 6. Open questions to confirm

| # | Question | Why it matters |
|---|---|---|
| 1 | What is "NHIT" — who mandates Hamara HR / HR Stop, and are they hard constraints or current habit? | Determines whether integration is required (FR-PLT-07) or the product is the replacement |
| 2 | Who is the product's first operator — the founder's agency alone, or a Head Office managing multiple agencies? | Confirms whether the two-level operating model is the default tenant configuration |
| 3 | Q-21 unanswered: which client request takes longest today? Confirmed candidate: employee documentation, statutory compliance records, attendance reconciliation when data is spread across agencies | Affects the priority of document/attendance tooling in the prototype |
| 4 | Guarantee period length and replacement/refund mechanics per client (typical 90 days assumed) | Drives BR-GUAR-01 automation |
| 5 | Client-side portal adoption: will clients accept reviewing shortlists in the product portal? | M8 priority |
| 6 | Attendance evidence: is GPS/geofenced mobile attendance acceptable, or is client-side confirmation needed? | M5 attendance design |
| 7 | Shift patterns (general, night shifts, multi-site) — does the 22nd–21st cycle create split shifts across attendance cycles? | Payroll edge cases |
| 8 | ESIC state-wise rules and professional tax states in scope at launch | Statutory configuration |
| 9 | Language needs for deployed employees in later phases | Portal design |
| 10 | Which existing records (candidates, employees, history) migrate into the platform at cutover, and from where? | Data migration scope |

---

*Prepared from `Questioneries .docx` (25 discovery answers) and `BRD-Recruitment-Staffing-Platform.md` v0.5. Traceability: every FR carries its source (`Q-xx` or `BRD x.y`).*