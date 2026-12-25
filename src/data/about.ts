// Temporarily relocated from src/data/home.ts so the Home page data file can
// hold only the minimal Home content while About still renders these sections
// (Task 2 rewrites the About page and drops them).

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

export const pillars = [
  {
    title: 'One thread, no re-entry',
    text: 'A candidate becomes an employee, gets deployed, marks attendance, gets a payslip, appears on an invoice and in the margin report — without anyone re-typing anything.',
  },
  {
    title: 'All in one',
    text: 'ATS, client and revenue CRM, contract staffing, workforce HRMS, payroll and compliance, billing and analytics — in one login and one database.',
  },
  {
    title: 'White-label',
    text: 'Your logo, your colours, your domain. Clients and candidates see your brand, not ours.',
  },
  {
    title: 'India-first',
    text: 'GST, PF via EPFO, ESIC, professional tax, TDS, gratuity, GPA / GMC / WC insurance, state-wise minimum wages and the DPDP Act 2023.',
  },
];

export const principles = [
  {
    title: 'One thread, no re-entry',
    text: 'The placement creates the employee; the deployment creates the attendance scope; the closed attendance creates the paysheet.',
  },
  {
    title: 'Gates, not warnings',
    text: 'Submission, offer release, onboarding, payroll and disbursement are blocked until their preconditions pass.',
  },
  {
    title: 'Head Office approval inside agency workflows',
    text: 'The agency submits; HQ verifies and approves. It is a state in the system, not a comment field.',
  },
  {
    title: 'Duplicate-proof by design',
    text: 'A central candidate database with ownership, and unique-identifier checks for every employee.',
  },
  {
    title: 'Mobile-first for the deployed employee',
    text: 'Attendance, leave and payslips work on a basic smartphone over mobile data.',
  },
  {
    title: 'Audit everything that moves money or attendance',
    text: 'Every change is immutable and attributable.',
  },
  {
    title: 'Automate the monthly attendance closure',
    text: 'Daily punches rolled into one monthly sheet, exceptions surfaced, the cycle closed for payroll.',
  },
  {
    title: 'Multi-agency by default',
    text: 'An agency master, agency-scoped users and HQ-wide views inside one tenant.',
  },
];

export const roadmap = [
  {
    phase: 'Phase 0',
    title: 'Prototype',
    text: 'About 4–6 weeks. The whole flow on screen with dummy data, to confirm it matches how your agency actually works.',
  },
  {
    phase: 'Phase 1',
    title: 'Core recruitment',
    text: 'About 3–4 months. Clients, requirements, candidates, interviews, offers, placements, dashboards and reports.',
  },
  {
    phase: 'Phase 2',
    title: 'Clients and money',
    text: 'About 2–3 months. Client and candidate portals, e-sign, invoices and payment tracking, white-label domain.',
  },
  {
    phase: 'Phase 3',
    title: 'Contract staffing and payroll',
    text: 'About 3–4 months. Deployments, rate cards, timesheets, true margin, payroll with PF, ESIC, professional tax, TDS, gratuity, insurance and challans.',
  },
  {
    phase: 'Phase 4',
    title: 'Workforce HRMS',
    text: 'About 2–3 months. Employee records, onboarding documents, attendance, shifts, leave, self-service, exit and F&F.',
  },
  {
    phase: 'Phase 5',
    title: 'Performance and engagement',
    text: 'About 2–3 months. Goals and appraisals, training, announcements, surveys, HR helpdesk and expense claims.',
  },
  {
    phase: 'Phase 6',
    title: 'Scale',
    text: 'Ongoing. Smart candidate matching, job-board links, WhatsApp, mobile app and vendor portal.',
  },
];

export const neverList = [
  {
    title: 'Not a job board',
    text: 'Naukri, LinkedIn and Indeed stay where candidates are found; the platform keeps the record.',
  },
  {
    title: 'Not your accountant',
    text: 'It produces invoices and payroll data and tracks challans and deadlines; Tally or Zoho Books files the returns.',
  },
  {
    title: 'Not a background-verification or skill-testing vendor',
    text: 'Those stay with specialist vendors; the platform links to them.',
  },
  {
    title: 'Not a video-calling platform',
    text: 'Meet, Zoom and Teams do that; the platform can create the link.',
  },
  {
    title: 'Not a payment processor or lender',
    text: 'Payment gateway links, yes; lending, no.',
  },
  {
    title: 'Not biometric hardware',
    text: 'It reads from the devices you already have.',
  },
];
