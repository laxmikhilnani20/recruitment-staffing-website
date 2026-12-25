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
