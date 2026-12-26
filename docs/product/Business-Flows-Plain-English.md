# How Our Business Runs — Plain English Guide

## For the person building our system

This document explains our recruitment and staffing business in simple language: **who does what, what happens in what order, what rules we must follow, and what the system must do.** No technical words. Anyone who reads this should understand how our business works and what we need the system to handle.

---

## The one-page summary

We run a **recruitment and contract staffing business**. We find people for clients, place them, keep their records, mark their attendance, process their salary, bill the client, and handle their exit.

One person's journey through the system looks like this:

```
Candidate found → screened → interviewed → selected → offer → joins
→ becomes employee → deployed to client → marks attendance every day
→ monthly attendance closed and approved → payroll paysheet
→ client pays us → we pay the worker → exit and full-and-final settlement
```

The system must keep **one continuous record** for that person from the first day they apply until their final settlement. Nobody should have to re-enter the same information at any step.

### The five promises of the system

1. **Nothing is submitted to a client without complete checks.** CV, salary, KYC, background verification — all present first.
2. **Attendance is closed only after Head Office approves it.** No payroll on unapproved attendance.
3. **We do not pay workers before the client pays us.** The system must hold the payment step until the client payment is received.
4. **Every worker's exit settlement is done within 2 days** of their last working day.
5. **Every change and approval is recorded.** Nobody can quietly change attendance, salary or documents.

### The golden rules ("must never happen")

- No unauthorised changes to any record.
- No incorrect or duplicate attendance.
- No duplicate employee records — one person, one record.
- No payroll without verified and approved attendance.
- No sharing of a candidate's personal documents with the wrong people.

---

## 1. Who's who

| Person / Team | What they do |
|---|---|
| **Recruitment Team** | Finds candidates, screens CVs, coordinates interviews, gets offers accepted, follows up until joining |
| **Operations Team** | Handles deployment to client sites, locations, attendance and leave visibility |
| **Agency HR** | Onboards workers, collects documents, submits attendance, coordinates payroll for their agency's workers |
| **HR – Head Office (HQ HR)** | Checks and approves attendance, oversees all agencies, handles compliance and payroll oversight |
| **Finance Team** | Paysheets, invoices, client payments, worker salaries, full-and-final settlements |
| **Management / CHRO** | Reviews the overall picture — hiring, manpower, attendance, payroll, compliance |
| **Deployed Employee** | Works at the client site; marks attendance, applies for leave, sees payslips on their phone |
| **Client** | Gives us the requirement, reviews candidates, gives interview feedback, pays our invoices |

---

## 2. The big picture — one thread

Everything connects. This is what the system must make possible in one flow:

```
Client requirement
      |
   Recruiter finds candidate
      |
   Checks complete? ──no──> cannot submit
      |yes
   Candidate sent to client
      |
   Interview → Feedback → Selected
      |
   Salary negotiation → Head approval
      |
   Offer letter
      |
   Candidate joins
      |
   Becomes an employee (HRMS ID created)
      |
   Deployed at client site
      |
   Daily attendance from phone
      |
   Monthly attendance closed (HQ approves)
      |
   Paysheet prepared
      |
   Client pays us ──no──> worker salary held
      |yes
   Worker salary released
      |
   Exit → Full & Final settlement (2 days)
```

---

## 3. Flow — Hiring a candidate (permanent placement)

**Who:** Recruitment Team, Operations/concerned team, HR

**Steps:**

1. **Vacancy is created.** The client's requirement is recorded: position, skills, experience, number of positions, salary range.
2. **Vacancy is approved.** Only approved vacancies are posted.
3. **Job is posted** on recruitment platforms.
4. **Candidates apply** and submit their CVs.
5. **CV screening.** The recruitment team reviews CVs against the requirement and shortlists suitable people.
6. **Initial coordination.** The recruiter speaks to the candidate — interest, salary expectation, availability.
7. **Interview is scheduled** with the concerned team. Candidate and interviewer are informed and reminded.
8. **Interview happens.**
9. **Feedback is recorded** on a standard feedback form: technical assessment, functional assessment, overall suitability, selected or rejected, remarks.
10. **Selection.** Based on feedback, the candidate is selected.
11. **Salary negotiation.** Salary is agreed based on the candidate's expectation and the budget.
12. **Offer letter is released** (after the needed approval).
13. **Joining confirmation (POP).** Follow-ups and reminders continue until the candidate confirms their date of joining.
14. **Onboarding.** Once the candidate joins, their details go into the HRMS and the employee record is created.
15. **Exit (when it happens).** Exit formalities and final documentation are completed.

**What the system must do:**
- Show every candidate's current stage at a glance.
- Remind recruiters automatically to follow up.
- Refuse to let a candidate move forward if a required step is missing (no feedback, no checklist).
- Keep rejected candidates in the database for future roles.

---

## 4. Flow — A client asks for workers (contract deployment)

**Who:** Client, Recruitment Team, concerned Head (approver), Agency HR, Operations

This is our most important money-making flow. It must be followed in this exact order:

```
1. Client shares requirement
   (position, skills, experience, other criteria)
        ↓
2. We shortlist CVs and share them with the client
        ↓
3. Salary negotiation
   (candidate's expectation vs agreed budget)
        ↓
4. Approval from the concerned Head
   (salary and commercial terms)
        ↓
5. Offer letter is released
   (only after Head approval)
        ↓
6. Candidate joins — onboarding confirmation
        ↓
7. Employee ID created in HRMS
        ↓
8. Attendance and leave start being tracked
        ↓
9. When the employee leaves — exit date / last working day updated
        ↓
10. Monthly attendance verified and finalised
        ↓
11. Paysheet prepared and shared with stakeholders / agency
        ↓
12. Client pays us → then we release worker salaries
```

**Rules:**
- The offer letter cannot be released before the Head approves the salary and commercial terms.
- The employee ID cannot be created until onboarding is confirmed and documents are complete.
- Salary cannot be released until the client payment is received.

**What the system must do:**
- Hold the process at each gate — nothing moves forward automatically without the required approval.
- Show who approved what, and when.
- Alert the right person when their action is pending.

---

## 5. Flow — Before we send a candidate to a client

**Who:** Recruitment Team

**Before submitting a candidate, all of this must be checked:**

- Updated CV with relevant qualifications and experience
- Expected and agreed salary
- Previous salary slips (wherever applicable)
- Required KYC documents
- Background verification (BGV) status
- Police verification status (wherever applicable)
- The candidate meets the client's eligibility criteria (experience, skills, location)

**What the system must do:**
- Block submission if any item is missing.
- Show exactly what is missing and what needs to be uploaded.
- Allow an override only for an authorised person, with a reason, and record it permanently.

---

## 6. Flow — Interview and feedback

**Who:** Recruitment Team, concerned interviewer/hiring manager

**Steps:**

1. Interview is scheduled (date, time, mode, interviewer).
2. Candidate and interviewer get a confirmation, then reminders.
3. Interview is conducted.
4. Interviewer fills a **standard feedback form** capturing:
   - Candidate name and position
   - Interviewer details
   - Technical assessment
   - Functional assessment
   - Overall performance and suitability
   - Selected / rejected
   - Remarks or recommendations
5. The candidate's status updates automatically from the feedback.

**What the system must do:**
- Not allow a candidate to be marked "selected" without recorded feedback.
- Keep feedback private to the hiring team.
- Show interview status to management in the daily report.

---

## 7. Flow — Offer, joining and POP follow-up

**Who:** Recruitment Team, Agency HR

1. Salary is agreed and the offer is prepared.
2. Offer letter is generated from the agreed salary structure.
3. Approval is recorded (where required).
4. Offer letter is released to the candidate.
5. The system sends follow-ups until the candidate confirms joining (POP — date of joining).
6. Once confirmed, onboarding starts.

**What the system must do:**
- Remind the recruiter automatically if the candidate has not confirmed.
- Show overdue confirmations in the daily worklist.
- Stop reminding as soon as the candidate confirms.

---

## 8. Flow — Onboarding and documents (before the first day)

**Who:** Agency HR

**A worker cannot start without these:**

- Updated CV
- PAN card
- Aadhaar card
- Bank account details
- Insurance details (spouse, child 1, child 2 — wherever applicable)
- Educational certificates
- Previous employment / experience documents
- UAN (Universal Account Number)
- Previous salary slips

**Steps:**

1. Candidate joins / joining date is confirmed.
2. Agency HR opens the onboarding checklist.
3. Documents are collected and uploaded against each item.
4. Documents are checked and marked verified.
5. KYC, background verification and police verification statuses are completed.
6. Employee record and HRMS ID are created.
7. Worker is deployed to the client site and location.
8. Attendance starts from day one.

**What the system must do:**
- Not mark onboarding complete while required documents are missing.
- Prevent duplicate employee records (same PAN, Aadhaar, bank account, or employee ID).
- Keep an expiry alert on insurance and police verification.
- Make sure the worker's site/location is valid and correct.

---

## 9. Flow — Daily attendance (worker's phone)

**Who:** Deployed Employee

**Every working day:**

1. Worker opens the app on their phone.
2. Worker taps **check-in** when starting work.
3. Worker taps **check-out** when finishing.
4. Time and location are recorded automatically.
5. If the worker forgets, they can raise a **regularisation request** with a reason, which needs approval.

**The app should also allow:**
- Leave application and balance tracking
- Attendance history
- Salary slips
- Personal details

**What the system must do:**
- Prevent double punches and wrong entries.
- Record location with the attendance (so wrong-location problems are caught).
- Work on a normal smartphone and mobile data.
- Never allow attendance to be changed after the month is closed, except through an approved correction.

---

## 10. Flow — Monthly attendance close

**Who:** Agency HR (submits), HQ HR (verifies and approves), Operations (reviews)

**The cycle:**
- Attendance period: **22nd of the month to the 21st of the next month**
- Payroll period: **1st to the 31st** of the month

**Steps:**

1. Every day's attendance is captured automatically from check-in/check-out.
2. At the end of the cycle, the system prepares the monthly attendance sheet automatically.
3. The system lists exceptions: missing punches, leave mismatch, wrong location, absences.
4. Each exception is corrected or explained.
5. **Agency HR submits** the attendance for their agency.
6. **HQ HR checks and verifies** it.
7. If something is wrong, HQ sends it back with comments; the agency corrects and resubmits.
8. **HQ approves.** The cycle is locked.
9. Payroll can now use the approved attendance.

**Delayed approvals:** The system tracks who is holding up approval, reminds them, and escalates if it crosses the deadline.

**This is the one thing the system must do perfectly:** automatically turn daily attendance into a clean, closed monthly report that payroll can trust — without manual Excel work.

---

## 11. Flow — Payroll and paysheet

**Who:** Finance Team, Agency HR, HQ HR

1. Payroll run starts after the attendance cycle is approved.
2. For every worker, the system calculates:
   - Payable days from attendance
   - Salary as per the salary structure
   - Deductions (PF, ESIC, professional tax, TDS, advances)
   - Net salary
3. A paysheet is generated: one row per employee, with days, gross, deductions, net.
4. The paysheet is shared with the concerned stakeholders/agency for processing.
5. Corrections create a new version — nothing is overwritten silently.
6. Salary slips are published to workers on their phones.

**What the system must do:**
- Block payroll for anyone whose attendance is not approved.
- Show payroll exceptions (missing bank details, missing UAN, missing salary structure).
- Keep the full history of every paysheet version.

---

## 12. Flow — Client payment then worker salary (the payment rule)

**Who:** Finance Team

**The rule is simple: we pay workers only after the client pays us.**

```
Client pays our invoice
        ↓
Finance confirms receipt
        ↓
Worker salary release is unlocked
        ↓
Salaries are paid
```

If the client has not paid:
- The worker salary is **held** (or flagged as blocked) with the reason "client payment pending".
- Any exception must be approved by management, with a reason, and be recorded.

**What the system must do:**
- Show, for every payroll line, whether the client has paid.
- Not allow "paid" status for salary while client payment is pending, unless an approved exception exists.
- Track the client's payment terms (credit days) from the invoice date.

---

## 13. Flow — Leave

**Who:** Deployed Employee, Agency HR / HQ HR / Operations

1. Worker applies for leave on the phone (type, dates, reason).
2. The right approver is chosen automatically by policy.
3. Approver approves or rejects.
4. Approved leave automatically updates the attendance sheet.
5. Every month, the **leave tracker is reconciled with attendance** before closing.
6. Differences must be explained and resolved — they cannot be ignored.

**Why this matters:** Leave mismatches are one of our biggest recurring monthly problems. The system must catch them before payroll, not after.

---

## 14. Flow — A worker disappears (absence without notice)

**Who:** Agency HR, concerned team

1. The system spots continuous absence with no approved leave.
2. A **warning letter / absenteeism notice** is issued.
3. Follow-up communication is made to find out the reason.
4. If there is still no response, the team follows up further.
5. **After 7 days with no response**, the worker is contacted and asked to submit their resignation.
6. Exit formalities proceed as per company policy.

**What the system must do:**
- Track the days automatically.
- Generate the letters and follow-up tasks on time.
- Record every attempt, so the process is defensible.

---

## 15. Flow — Exit and Full & Final (F&F) settlement

**Who:** Agency HR, Finance Team

1. Resignation or termination is recorded.
2. Last working day (LWD) is set; attendance stops after that date.
3. The HRMS record is updated with the exit.
4. Exit formalities are completed (handover, clearance, documents).
5. **Full & Final settlement is prepared separately from the monthly salary.**
6. **F&F must be completed within 2 days** of the last working day.
7. If the 2-day deadline is crossing, an alert goes to the responsible person and their manager.

**What the system must do:**
- Run F&F as a separate settlement, never mixed into the monthly payroll.
- Count the 2 days automatically and escalate on delay.
- Keep the settlement record permanently.

---

## 16. Flow — Billing, placement fees and guarantee period

**Who:** Finance Team, Management

**Placement fee:**
- The fee is agreed with the client — either a **fixed amount** or a **percentage of the candidate's annual CTC**.
- The fee and payment terms are part of the client agreement.
- The invoice is raised after the candidate joins, or after the agreed milestone.
- Payment is collected as per the credit period in the agreement.

**Contract staffing pricing:**
- **Contract price = total cost + service charges + applicable taxes**
- Total cost includes employee salary, statutory costs (PF, ESIC, bonus, gratuity, professional tax), and administrative costs.
- **Profit margin % = (selling price − total cost) ÷ selling price × 100**

**Guarantee period:**
- If a placed candidate leaves during the guarantee period, the agreed replacement or refund rule applies.
- The system must track the guarantee window and alert before it expires.

**What the system must do:**
- Never change the fee on an old placement when a client's rate changes. Each placement keeps the terms agreed at that time.
- Show margin per client and per worker deployment.
- Track invoice due dates and overdue payments.

---

## 17. Flow — Compliance (PF, ESIC, insurance, minimum wages)

**Who:** Agency HR, Finance Team, HQ HR

We are responsible for these for our deployed workers:

- **Provident Fund (PF)** — managed through the EPFO portal, based on eligibility.
- **ESIC** — for eligible workers within the wage ceiling (₹21,000 per month; ₹25,000 for persons with disabilities).
- **Employee insurance** — for workers not covered under ESIC.
- **GPA (Group Personal Accident)** — as per the agreed policy.
- **GMC (Group Mediclaim)** — as per the agreed policy, including eligible dependants.
- **WC Policy (Workmen Compensation)** — as applicable.
- **Minimum wages** — state-wise compliance.

**What the system must do:**
- Track who is covered and who is not.
- Warn before a policy expires.
- Flag any salary below the applicable minimum wage.
- Keep a compliance calendar with reminders and proof of payment.

---

## 18. Flow — What management looks at

**Who:** Management / CHRO

**Every day:**
- Number of open positions
- Positions closed against requirements
- Daily recruitment progress and pending positions
- Interview and selection status

**Every month end (one consolidated report):**
- Position / designation
- Candidate salary structure
- Candidate experience
- Date of joining
- KYC documentation status
- Insurance details
- Position-wise hiring and closure status

**Also visible by role:**
- HQ HR: overall employee data, attendance approvals, payroll MIS, compliance
- Agency HR: onboarding, documents, attendance, leave, payroll coordination
- Operations: deployment, attendance, leave, location-wise manpower
- Recruitment: vacancies, CV screening, interviews, selection, joining
- Finance: salary sheets, invoices, billing, payment status, F&F
- CHRO: overall MIS, manpower strength, recruitment, compliance, payroll summaries
- Employees: their own details, attendance, leave, salary slips

---

## 19. What the system should do automatically

These are the repetitive tasks we want the system to take over:

1. Generate the monthly attendance report from daily punches.
2. Reconcile leave against attendance and list differences.
3. Remind candidates to confirm joining until POP is received.
4. Remind approvers when attendance or payroll approval is pending.
5. Escalate F&F if the 2-day deadline is crossing.
6. Alert before insurance and police verification expire.
7. Alert before statutory due dates (PF, ESIC, professional tax).
8. Generate the daily and month-end MIS and email it.
9. Block payroll and salary release when the checks fail.
10. Flag duplicate candidates and duplicate employees.

---

## 20. Today vs tomorrow

| Problem today | What the system should change |
|---|---|
| Documents not uploaded on time → incomplete records and follow-ups | Onboarding checklist that blocks completion until documents are in |
| Delays in interview scheduling, offer release and joining confirmation | Automatic reminders, approvals and follow-ups |
| KYC document delays from candidates/agencies | Document request flow with status and escalation |
| Leave tracker and attendance mismatches every month | Automatic reconciliation before attendance closure |
| Wrong employee location in HRMS | Location validation at attendance and deployment |
| Two recruiters chasing the same candidate | Central candidate database with ownership and conflict resolution |
| Manual attendance consolidation for payroll | Automatic monthly attendance close after HQ approval |
| Salary paid before client payment | Payment gate in the system |
| Compliance deadlines missed | Compliance calendar with alerts |
| Month-end reports assembled by hand | One-click month-end MIS pack |

---

## 21. Plain-English glossary

| Term | Meaning |
|---|---|
| **POP** | Date of joining confirmed by the candidate |
| **KYC** | Identity documents (PAN, Aadhaar, bank details) |
| **BGV** | Background verification |
| **HRMS** | The system where employee records, attendance and payroll are kept |
| **Paysheet** | The monthly list of what each worker is paid, before salaries are released |
| **F&F** | Full & Final settlement — everything owed to a worker when they leave |
| **Guarantee period** | The period after joining during which a replacement/refund rule applies if the candidate leaves |
| **Attendance cycle** | The 22nd-to-21st period used to calculate attendance |
| **LWD** | Last working day |
| **UAN** | Universal Account Number for Provident Fund |

---

## 22. The simplest way to remember it

**Recruit → Check → Submit → Interview → Offer → Join → Document → Deploy → Attend → Close attendance → Payroll → Client pays → Pay worker → Exit → Settle in 2 days.**

If the system protects these steps in this order, keeps one record per person, and never allows the golden rules to break, it does what our business needs.

---

*This is the non-technical flow guide. The detailed requirements, user stories and module design are in `FRD-Recruitment-Staffing-Platform.md`, `User-Stories-Recruitment-Staffing-Platform.md` and `App-Module-Design-Recruitment-Staffing-Platform.md`.*