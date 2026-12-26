# User Stories

## All-in-One Recruitment, Staffing & Workforce Platform (working title: TBD)

| Field | Value |
|---|---|
| Document type | User stories with acceptance criteria |
| Version | 1.0 — Draft for review |
| Date | 6 December 2026 |
| Status | Draft — aligned to FRD v1.0 |
| Sources | FRD v1.0; `Questioneries .docx` (25 answers); BRD v0.5 |
| Related | `FRD-Recruitment-Staffing-Platform.md` |

### Conventions

- Story: *As a **[role]**, I want **[capability]**, so that **[outcome]**.*
- Acceptance criteria (AC) are testable statements. A story is done only when every AC passes.
- Every story carries **Priority · Phase · Source**.
- Priority: **M** Must · **S** Should · **C** Could. Phase: 1–6 as per FRD.
- Source: `Q-xx` = questionnaire answer; `FR-…` = requirement in the FRD.

### Personas (from Q-25 and BRD)

| Short name | Role | Primary need |
|---|---|---|
| HQ-HR | HR – Head Office | Verify and approve attendance, oversee all agencies, compliance |
| AG-HR | Agency HR | Onboard, collect documents, submit attendance, coordinate payroll |
| OPS | Operations | Deployment, site/location, attendance and leave visibility |
| REC | Recruitment | Vacancies, CVs, interviews, selection, joining updates |
| FIN | Finance | Paysheets, invoices, payments, F&F |
| MGT | Management / CHRO | One MIS view of manpower, hiring, compliance, payroll |
| EMP | Deployed Employee | Attendance, leave, payslips on the phone |
| ADM | Tenant / Platform Admin | Users, roles, configuration, audit |

### Epic map

| Epic | Name | Module | Stories |
|---|---|---|---|
| E1 | Client & requirement management | M1 | US-CRM |
| E2 | Recruitment pipeline (ATS) | M2 | US-ATS |
| E3 | Client submission gate | M2 | US-SUB |
| E4 | Offers, placement & fees | M3 | US-PLC |
| E5 | Contract deployment | M4 | US-DEP |
| E6 | Onboarding & document verification | M5 | US-ONB |
| E7 | Attendance & leave | M5 | US-ATT |
| E8 | Payroll | M6 | US-PAY |
| E9 | Billing & receivables | M7 | US-BIL |
| E10 | Exit, absenteeism & F&F | M5/M6 | US-EXIT |
| E11 | Statutory compliance & insurance | M6 | US-CMP |
| E12 | MIS, dashboards & portals | M9/M8 | US-MIS |
| E13 | Security, audit & administration | M10 | US-PLT |

---

## E1 — Client & requirement management (M1)

**US-CRM-01 · Capture a client requirement**
*As a REC, I want to capture a client requirement with position, skills, experience, criteria, number of positions, budget and bill rate, so that the vacancy can be worked with complete information.*
- AC1: A requirement cannot be saved without client, position, number of positions, experience and job criteria.
- AC2: Salary/budget and bill rate are captured per position; bill rate is required for contract requirements.
- AC3: The requirement is linked to the client agreement version in force, so fee and guarantee terms are inherited.
- AC4: Saving publishes the requirement to the recruiter workload view and to the open-positions count.
`M · Phase 1 · Q-03, FR-CRM-02`

**US-CRM-02 · Version client agreements and fee terms**
*As an ADM, I want to version each client agreement (fee model, payment terms, guarantee, invoicing trigger), so that historical placements are never recalculated when terms change.*
- AC1: A new agreement version creates a new record; prior versions remain readable.
- AC2: Each requirement and placement stores the agreement version it was created under.
- AC3: Changing a client's fee percentage does not alter any existing placement's fee.
- AC4: Fee model supports fixed fee and percentage of annual CTC.
`M · Phase 1 · Q-10, FR-CRM-04/05`

**US-CRM-03 · Track requirement status and ageing**
*As a MGT, I want open requirements by client, age and status, so that I can see what is stuck.*
- AC1: Requirement statuses: open, on hold, filled, closed, cancelled.
- AC2: Age is computed from creation date and grouped (0–7, 8–15, 16–30, 30+ days).
- AC3: Filtering by client, recruiter and location is supported.
`M · Phase 1 · Q-05, FR-CRM-03`

**US-CRM-04 · Assign recruiters and track ownership**
*As an ADM, I want to assign recruiters to requirements and clients, so that workload and accountability are explicit.*
- AC1: A requirement may have one primary and multiple supporting recruiters.
- AC2: Recruiters see own records by default; tenant setting may enable full visibility.
- AC3: Reassignment is audit-logged.
`S · Phase 1 · Q-09, FR-PLT-03`

---

## E2 — Recruitment pipeline (M2)

**US-ATS-01 · Create and approve a vacancy**
*As a REC, I want to draft and get approval for a vacancy before posting it, so that only approved positions are advertised.*
- AC1: Vacancy moves draft → pending approval → approved/rejected, with approver and remarks.
- AC2: Only approved vacancies can be published or have candidates submitted.
- AC3: Rejection returns the vacancy for edit with reasons visible.
`M · Phase 1 · Q-04, FR-ATS-01`

**US-ATS-02 · Add a candidate with duplicate protection**
*As a REC, I want to add a candidate and be warned about duplicates, so that the same person is not owned twice.*
- AC1: On save, the system checks phone, email, PAN, resume hash and name+DOB.
- AC2: A match shows the existing record, owning recruiter, submission dates and status.
- AC3: The recruiter can link as duplicate (blocked), claim ownership through a conflict flow, or proceed only if clearly distinct.
- AC4: The new candidate is stored in the central database with source and owner.
`M · Phase 1 · Q-09, FR-ATS-03/04`

**US-ATS-03 · Screen CVs with reason codes**
*As a REC, I want to shortlist or reject a CV with a reason, so that screening is consistent and reportable.*
- AC1: Screening decisions are shortlist / reject / hold, each with a reason code and comment.
- AC2: Bulk screening is supported for a batch of applicants.
- AC3: Rejected candidates remain in the database and are searchable.
`M · Phase 1 · Q-02, FR-ATS-06`

**US-ATS-04 · Schedule interviews and notify participants**
*As a REC, I want to schedule interviews with interviewer, slot and mode, so that all parties are informed and reminded.*
- AC1: Slot cannot be double-booked for the same interviewer.
- AC2: Candidate and interviewer receive confirmation and reminder notifications.
- AC3: Rescheduling records history and triggers new notifications.
- AC4: The interview appears on the requirement and candidate timelines.
`M · Phase 1 · Q-02/Q-04, FR-ATS-07`

**US-ATS-05 · Record structured interview feedback**
*As a REC, I want a standard feedback form, so that selection decisions are recorded consistently.*
- AC1: Form captures candidate, position, interviewer, technical assessment, functional assessment, overall suitability, selection status and remarks.
- AC2: Feedback is mandatory before the candidate can move to Selection.
- AC3: Feedback is visible to the hiring team and audit-logged.
`M · Phase 1 · Q-12, FR-ATS-08, BR-FB-01`

**US-ATS-06 · Resolve duplicate candidate ownership**
*As an ADM, I want a conflict inbox for candidates claimed by two recruiters or agencies, so that ownership and credit disputes are settled with evidence.*
- AC1: Each conflict shows both claim dates, recruiters/agencies, and submission history.
- AC2: An admin decision records the winning owner and reason.
- AC3: The losing claim is closed; the candidate is not submitted twice to the same client.
`M · Phase 1 · Q-09, FR-ATS-03, BR-DUP-01`

**US-ATS-07 · Automate POP and joining follow-ups**
*As a REC, I want the system to remind candidates about offer acceptance and date of joining, so that I do not chase them manually.*
- AC1: Follow-up schedule is configurable (e.g., day 1, 3, 7 after offer).
- AC2: Reminders go by the configured channel (email/SMS/WhatsApp).
- AC3: POP confirmation stops reminders and updates the candidate stage.
- AC4: Overdue confirmations appear in the recruiter's daily worklist.
`M · Phase 1 · Q-02, FR-ATS-10`

---

## E3 — Client submission gate (M2)

**US-SUB-01 · Enforce the pre-submission checklist**
*As a REC, I want submission blocked until the candidate's file is complete, so that clients never receive unverified profiles.*
- AC1: Submission requires: updated CV, expected and agreed salary, previous salary slips (where applicable), KYC documents, BGV status, police verification status (where applicable).
- AC2: The system also checks the candidate against the client's eligibility criteria (experience, skills, location).
- AC3: Missing items are listed with links to upload or update.
- AC4: An override, if allowed at all, is restricted to an admin role and audit-logged with reason.
`M · Phase 1 · Q-08, FR-ATS-09, BR-SUBMIT-01`

**US-SUB-02 · Track KYC, BGV and police verification**
*As an AG-HR, I want per-candidate verification status with outcome and date, so that compliance is provable.*
- AC1: Statuses: pending, in progress, passed, failed, not applicable.
- AC2: Each status change records date, vendor, remarks and actor.
- AC3: Failed or expired verification blocks submission/deployment and appears on exception reports.
`M · Phase 1 · Q-08, FR-WF-03`

**US-SUB-03 · Share shortlists with the client**
*As a REC, I want to share a shortlist with the client and capture their feedback, so that selection happens in one thread.*
- AC1: Client sees only profiles explicitly shared, with PII masking per configuration.
- AC2: Client feedback is recorded per candidate (shortlisted, rejected with reason, interview requested).
- AC3: The recruiter is notified of client actions.
`S · Phase 2 · Q-08, BRD 5.1`

---

## E4 — Offers, placement & fees (M3)

**US-PLC-01 · Release an offer after approval**
*As a REC, I want to generate and release an offer only after the required approval, so that commitments are authorised.*
- AC1: Approval is required for the salary and commercial terms on contract roles, and per tenant policy on permanent roles.
- AC2: Offer letter uses the agreed salary structure and client terms.
- AC3: Release is audit-logged with the offer version.
`M · Phase 1 · Q-03, FR-PLC-01, BR-OFFER-01`

**US-PLC-02 · Record joining and create the placement**
*As a REC, I want to mark the candidate as joined with joining date and client, so that the placement and its fee become real.*
- AC1: Joining cannot be marked if the candidate has not passed the document/KYC gate.
- AC2: Placement record stores agreed CTC, fee arrangement (frozen), guarantee window and invoicing trigger.
- AC3: The candidate converts to an employee candidate for onboarding — no re-entry.
`M · Phase 1 · Q-03, FR-PLC-02`

**US-PLC-03 · Compute the placement fee from frozen terms**
*As a FIN, I want the placement fee calculated from the agreement version that applied at requirement time, so that revenue is accurate.*
- AC1: Fee = fixed amount or annual CTC × agreed percentage.
- AC2: Fee shown before and after joining; changes require a reasoned adjustment.
- AC3: Fee appears in the finance MIS and receivable pipeline.
`M · Phase 1 · Q-10, FR-PLC-03, BR-FEE-01`

**US-PLC-04 · Trigger the invoice on joining or milestone**
*As a FIN, I want invoicing to trigger per the agreement, so that billing is not forgotten.*
- AC1: Invoice trigger options: on joining (default) or on offer acceptance/milestone.
- AC2: Invoice carries GST, GSTIN, SAC and place of supply.
- AC3: Payment terms (credit period) are applied to the due date.
`M · Phase 2 · Q-10, FR-PLC-04, FR-BIL-02`

**US-PLC-05 · Handle guarantee-period exits**
*As a FIN, I want guarantee-window tracking with alerts and replacement flow, so that replacement/refund obligations are not missed.*
- AC1: Guarantee window is stored per placement and counts from the joining date.
- AC2: An exit inside the window flags the placement and opens a replacement task.
- AC3: Refund/replacement outcome is recorded per the agreement.
`M · Phase 2 · Q-11, FR-PLC-05, BR-GUAR-01`

---

## E5 — Contract deployment (M4)

**US-DEP-01 · Create a deployment from the client requirement**
*As an OPS, I want to create the deployment record when the candidate is confirmed, so that the client, site, role, rates and dates are captured once.*
- AC1: Deployment requires client, position, site/location, start date, salary structure and bill rate.
- AC2: Deployment links to the placement and the employee record.
- AC3: Status runs: proposed → approved → active → ended.
`M · Phase 3 · Q-03, FR-CS-01`

**US-DEP-02 · Negotiate salary and route for Head approval**
*As a REC, I want to record the salary negotiation and route terms for approval, so that offers are only released on approved commercials.*
- AC1: Negotiation captures expectation, client budget, proposed package and commercial terms.
- AC2: Approval is routed to the concerned Head; release is blocked until approval.
- AC3: Approver and timestamp are audit-logged.
`M · Phase 3 · Q-03, FR-CS-03/04`

**US-DEP-03 · Generate the HRMS ID on onboarding confirmation**
*As an AG-HR, I want the employee ID to be generated when onboarding is confirmed, so that attendance and payroll can start on day one.*
- AC1: HRMS ID is unique and attributed to the agency.
- AC2: Employee record is created from the placement/candidate data.
- AC3: ID generation is blocked if the pre-joining document checklist is incomplete.
`M · Phase 3 · Q-03, FR-CS-05, BR-DOC-01`

**US-DEP-04 · See location-wise deployment**
*As an OPS, I want deployment counts by client and site, so that manpower is visible and location errors are caught early.*
- AC1: View by client, site, position, agency and status.
- AC2: Employees with missing or invalid site assignment are flagged.
- AC3: Export to Excel/PDF.
`M · Phase 3 · Q-22/Q-25, FR-CS-09`

---

## E6 — Onboarding & document verification (M5)

**US-ONB-01 · Enforce the pre-joining document checklist**
*As an AG-HR, I want a per-joiner checklist from CV to UAN, so that no worker starts with missing documents.*
- AC1: Checklist: CV, PAN, Aadhaar, bank details, insurance details (spouse/child 1/child 2 where applicable), educational certificates, previous employment documents, UAN, previous salary slips.
- AC2: Onboarding cannot be marked complete with open required items.
- AC3: Approved exceptions require a reason and an approver.
`M · Phase 3 · Q-19, FR-WF-01, BR-DOC-01`

**US-ONB-02 · Upload, classify and verify documents**
*As an AG-HR, I want to upload and classify documents with verification status, so that records are complete and auditable.*
- AC1: Documents are typed (PAN, Aadhaar, bank proof, education, experience, payslip, insurance).
- AC2: Each document has upload date, verifier, status and remarks.
- AC3: Expiry-tracked documents (insurance, police verification) raise alerts before expiry.
`M · Phase 3 · Q-08/Q-19, FR-WF-02`

**US-ONB-03 · Prevent duplicate employee records**
*As an ADM, I want duplicate creation blocked using PAN, Aadhaar, bank account and HRMS ID, so that payroll never pays the same person twice.*
- AC1: Unique constraints applied on the defined identifiers.
- AC2: A near-match raises a review queue instead of silently creating a record.
- AC3: Merge flow preserves history and audit trail.
`M · Phase 3 · Q-24, FR-WF-04, FR-GRD-03`

**US-ONB-04 · Assign and validate site/location**
*As an OPS, I want employees assigned to a valid client site, so that attendance and location reports are correct.*
- AC1: Site must exist in the client site master and be active.
- AC2: Changing site records effective date, reason and approver.
- AC3: Wrong/missing location is surfaced in the monthly exception report.
`M · Phase 3 · Q-22, FR-WF-05`

---

## E7 — Attendance & leave (M5)

**US-ATT-01 · Mark attendance from the phone**
*As an EMP, I want to check in and check out from my phone, so that my attendance is recorded without paperwork.*
- AC1: Check-in/check-out records timestamp, employee, deployment, site/location.
- AC2: Only one open check-in per employee; duplicate punches are rejected.
- AC3: Late/early/absent logic applies per shift and grace rules.
- AC4: Works on a basic smartphone over mobile data; queued if offline and synced with a server timestamp check.
`M · Phase 4 · Q-18, FR-WF-06`

**US-ATT-02 · View attendance history**
*As an EMP, I want my attendance history, so that I can verify my own record.*
- AC1: Calendar and list views by month.
- AC2: Shows status per day (present, absent, leave, holiday, half-day) and any regularization status.
`M · Phase 4 · Q-18, FR-WF-08`

**US-ATT-03 · Request attendance regularization**
*As an EMP, I want to correct a missed or wrong punch with a reason, so that my record can be fixed through approval.*
- AC1: Request selects the date, the correction and a reason.
- AC2: Approval is by Agency HR/Head Office per policy; approved corrections are audit-logged.
- AC3: Correction is blocked if the payroll for that period is already finalised.
`S · Phase 4 · Q-18, FR-WF-08`

**US-ATT-04 · Apply for and approve leave**
*As an EMP, I want to apply for leave and see my balance, so that leave is recorded before payroll.*
- AC1: Leave types, entitlements and balances per policy.
- AC2: Application captures type, dates, reason and optional document.
- AC3: Approver is resolved by policy (Agency HR / Head Office); applicant is notified of the outcome.
- AC4: Approved leave updates the attendance sheet automatically.
`M · Phase 4 · Q-18, FR-WF-07`

**US-ATT-05 · Reconcile the leave tracker monthly**
*As an AG-HR, I want leave and attendance reconciled before closure, so that mismatches do not repeat every month.*
- AC1: The system lists every difference between approved leave and attendance marks.
- AC2: Each difference requires a resolution (fix attendance, fix leave, exception with reason).
- AC3: Closure is blocked while unresolved differences remain.
`M · Phase 3 · Q-22, FR-WF-07, FR-WF-11`

**US-ATT-06 · Auto-generate the monthly attendance report and close it**
*As an HQ-HR, I want the monthly attendance report generated automatically from daily punches and closed after approvals, so that payroll input is reliable without manual assembly.*
- AC1: One action generates the cycle sheet for all employees from check-in/out, leave and regularizations.
- AC2: Exceptions are listed (missing punches, location mismatch, leave conflict, no attendance).
- AC3: Closure locks the cycle against edits; later corrections go through an approval path.
- AC4: The closed sheet is the only input accepted by payroll.
`M · Phase 3 · Q-23, FR-WF-11`

**US-ATT-07 · Submit attendance and get HQ approval**
*As an AG-HR, I want to submit my agency's attendance, and as HQ-HR I want to verify and approve it, so that final approval sits with Head Office.*
- AC1: Submission is per agency, per cycle, with a submitted-by person and timestamp.
- AC2: HQ can return for correction with comments; the agency resubmits.
- AC3: Only HQ approval finalises attendance for payroll.
- AC4: Every action is audit-logged.
`M · Phase 3 · Q-14, FR-WF-10, BR-ATT-02`

**US-ATT-08 · Chase pending approvals**
*As an HQ-HR, I want a list of attendance approvals pending beyond the deadline with escalation, so that payroll is not late.*
- AC1: Pending approvals show age and owner.
- AC2: Reminder schedule is configurable; escalation to the next level after the threshold.
- AC3: Late-approval reasons are captured for the MIS.
`M · Phase 3 · Q-15, FR-WF-10`

---

## E8 — Payroll (M6)

**US-PAY-01 · Run payroll from finalised attendance**
*As a FIN, I want to process the payroll cycle using the closed attendance sheet, so that pay is correct.*
- AC1: Payroll run selects cycle and scope (agency/client), and reads only finalised attendance.
- AC2: Salary structure, payable days, arrears/overtime and deductions are computed per employee.
- AC3: The run produces a paysheet with exceptions listed (no bank details, no UAN, missing structure).
`M · Phase 3 · Q-03/Q-15, FR-PAY-01, BR-PAY-01`

**US-PAY-02 · Block payroll without approved attendance**
*As a MGT, I want payroll blocked for employees without verified attendance, so that nobody is paid on unverified data.*
- AC1: Employees with unapproved/unfinalised attendance are excluded and listed.
- AC2: An override requires an admin approval with reason and is audit-logged.
- AC3: The payroll status shows "blocked" with the reason.
`M · Phase 3 · Q-24, FR-PAY-02, FR-GRD-04`

**US-PAY-03 · Generate and share the paysheet**
*As a FIN, I want to generate the paysheet and share it with the stakeholders/agency, so that salary processing can proceed.*
- AC1: Paysheet has per-employee rows: days, gross, deductions, net, employer cost.
- AC2: Sharing records recipients, time and version; corrections produce a new version.
- AC3: Export to Excel/PDF.
`M · Phase 3 · Q-03, FR-PAY-03`

**US-PAY-04 · Gate disbursement on client payment**
*As a FIN, I want salary disbursement blocked until the corresponding client payment is received, so that the agency does not fund client receivables.*
- AC1: Each payroll line maps to a client/contract; client payment status is visible.
- AC2: Disbursement is blocked or flagged "client payment pending" and cannot be marked paid without an approved exception.
- AC3: The exception, if granted, records approver, reason and date.
`M · Phase 3 · Q-17, FR-PAY-04, FR-GRD-05, BR-DISB-01`

**US-PAY-05 · Publish payslips to employees**
*As an EMP, I want to see my payslip in the app, so that I do not call HR for it.*
- AC1: Payslip is available after the payroll is released, showing earnings, deductions, employer contributions and net pay.
- AC2: Only the employee (and authorised finance/HR) can access it.
- AC3: Download as PDF.
`M · Phase 4 · Q-25, FR-PAY-09`

**US-PAY-06 · Payroll MIS**
*As a MGT, I want payroll summaries by agency/client/site, so that cost and headcount are visible.*
- AC1: Headcount, gross, deductions, net, employer statutory cost and total cost.
- AC2: Payable vs disbursed vs pending.
- AC3: Export and scheduled email.
`S · Phase 3 · Q-25, FR-PAY-10`

---

## E9 — Billing & receivables (M7)

**US-BIL-01 · Invoice contract staffing monthly**
*As a FIN, I want invoices generated from the finalised attendance/paysheet, so that billing matches delivery.*
- AC1: Invoice lines derive from the deployment rate card and finalised days/hours.
- AC2: GST, GSTIN, SAC and place of supply are on the invoice.
- AC3: Invoice references the client PO/agreement where configured.
`M · Phase 3 · Q-10/Q-13, FR-BIL-01, BRD 6.2`

**US-BIL-02 · Record payments and TDS**
*As a FIN, I want to record receipts including TDS, so that receivables and cash are accurate.*
- AC1: Payment captures date, amount, mode, reference and TDS deducted.
- AC2: Payment is allocated to invoices; partial payments supported.
- AC3: Receipt updates invoice status (unpaid/part-paid/paid).
`M · Phase 2 · BRD 6.1, FR-BIL-03`

**US-BIL-03 · Receivable ageing**
*As a FIN, I want ageing buckets by client, so that collections are prioritised.*
- AC1: Buckets: 0–30, 31–60, 61–90, 90+ days.
- AC2: Drill-down to invoice and placement/deployment.
- AC3: Export and scheduled delivery.
`S · Phase 2 · BRD 11.12, FR-BIL-03`

**US-BIL-04 · Margin per deployment**
*As a MGT, I want margin per deployment after statutory and admin costs, so that unprofitable contracts are visible.*
- AC1: Margin uses BR-MARGIN-01: (selling price − total cost) ÷ selling price × 100.
- AC2: Shows margin on pay rate alone and after statutory/insurance load.
- AC3: Filter by client, site and period.
`S · Phase 3 · Q-13, FR-CS-08, BR-MARGIN-01`

---

## E10 — Exit, absenteeism & F&F (M5/M6)

**US-EXIT-01 · Run the absenteeism escalation**
*As an AG-HR, I want automated warnings and follow-ups for no-notice absence, so that the 7-day process runs without manual tracking.*
- AC1: Detect consecutive absence without approved leave.
- AC2: Issue warning letter template, then follow-up tasks with dates.
- AC3: At 7 days without response, generate a resignation request and open the exit process.
- AC4: Every step is logged with date and evidence.
`M · Phase 3 · Q-20, FR-WF-12, BR-ABS-01`

**US-EXIT-02 · Process the exit and update LWD**
*As an AG-HR, I want to record resignation/termination, update the last working day, and track exit formalities, so that records and payroll stop cleanly.*
- AC1: Exit capture: type, reason, notice, LWD, approver.
- AC2: LWD updates the deployment and HRMS status; attendance stops after LWD.
- AC3: Exit checklist (handover, assets, clearance, documents) tracked to completion.
`M · Phase 3 · Q-03/Q-20, FR-WF-13`

**US-EXIT-03 · Settle F&F within 2 days**
*As a FIN, I want the F&F statement prepared and settled within 2 days of LWD, so that the SLA is met and provable.*
- AC1: F&F statement is generated separately from monthly salary, using leave balance, dues, advances and recovery.
- AC2: A 2-day SLA timer starts at LWD and escalates on breach.
- AC3: Settlement records payment date, mode and approver.
`M · Phase 3 · Q-03, FR-WF-14, BR-FF-01`

---

## E11 — Statutory compliance & insurance (M6)

**US-CMP-01 · Manage PF enrolment and challans**
*As a FIN, I want PF computation, UAN linkage and challan tracking, so that PF is deposited on time.*
- AC1: PF applies to eligible employees with UAN; missing UAN is an exception.
- AC2: Challan records period, amount, due date, paid date and reference.
- AC3: Reminders precede due dates; overdue challans are escalated.
`M · Phase 3 · Q-16, FR-PAY-05, BR-STAT-01`

**US-CMP-02 · Apply ESIC eligibility and ceiling**
*As a FIN, I want ESIC applied to eligible employees within the wage ceiling, so that deductions are correct.*
- AC1: Eligibility check uses the configured ceiling (₹21,000/month; ₹25,000 for persons with disabilities).
- AC2: Employees above the ceiling are excluded and flagged for alternative insurance.
- AC3: Changes in wage crossing the ceiling are handled at the defined review point.
`M · Phase 3 · Q-16, FR-PAY-05, BR-STAT-01`

**US-CMP-03 · Track insurance coverage (GPA, GMC, WC)**
*As an AG-HR, I want enrolment records for GPA, GMC (with dependants) and WC, so that every eligible worker is covered.*
- AC1: Policy master: insurer, policy number, coverage, validity, premium.
- AC2: Employee enrolment with dependants where applicable.
- AC3: Coverage gap report: eligible but not enrolled; expiring policies.
`M · Phase 3 · Q-16, FR-PAY-06`

**US-CMP-04 · Validate against minimum wages**
*As a FIN, I want a warning when a salary structure is below the applicable state minimum wage, so that compliance is maintained.*
- AC1: State-wise minimum wage reference values are configurable.
- AC2: Payroll flags any structure below the minimum.
- AC3: The flag requires resolution or an approved exception.
`S · Phase 3 · Q-16, FR-PAY-07`

**US-CMP-05 · Compliance calendar and alerts**
*As an HQ-HR, I want a calendar of statutory due dates, so that nothing is missed.*
- AC1: PF/ESIC/PT due dates with owners.
- AC2: Reminders and escalation before and after the due date.
- AC3: Completion evidence attached per item.
`M · Phase 3 · Q-16, FR-PAY-08`

---

## E12 — MIS, dashboards & portals (M9/M8)

**US-MIS-01 · Daily recruitment MIS**
*As a MGT, I want a daily view of open positions, closures, progress and interview/selection status, so that I can run the morning review.*
- AC1: Shows open positions, positions closed against requirements, pending positions and daily progress.
- AC2: Interview and selection status by requirement and recruiter.
- AC3: Data is current to the last update; export available.
`M · Phase 1 · Q-05, FR-AN-01`

**US-MIS-02 · Month-end recruitment MIS pack**
*As a MGT, I want a consolidated month-end MIS, so that hiring and onboarding status are reviewed in one document.*
- AC1: Columns: position/designation, salary structure, experience, date of joining, KYC status, insurance details, position-wise hiring and closure status.
- AC2: Pack is generated as PDF/Excel and can be emailed on schedule.
- AC3: Historical packs remain available.
`M · Phase 1 · Q-05, FR-AN-02`

**US-MIS-03 · CHRO consolidated dashboard**
*As a MGT, I want one dashboard across recruitment, manpower, compliance and payroll, so that the business is visible in one screen.*
- AC1: Widgets: manpower strength by agency/client/site, open vs filled positions, attendance and payroll status, compliance status.
- AC2: Drill-down to the underlying records permitted by role.
`S · Phase 4 · Q-25, FR-AN-07`

**US-MIS-04 · Scheduled report delivery**
*As a MGT, I want daily and month-end reports emailed automatically, so that nobody assembles them by hand.*
- AC1: Report schedule, recipients and format are configurable.
- AC2: Delivery failures are retried and logged.
`S · Phase 3 · BRD 11.13, FR-AN-06`

---

## E13 — Security, audit & administration (M10)

**US-PLT-01 · Enforce role-based access**
*As an ADM, I want each role to see only what it should, so that data is protected and the operating model is respected.*
- AC1: Access scopes: tenant, agency, client, own records.
- AC2: Agency HR sees only its agency's workforce; HQ roles see all.
- AC3: Permissions are enforced server-side on every API call.
- AC4: Role changes are audit-logged.
`M · Phase 1 · Q-25, FR-PLT-03`

**US-PLT-02 · Immutable audit trail**
*As an ADM, I want every change and approval logged with before/after values, so that disputes and audits can be resolved.*
- AC1: Log captures actor, role, timestamp, entity, field, old value, new value, reason.
- AC2: Logs cannot be edited or deleted by tenant users.
- AC3: Filter by entity, actor and date; export for audit.
`M · Phase 3 · Q-24, FR-PLT-04, FR-GRD-01`

**US-PLT-03 · Secure document storage**
*As an ADM, I want documents encrypted and permissioned, so that PII is not exposed.*
- AC1: Encryption at rest and in transit; signed, expiring download links.
- AC2: Access checked against role and relationship; every download logged.
- AC3: Retention and deletion per policy/consent.
`M · Phase 3 · Q-24, NFR-02`

**US-PLT-04 · Configure cycles, SLAs and statutory parameters**
*As an ADM, I want to configure the attendance cycle, payroll cycle, F&F SLA and statutory ceilings, so that the product matches each tenant's rules.*
- AC1: Attendance cycle default 22nd–21st; payroll cycle 1st–31st; configurable.
- AC2: F&F SLA default 2 days; absenteeism threshold default 7 days.
- AC3: ESIC ceiling values and minimum wage references configurable by state.
- AC4: Changes apply prospectively and are audit-logged.
`M · Phase 3 · Q-15/Q-16/Q-20, FR-PLT-08`

**US-PLT-05 · Import legacy data**
*As an ADM, I want to import candidates, employees and history from spreadsheets/legacy portals, so that the platform starts with real data.*
- AC1: Template-based import with validation and a rejected-rows report.
- AC2: Duplicate detection runs on import.
- AC3: Import is reversible within a defined window.
`S · Phase 3 · Q-01, FR-PLT-07`

---

## Traceability

Every story traces to an FR in `FRD-Recruitment-Staffing-Platform.md` (see the Source tag on each story). Coverage check by module:

| Module | Stories |
|---|---|
| M1 CRM | US-CRM-01…04 |
| M2 ATS | US-ATS-01…07, US-SUB-01…03 |
| M3 Placement | US-PLC-01…05 |
| M4 Contract staffing | US-DEP-01…04 |
| M5 HRMS | US-ONB-01…04, US-ATT-01…08, US-EXIT-01…03 |
| M6 Payroll/compliance | US-PAY-01…06, US-CMP-01…05 |
| M7 Billing | US-BIL-01…04 |
| M8 Portals | US-ATT-01…04, US-PAY-05, US-SUB-03 |
| M9 Analytics | US-MIS-01…04 |
| M10 Admin | US-PLT-01…05 |

---

*Prepared from `Questioneries .docx` and `BRD-Recruitment-Staffing-Platform.md` v0.5. Pairs with `FRD-Recruitment-Staffing-Platform.md` and `App-Module-Design-Recruitment-Staffing-Platform.md`.*