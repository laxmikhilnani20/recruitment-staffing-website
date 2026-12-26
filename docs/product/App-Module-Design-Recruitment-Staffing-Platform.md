# App Module Design

## All-in-One Recruitment, Staffing & Workforce Platform (working title: TBD)

| Field | Value |
|---|---|
| Document type | Application module design (IA, modules, data model, workflows) |
| Version | 1.0 — Draft for review |
| Date | 6 December 2026 |
| Status | Draft — aligned to FRD v1.0 and user stories v1.0 |
| Sources | FRD v1.0; User Stories v1.0; `Questioneries .docx`; BRD v0.5 |
| Related | `FRD-Recruitment-Staffing-Platform.md`, `User-Stories-Recruitment-Staffing-Platform.md` |

---

## 1. Design principles

These come directly from how the business actually operates (questionnaire answers):

1. **One thread, no re-entry.** Candidate → employee → deployed resource → attendance line → payroll line → invoice line → margin. The placement creates the employee; the deployment creates the attendance scope; the closed attendance creates the paysheet. (BRD 7.1, Q-03)
2. **Gates, not warnings, on the things that must never happen.** Submission, offer release, onboarding, payroll and disbursement are *blocked* until their preconditions pass — matching Q-24's "must never allow" list.
3. **Head Office approval sits inside agency workflows.** The agency submits; HQ verifies and approves. This is a first-class state in the attendance and payroll models, not a comment field. (Q-14)
4. **Duplicate-proof by design.** A central candidate database with ownership and a conflict flow (Q-09), and unique-identifier enforcement for employees (Q-24).
5. **Mobile-first for the deployed employee.** Attendance, leave and payslips must work on a basic smartphone over mobile data. (Q-18)
6. **Audit everything that moves money or attendance.** Every change and approval is immutable and attributable. (Q-24)
7. **Automate the monthly attendance closure.** This is the product's "one thing done perfectly": daily punches rolled into a monthly sheet, exceptions surfaced, cycle closed for payroll. (Q-23)
8. **Multi-agency by default.** An agency master, agency-scoped users, and HQ-wide views exist inside the tenant, because the operation runs several empanelled agencies under one Head Office. (Q-08, Q-14, Q-25)

---

## 2. Architecture

### 2.1 Shape

- **Multi-tenant SaaS** with row-level tenancy (`tenant_id` on every record) and defence-in-depth via database row-level security.
- **Modular monolith** at launch (one deployable API, clear module boundaries), split into services only where load demands it (documents, notifications, reporting). This keeps the cross-module continuity — the whole point of the product — cheap to implement.
- **Three front doors**: web console (recruitment, HR, finance, admin), mobile-first employee PWA, and portal surfaces for clients/candidates/agencies.
- **Durable job/queue layer** for SLA timers, reminders, report generation, import/export and integrations.

### 2.2 Component diagram

```mermaid
flowchart TB
    subgraph Clients
        W["Web console<br/>Recruitment · HR · Finance · Admin"]
        P["Employee PWA<br/>mobile attendance · leave · payslips"]
        CP["Portals<br/>client · candidate · agency"]
    end

    subgraph Platform
        API["API / BFF<br/>REST · RBAC · validation"]
        AUTH["Auth & session<br/>MFA · SSO-ready"]
        MOD["Domain modules M1–M12"]
        GATE["Gate engine<br/>submission · offer · payroll · disbursement"]
        SLA["Scheduler & SLA engine<br/>timers · escalation"]
        DOC["Document service<br/>virus scan · signed URLs"]
        NOTIF["Notification service<br/>email · SMS · WhatsApp · push"]
        REP["Reporting & exports<br/>MIS · PDF/Excel"]
        AUD["Audit log<br/>append-only"]
    end

    subgraph Data
        PG[("PostgreSQL<br/>+ row-level security")]
        RD[("Redis<br/>cache · locks")]
        OBJ[("Object storage<br/>documents")]
        Q[("Queue")]
    end

    subgraph External
        HR1["Hamara HR"]
        HR2["HR Stop"]
        GOV["EPFO / ESIC"]
        MSG["Email / SMS / WhatsApp"]
        PAY["Payment gateway"]
        ACC["Tally / accounting export"]
    end

    W --> API
    P --> API
    CP --> API
    API --> AUTH
    API --> MOD
    MOD --> GATE
    MOD --> SLA
    MOD --> DOC
    MOD --> REP
    MOD --> AUD
    MOD --> PG
    MOD --> RD
    MOD --> OBJ
    MOD --> Q
    Q --> NOTIF
    SLA --> NOTIF
    NOTIF --> MSG
    MOD --> HR1
    MOD --> HR2
    MOD --> GOV
    MOD --> PAY
    MOD --> ACC
```

### 2.3 Recommended stack

| Layer | Recommendation | Rationale |
|---|---|---|
| Web console | Next.js (React) + TypeScript + Tailwind + shadcn/ui | Fast to build, strong tables/forms, SSR for portals |
| Employee PWA | Same Next.js app, mobile routes + service worker | One codebase, installable, works on low-end phones |
| API | NestJS (Node/TS) or Spring Boot | Clear module boundaries, mature RBAC/guards, queues |
| Database | PostgreSQL 16 | Relational core fits the continuity chain; RLS; JSONB for flexible configs |
| Jobs/queue | BullMQ (Redis) or SQS | Durable SLA timers, reminders, reports |
| Search | Postgres full-text/trigram first; OpenSearch later | Candidate search at MVP scale |
| Files | S3-compatible storage with signed URLs | Encrypted PII documents |
| Reporting | In-app report builders + Metabase for ad-hoc | Exact column definitions owned by the app |
| Deploy | Containers on a managed platform; managed Postgres | Small team, low ops |
| Observability | OpenTelemetry + Sentry | Audit-adjacent tracing for money/attendance paths |

The stack is a recommendation; module boundaries and data model are the durable parts.

---

## 3. Module catalogue

| # | Module | Purpose | Key screens | Depends on | Phase |
|---|---|---|---|---|---|
| M1 | CRM & clients | Clients, sites, agreements, requirements | Client list/detail, site master, agreement versions, requirement list/detail | — | 1 |
| M2 | Recruitment (ATS) | Vacancies, candidates, pipeline, interviews, feedback, submission gate | Recruiter worklist, candidate list/profile, pipeline board, interview calendar, feedback form, submission checklist, conflict inbox | M1 | 1 |
| M3 | Placement & fees | Offers, joining, placement, fee, guarantee | Offer builder, placement list/detail, fee panel, guarantee tracker | M1, M2 | 1 |
| M4 | Contract staffing | Deployments, negotiations, approvals, site matrix, margin | Deployment board, deployment detail, approval queue, site/location matrix | M1, M3, M5 | 3 |
| M5 | Workforce HRMS | Employee master, onboarding, documents, verification, attendance, leave, exit, F&F | Employee directory/profile, onboarding checklist, document vault, verification queue, attendance calendar/console, leave management, exit & F&F | M3 | 3–4 |
| M6 | Payroll & compliance | Payroll runs, paysheets, payslips, statutory, insurance | Attendance-cycle console, payroll wizard, paysheet viewer, statutory dashboard, insurance register, compliance calendar | M5 | 3 |
| M7 | Billing & finance | Invoices, payments, TDS, receivables, margin | Invoice list/detail, payment entry, ageing, margin report | M3, M4, M6 | 2–3 |
| M8 | Portals | Client, candidate, agency, employee self-service | Employee app home, candidate portal, client shortlist review, agency submission view | M1–M7 | 2–4 |
| M9 | Analytics & MIS | Daily/month-end MIS, dashboards, scheduled delivery | Daily MIS, month-end pack, CHRO dashboard, report library, schedules | all | 1–3 |
| M10 | Platform admin | Tenancy, users, roles, masters, config, audit, import/export | Users & roles, agency master, masters, configuration, audit explorer, import wizard | — | 1–3 |
| M11 | Performance & learning | Goals, appraisals, training | (Phase 5) | M5 | 5 |
| M12 | Engagement & helpdesk | Tickets, announcements, surveys | (Phase 5) | M5 | 5 |

### 3.1 Module dependency sketch

```mermaid
flowchart LR
    M1[M1 CRM] --> M2[M2 ATS]
    M2 --> M3[M3 Placement]
    M3 --> M5[M5 HRMS]
    M5 --> M6[M6 Payroll]
    M3 --> M7[M7 Billing]
    M6 --> M7
    M4[M4 Contract staffing] --> M5
    M4 --> M6
    M4 --> M7
    M8[M8 Portals] --> M5
    M9[M9 Analytics] --> M1
    M9 --> M2
    M9 --> M5
    M9 --> M6
    M10[M10 Admin] --> M1
```

---

## 4. Navigation and information architecture

### 4.1 Web console navigation

| Area | Items |
|---|---|
| Home | Role dashboard (varies), my worklist, approvals waiting on me, alerts |
| Clients | Clients · Agreements · Sites · Requirements |
| Recruitment | Vacancies · Candidates · Pipeline · Interviews · Submissions · Conflicts |
| Placement | Offers · Placements · Guarantee tracker |
| Workforce | Employees · Onboarding · Documents · Verification · Deployments |
| Attendance | Cycles · Attendance register · Regularizations · Leave · Exceptions |
| Payroll | Payroll runs · Paysheets · Payslips · Statutory · Insurance |
| Finance | Invoices · Payments · Receivables · Margin |
| Compliance | Calendar · PF/ESIC · Policies · Minimum wages |
| Analytics | Daily MIS · Month-end · Dashboards · Reports · Scheduled delivery |
| Admin | Users & roles · Agency master · Masters · Configuration · Audit · Import/Export · Branding |

### 4.2 Role landing and primary navigation

| Role | Landing page | Primary nav |
|---|---|---|
| HQ-HR | Attendance approvals + pending items | Attendance · Payroll · Workforce · Compliance · Analytics |
| AG-HR | Agency worklist (documents, attendance, leave) | Workforce · Attendance · Leave · Documents · Payroll |
| OPS | Deployment board | Deployments · Attendance · Leave · Site matrix · Analytics |
| REC | Recruiter worklist | Requirements · Candidates · Pipeline · Interviews · Submissions |
| FIN | Finance dashboard | Payroll · Paysheets · Invoices · Payments · F&F · Compliance |
| MGT | CHRO dashboard | All areas, read-heavy · Analytics · Approvals |
| EMP | Mobile home | Attendance · Leave · Payslips · Profile |
| ADM | Admin home | Users · Masters · Configuration · Audit · Import/Export |

---

## 5. Permission model

Two axes: **role** and **data scope**. Scope values: `tenant`, `agency`, `client`, `own`.

| Capability | HQ-HR | AG-HR | OPS | REC | FIN | MGT | EMP |
|---|---|---|---|---|---|---|---|
| Manage users & roles | ✔ | — | — | — | — | ✔ | — |
| Configure cycles/SLA/statutory | ✔ | — | — | — | — | ✔ | — |
| Clients & agreements | R | — | R | R | R | ✔ | — |
| Vacancies | R | — | — | ✔ | — | ✔ | — |
| Candidates / pipeline | R | — | — | ✔ | — | ✔ | — |
| Submit to client | — | — | — | ✔ | — | ✔ | — |
| Interviews & feedback | R | — | — | ✔ | — | ✔ | — |
| Offers & placements | R | — | — | ✔ | R | ✔ | — |
| Employee master & documents | ✔ | ✔ (agency) | R | — | R | ✔ | — |
| Deployments | R | R (agency) | ✔ | — | R | ✔ | — |
| Attendance submit | — | ✔ (agency) | — | — | — | — | — |
| Attendance approve | ✔ | — | — | — | — | ✔ | — |
| Leave approve | ✔ | ✔ (agency) | ✔ (site) | — | — | ✔ | — |
| Payroll run | R | R (agency) | — | — | ✔ | ✔ | — |
| Paysheet & disbursement | R | R | — | — | ✔ | ✔ | — |
| Invoices & payments | R | — | — | — | ✔ | ✔ | — |
| F&F | R | R | — | — | ✔ | ✔ | — |
| Compliance | ✔ | ✔ (submit) | — | — | ✔ | ✔ | — |
| MIS / dashboards | ✔ | ✔ (agency) | ✔ | ✔ (own) | ✔ | ✔ | — |
| Audit log | ✔ | — | — | — | R | ✔ | — |
| Self-service attendance/leave/payslip | — | — | — | — | — | — | ✔ |

Legend: ✔ = full · R = read · scope in brackets.

Enforcement: every API call resolves the user → role → allowed actions, and appends a mandatory scope filter (`tenant_id`, plus `agency_id`/`client_id`/`owner_id` where applicable). UI hiding is never the control.

---

## 6. Data model

### 6.1 Entity groups

| Group | Entities |
|---|---|
| Tenancy & access | Tenant, Agency, User, Role, Permission, AuditLog |
| Client side | Client, ClientSite, Agreement, ClientContact |
| Recruitment | Requirement, Candidate, Application (submission), Interview, InterviewFeedback, DuplicateConflict |
| Commercial | Offer, Placement, Invoice, InvoiceLine, Payment |
| Workforce | Employee, EmployeeDeployment, Document, Verification, InsurancePolicy, InsuranceEnrolment |
| Time | Attendance, Regularization, LeaveType, LeaveBalance, LeaveRequest, AttendanceCycle |
| Money | PayrollRun, Payslip, FnFSettlement, ComplianceRecord, MinimumWageReference |
| Lifecycle | Exit, AbsenteeismCase |
| Platform services | Notification, Task, SlaTimer, ImportJob |

### 6.2 ER diagram (core)

```mermaid
erDiagram
    TENANT ||--o{ AGENCY : has
    TENANT ||--o{ USER : has
    TENANT ||--o{ CLIENT : owns
    AGENCY ||--o{ EMPLOYEE : employs
    CLIENT ||--o{ CLIENT_SITE : has
    CLIENT ||--o{ AGREEMENT : signs
    CLIENT ||--o{ REQUIREMENT : raises
    AGREEMENT ||--o{ REQUIREMENT : governs
    REQUIREMENT ||--o{ APPLICATION : receives
    CANDIDATE ||--o{ APPLICATION : applies
    APPLICATION ||--o{ INTERVIEW : schedules
    INTERVIEW ||--o| INTERVIEW_FEEDBACK : yields
    APPLICATION ||--o| OFFER : produces
    APPLICATION ||--o| PLACEMENT : becomes
    PLACEMENT ||--o| EMPLOYEE : creates
    EMPLOYEE ||--o{ DOCUMENT : has
    EMPLOYEE ||--o{ EMPLOYEE_DEPLOYMENT : deployed
    CLIENT ||--o{ EMPLOYEE_DEPLOYMENT : hosts
    CLIENT_SITE ||--o{ EMPLOYEE_DEPLOYMENT : located
    EMPLOYEE_DEPLOYMENT ||--o{ ATTENDANCE : records
    EMPLOYEE ||--o{ LEAVE_REQUEST : requests
    EMPLOYEE ||--o{ PAYSLIP : receives
    ATTENDANCE_CYCLE ||--o{ PAYROLL_RUN : feeds
    PAYROLL_RUN ||--o{ PAYSLIP : generates
    CLIENT ||--o{ INVOICE : billed
    INVOICE ||--o{ PAYMENT : settled
    EMPLOYEE ||--o| EXIT : exits
    EXIT ||--o| FNF_SETTLEMENT : settles
    INSURANCE_POLICY ||--o{ INSURANCE_ENROLMENT : covers
    EMPLOYEE ||--o{ INSURANCE_ENROLMENT : enrolled
```

### 6.3 Key fields (abridged)

| Entity | Critical fields |
|---|---|
| Tenant | id, name, slug, custom_domain, branding, config (cycles, SLAs, statutory) |
| Agency | id, tenant_id, name, code, status, contacts |
| Client | id, tenant_id, name, code, gstin, billing_address, status |
| ClientSite | id, client_id, name, address, geo, active |
| Agreement | id, client_id, version, fee_model (fixed/pct_ctc), fee_value, payment_terms_days, guarantee_days, invoice_trigger, valid_from, valid_to |
| Requirement | id, client_id, agreement_id, title, position, type (permanent/contract), skills, experience_min, headcount, budget, bill_rate, status, created_by |
| Candidate | id, tenant_id, name, phone, email, pan, aadhaar, dob, experience, current_salary, expected_salary, resume_key, source, owner_user_id |
| Application | id, candidate_id, requirement_id, recruiter_id, stage, submitted_at, client_feedback, conflict_flag |
| Interview | id, application_id, round, interviewer, mode, scheduled_at, status |
| InterviewFeedback | id, interview_id, technical, functional, overall, result, remarks, submitted_by |
| Offer | id, application_id, ctc, salary_structure_key, status, approved_by, released_at |
| Placement | id, application_id, joining_date, agreed_ctc, fee_amount, fee_basis (frozen), guarantee_until, hris_id |
| Employee | id, tenant_id, agency_id, hris_id, name, pan, aadhaar, bank, uan, doj, dol, status |
| EmployeeDeployment | id, employee_id, client_id, site_id, position, pay_rate/structure, bill_rate, start, end, status |
| Document | id, owner_type, owner_id, type, file_key, expiry, verified_by, status |
| Verification | id, subject_id, type (KYC/BGV/POLICE), status, vendor, outcome_date, remarks |
| Attendance | id, employee_id, deployment_id, date, check_in, check_out, status, site_id, source |
| AttendanceCycle | id, agency_id, period_start (22nd), period_end (21st), status (draft/submitted/returned/approved/closed), submitted_by, approved_by |
| PayrollRun | id, cycle_id, agency_id, status, totals, disbursement_gate |
| Payslip | id, payroll_run_id, employee_id, days, gross, deductions, net, employer_cost, client_payment_status |
| Invoice | id, client_id, type, period, subtotal, gst, total, due_date, status |
| Payment | id, invoice_id, amount, tds, mode, reference, paid_at |
| Exit | id, employee_id, type, reason, lwd, checklist, status |
| FnFSettlement | id, exit_id, amount, due_at (lwd+2d), paid_at, status |
| ComplianceRecord | id, type (PF/ESIC/PT/GPA/GMC/WC/MINWAGE), period, amount, due_at, paid_at, reference, status |
| AuditLog | id, tenant_id, actor_id, entity, entity_id, action, old_value, new_value, reason, at |

### 6.4 Critical constraints

| Constraint | Purpose | Source |
|---|---|---|
| Unique (tenant_id, phone/email/pan) with fuzzy duplicate queue | Candidate dedupe | Q-09 |
| Unique (tenant_id, hris_id), (tenant_id, pan), (tenant_id, aadhaar) for active employees | No duplicate employees/payroll | Q-24 |
| One open attendance record per (employee, date) | No double punch | Q-24 |
| AttendanceCycle must be `closed` before PayrollRun can read it | No payroll on unverified data | Q-24 |
| Payslip cannot be `paid` while client_payment_status = pending (unless approved exception) | No payment before client pays | Q-17 |
| Attendance edits blocked after cycle closure except via approved regularization | No unauthorized changes | Q-24 |
| Placement fee columns immutable after creation; adjustments are separate records | Historical fee integrity | Q-10 |
| AuditLog append-only, no update/delete permission for tenant users | Auditable | Q-24 |

---

## 7. Core workflow state machines

### 7.1 Candidate pipeline (Q-07)

```mermaid
stateDiagram-v2
    [*] --> Sourced
    Sourced --> Screening
    Screening --> Scheduling : shortlist
    Screening --> Rejected : reject
    Scheduling --> Interviewed : interview completed
    Interviewed --> Selected : positive feedback
    Interviewed --> Rejected : negative feedback
    Selected --> Negotiation
    Negotiation --> OfferApproval
    OfferApproval --> OfferReleased : approved
    OfferReleased --> OfferAccepted
    OfferReleased --> Declined : declined
    OfferAccepted --> DocsKYC
    DocsKYC --> Onboarded : checklist complete
    Declined --> [*]
    Rejected --> [*]
    Onboarded --> [*]
```

Stage gates: `Scheduling` requires screening passed; `OfferApproval` requires feedback; `DocsKYC` requires submission checklist evidence; `Onboarded` requires document checklist complete (BR-DOC-01).

### 7.2 Contract deployment (Q-03)

```mermaid
flowchart LR
    A["Client requirement"] --> B["CV shortlist shared"]
    B --> C["Salary negotiation"]
    C --> D["Head approval"]
    D --> E["Offer release"]
    E --> F["Onboarding confirmation"]
    F --> G["HRMS ID / employee"]
    G --> H["Attendance & leave"]
    H --> I["Exit / LWD"]
    I --> J["Attendance finalization"]
    J --> K["Paysheet shared"]
    K --> L["Salary after client payment"]
```

### 7.3 Attendance → payroll cycle (Q-14, Q-15)

```mermaid
flowchart TD
    A["Daily check-in / check-out"] --> B["Attendance records"]
    B --> C["Cycle 22nd to 21st"]
    C --> D["Agency submits"]
    D --> E{"HQ HR verifies"}
    E -->|correction| D
    E -->|approve| F["Attendance closed"]
    F --> G["Payroll run 1st to 31st"]
    G --> H["Paysheet shared"]
    H --> I{"Client payment received?"}
    I -->|no| J["Disbursement blocked"]
    I -->|yes| K["Salaries released"]
```

### 7.4 Exit and F&F (Q-03, Q-20)

```mermaid
flowchart TD
    A["Resignation / termination / absenteeism"] --> B["LWD recorded"]
    B --> C["Exit checklist"]
    B --> D["F&F statement"]
    D --> E{"Within 2 days?"}
    E -->|no| F["Escalation"]
    E -->|yes| G["Settled"]
    C --> G
    G --> H["Employee inactive"]
```

---

## 8. Cross-cutting services

| Service | Responsibility | Design notes |
|---|---|---|
| Gate engine | Evaluate configurable preconditions for submission, offer release, onboarding, payroll, disbursement | Gate definitions are data (tenant config); each gate returns pass/fail + missing items + override policy |
| SLA/timer engine | Durable timers for F&F (2 days), attendance approval ageing, POP follow-ups, compliance due dates, guarantee expiry | Queue-backed; every timer carries entity, due_at, escalation chain |
| Audit service | Append-only event log for all mutations | Written in the same transaction as the mutation; captures before/after; salary and attendance changes require a reason code |
| Notification service | Email, SMS, WhatsApp, in-app, push | Template registry per tenant; retries; delivery log |
| Duplicate detection | Candidate (phone/email/PAN/resume hash/name+DOB) and employee (PAN/Aadhaar/bank/HRIS ID) | Normalise → exact match → fuzzy queue; never silent merge |
| Document service | Upload, virus scan, classify, expiry, signed URLs | Access checked against role + relationship; download audited |
| Import/export | CSV templates, validation, rejected-rows report, scheduled exports | Import is idempotent and reversible within a window |
| Reporting engine | Generate the daily/month-end MIS with exact column contracts | Report definitions versioned; scheduled PDF/Excel delivery |
| Search | Candidate and employee search | Postgres FTS + trigram at MVP; adapter allows OpenSearch later |

---

## 9. Security and compliance design

| Area | Control |
|---|---|
| Access | AuthN via email/password + MFA (admins mandatory); AuthZ via RBAC + scope filters on every query |
| Tenancy | `tenant_id` on all rows; Postgres RLS as second layer; tenant-scoped encryption keys (or per-tenant KMS context) where feasible |
| PII | Field-level encryption for PAN/Aadhaar/bank; masking in lists and portals; raw values only for roles that need them |
| Documents | Encrypted object storage, signed expiring URLs, download audit, retention rules |
| Audit | Immutable, append-only; exportable for inspections |
| Consent | Capture purpose and consent for candidate data; support correction/erasure requests (DPDP 2023) |
| Exports | All exports logged; bulk export restricted to admins/finance |
| Backups | Nightly, encrypted, 30-day retention; restore tested |
| Session | Short-lived tokens, refresh rotation, idle timeout for consoles |

---

## 10. Integrations

| Integration | Direction | Purpose | Phase |
|---|---|---|---|
| Hamara HR / HR Stop | Import/export (CSV or API where available) | Reconcile records while external parties remain on those portals | 3 |
| EPFO | Export ECR / import challan status | PF compliance | 3 |
| ESIC | Export contribution file | ESI compliance | 3 |
| WhatsApp Business / SMS / SMTP | Outbound + inbound status | Candidate and employee communication, reminders | 2 |
| Payment gateway | Outbound collection / inbound receipt status | Client payments and (later) salary disbursement | 2–3 |
| E-sign | Outbound | Offer letters | 2 |
| Tally / Zoho Books | Export | Accounting handoff | 2 |
| Biometric devices | Import | Attendance source where clients require it | 6 |

Integration adapters sit behind a stable internal contract so the product never depends on a specific portal's shape.

---

## 11. Build sequence

The BRD sequences ATS-first (Phase 1 = CRM + ATS + placement), because the SaaS needs a sellable recruiting product. The questionnaire, however, shows the operation's sharpest pain is **documents + attendance + payment gating** (Q-01, Q-06, Q-17, Q-23). A pragmatic plan keeps the BRD phases but pulls the workforce skeleton forward:

| Step | Delivers | Exit criterion |
|---|---|---|
| 1. Foundation | Tenancy, auth, RBAC, audit, masters, agency master | A user with each role can log in and see only their scope |
| 2. Recruitment core | Requirements, candidates, pipeline, interviews, feedback, submission gate | A recruiter can take a candidate from sourced to client-submitted with the Q-08 gate enforced |
| 3. Placement + employee conversion | Offer, placement, employee creation, onboarding checklist, documents | A joined candidate becomes an employee with a complete document record |
| 4. Attendance + closure | Mobile attendance, leave, regularization, cycle console, HQ approval, auto monthly report | One full 22→21 cycle closed by HQ approval with exceptions resolved |
| 5. Payroll + gates | Payroll run, paysheet, payslip, payroll gate, disbursement gate, statutory basics | One payroll run produced from approved attendance and gated on client payment |
| 6. Billing + portals | Invoices, payments, receivables, client/candidate/employee portals | First invoice generated from finalised attendance |
| 7. Compliance + MIS | PF/ESIC/insurance register, compliance calendar, daily/month-end MIS, CHRO dashboard | Statutory pack and MIS produced without spreadsheets |

This order can run inside the BRD's phase labels; it just prioritises the operational MVP earlier than "contract staffing is Phase 3" strictly implies.

---

## 12. Open design decisions

| # | Decision | Options | Recommendation |
|---|---|---|---|
| 1 | Is the product the system of record for attendance, or a mirror of Hamara HR / HR Stop? | Replace; integrate two-way; import-only | Replace for empanelled agencies; import bridge for external parties |
| 2 | Disbursement gate strictness | Hard block vs approval-with-exception | Hard block by default; exception requires MGT approval with reason (Q-17) |
| 3 | Tenant topology | SaaS tenant per agency vs HQ tenant with agencies inside | Support both; default HQ tenant with agency master (Q-14, Q-25) |
| 4 | Attendance evidence | GPS/geofenced mobile punch vs client-confirmed timesheet | Mobile punch + optional site geofence; client confirmation toggle per contract |
| 5 | Guarantee window default | Fixed 90 days vs per-client agreement | Per-agreement, default 90 days (BRD 6.1) |
| 6 | ESIC/PT complexity | Single-state vs multi-state at launch | Launch with configurable ceilings + one state's PT; expand state rules later |
| 7 | Offline attendance | Queue-and-sync vs online-only | Queue with server-side timestamp precedence |
| 8 | Language | English only vs Hindi/regional | English launch; localisation framework ready |
| 9 | Payroll engine | In-house rules vs payroll vendor API | In-house for the confirmed statutory set; vendor adapter later |
| 10 | Data migration | Big-bang vs parallel run | Parallel run for one payroll cycle at cutover |

---

## 13. Module ↔ questionnaire traceability

| Module | Questionnaire evidence |
|---|---|
| M1 CRM | Client requirements, salary negotiation, fee/invoicing terms (Q-03, Q-10) |
| M2 ATS | Full recruitment flow, recruiter day, candidate stages, feedback, submission checklist, duplicate handling (Q-02, Q-04, Q-07, Q-08, Q-09, Q-12) |
| M3 Placement | Offer, joining, POP, fee, guarantee (Q-02, Q-03, Q-10, Q-11) |
| M4 Contract staffing | Deployment sequence, Head approval, HRMS ID, attendance/payroll handoff, margin (Q-03, Q-13) |
| M5 HRMS | Documents before day one, mobile attendance, leave, absenteeism, exit, F&F (Q-18, Q-19, Q-20, Q-22, Q-23) |
| M6 Payroll | Cycles, HQ approval, late approvals, paysheet, disbursement gate, statutory (Q-14, Q-15, Q-16, Q-17) |
| M7 Billing | Placement invoicing, payment terms, F&F separation (Q-10, Q-03) |
| M8 Portals | Employee phone features, role visibility (Q-18, Q-25) |
| M9 Analytics | Daily and month-end MIS, CHRO view (Q-05, Q-25) |
| M10 Admin | Roles, never-allow list, audit, security (Q-24, Q-25) |

---

*Prepared from `Questioneries .docx` and `BRD-Recruitment-Staffing-Platform.md` v0.5. Pairs with the FRD and User Stories documents of the same date.*