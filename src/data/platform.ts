export interface ModuleMockupData {
  title: string;
  fields: string[];
  status?: string;
}

export interface ModuleExtra {
  inside: string[];
  roles: string[];
  rule?: string;
  mockup: ModuleMockupData;
}

export interface FamilyMeta {
  slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
  stages: number[]; // 0-based indices into `thread`; [] for run-and-grow
  next: 'deploy' | 'pay-and-comply' | 'run-and-grow' | null;
}

export const moduleExtras: Record<string, ModuleExtra> = {
  'clients-requirements': {
    inside: [
      'Client master: contacts, sites, GSTIN and billing address.',
      'Requirements: position, skills, experience, budget, bill rate and fee terms; open, on hold or closed.',
      'Versioned agreements: fee model (fixed or % of annual CTC), payment terms, guarantee period, invoicing trigger.',
      'The fee, payment terms and guarantee in force stay with the requirement and are frozen onto the placement.',
    ],
    roles: ['Recruitment Team', 'Client', 'Management / CHRO'],
    rule: 'The fee, payment terms and guarantee stay with this requirement.',
    mockup: {
      title: 'Requirement record',
      fields: ['Client', 'Contacts', 'Sites', 'Position', 'Skills', 'Experience', 'Budget', 'Fee agreed'],
      status: 'Fee, payment terms and guarantee frozen onto the placement',
    },
  },
  'recruitment-ats': {
    inside: [
      'Vacancy approval before publishing.',
      'One central candidate database with clear ownership and duplicate detection on phone, email, PAN, resume hash and name + date of birth.',
      'The pipeline: sourcing, screening, interviews, selection, salary negotiation, offer, joining confirmation, documentation and onboarding.',
      'The standard interview feedback form and POP follow-up reminders.',
    ],
    roles: ['Recruitment Team', 'Client'],
    rule: 'No submission without the checklist: updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.',
    mockup: {
      title: 'Candidate pipeline',
      fields: ['Sourced', 'Screening', 'Interview', 'Selection', 'Offer', 'Joining', 'Onboarding'],
      status: 'Submission checklist complete',
    },
  },
  'placements-fees': {
    inside: [
      'Offer letters with the agreed salary structure, released only after the required approvals.',
      'Placement record: candidate, client, agreed CTC, frozen fee arrangement, joining date and HRMS ID.',
      'Fee from the frozen agreement: fixed or a percentage of annual CTC.',
      'Guarantee-period tracking with expiry alerts, free-replacement search and the refund/clawback obligation if not replaced.',
    ],
    roles: ['Recruitment Team', 'Finance Team', 'Client'],
    mockup: {
      title: 'Placement record',
      fields: ['Candidate', 'Client', 'Agreed CTC', 'Fee basis', 'Joining date', 'HRMS ID'],
      status: 'Guarantee period active',
    },
  },
  'contract-staffing': {
    inside: [
      'Deployment record: employee, client, position, site, start date, salary structure, bill rate and status.',
      'The sequence: client requirement → CV shortlist → salary negotiation → Head approval → offer release → onboarding confirmation.',
      'HRMS ID on onboarding; the employee record is created from the placement with no re-entry.',
      'Cost model and true margin before and after statutory load, plus the deployment dashboard for manpower strength and location-wise deployment.',
    ],
    roles: ['Operations Team', 'HR – Head Office', 'Agency HR', 'Finance Team'],
    rule: 'Release follows approval of the salary and commercial terms.',
    mockup: {
      title: 'Deployment record',
      fields: ['Employee', 'Client', 'Position', 'Site', 'Shift', 'Salary structure', 'Bill rate'],
      status: 'True margin after statutory cost and insurance',
    },
  },
  'workforce-hrms': {
    inside: [
      'Onboarding checklist and document vault: CV, PAN, Aadhaar, bank details, insurance details, education, previous employment, UAN, previous payslips.',
      'KYC, BGV and police verification; employee master with unique identifiers and duplicate blocking.',
      'Mobile check-in and check-out, leave policies and balances, shifts and rosters, attendance history and regularization.',
      'Attendance cycle 22nd to 21st, agency submit and HQ approval, exits, 7-day no-show and F&F with a 2-day SLA.',
    ],
    roles: ['Agency HR', 'HR – Head Office', 'Operations Team', 'Deployed Employee'],
    rule: 'Onboarding is not complete until the required documents are in. The attendance cycle runs from the 22nd to the 21st. F&F in 2 days after the last working day.',
    mockup: {
      title: 'Employee master',
      fields: ['HRMS ID', 'PAN', 'Aadhaar', 'Bank details', 'UAN', 'Documents', 'KYC', 'BGV', 'Police verification'],
      status: 'Cycle 22 → 21',
    },
  },
  'payroll-compliance': {
    inside: [
      'Payroll from HQ-approved attendance: salary structure, payable days, overtime and arrears, deductions.',
      'Paysheets and payslips; version-controlled re-issue on correction.',
      'PF (EPFO, UAN), ESIC, professional tax, TDS and gratuity; insurance (GPA, GMC with eligible dependants, WC) and state-wise minimum wages.',
      'Compliance calendar with reminders, challans and ECR tracking, and payroll MIS: headcount, gross and net, employer cost, pending approvals.',
    ],
    roles: ['Finance Team', 'HR – Head Office', 'Deployed Employee'],
    rule: 'No payroll without HQ-approved attendance. No salary before the client pays.',
    mockup: {
      title: 'Payslip',
      fields: ['Gross', 'PF', 'ESIC', 'Professional tax', 'TDS', 'Gratuity', 'Net'],
      status: 'Payroll reads only the closed cycle',
    },
  },
  'billing-receivables': {
    inside: [
      'GST invoices (18%, GSTIN, SAC, place of supply) from the placement fee or finalized attendance.',
      'Invoice timing per agreement, credit-period tracking, payment recording including TDS under Section 194J.',
      'Receivable ageing, and F&F billed as a separate settlement.',
      'Margin reporting per deployment: billing, payroll cost and statutory cost.',
    ],
    roles: ['Finance Team', 'Management / CHRO', 'Client'],
    mockup: {
      title: 'Invoice',
      fields: ['GSTIN', 'SAC', 'Place of supply', 'GST 18%', 'Due date', 'Payment status', 'TDS'],
      status: 'Receivables tracked to payment',
    },
  },
  portals: {
    inside: [
      'Deployed employee self-service (mobile-first): check-in and check-out, leave, payslips, attendance history, regularization requests and personal details.',
      'Candidate portal: application status, interview schedule, offer accept or decline, document upload and KYC.',
      'Client portal: shortlists and profiles, interview feedback, schedule, and offer approval where configured.',
      'Agency or partner portal: submitted attendance, payroll coordination, documents and compliance submissions.',
    ],
    roles: ['Deployed Employee', 'Client', 'Recruitment Team', 'Agency HR'],
    mockup: {
      title: 'Employee self-service',
      fields: ['Check-in', 'Check-out', 'Leave', 'Payslips', 'Attendance history', 'Profile'],
      status: 'Mobile-first web app, no app download',
    },
  },
  'analytics-mis': {
    inside: [
      'Daily MIS: open positions, positions closed against requirements, daily recruitment progress, pending positions, interview and selection status.',
      'Month-end recruitment MIS, attendance and leave MIS (pending approvals, leave exceptions, location-wise manpower).',
      'Compliance MIS (PF, ESIC, insurance, expiring policies, missing documents) and finance MIS (invoices, payments, ageing, payroll payable, F&F).',
      'CHRO dashboard and scheduled email reports.',
    ],
    roles: ['Management / CHRO', 'HR – Head Office', 'Operations Team', 'Finance Team'],
    mockup: {
      title: 'MIS pack',
      fields: ['Daily MIS', 'Month-end MIS', 'Attendance & leave', 'Compliance', 'Finance', 'CHRO dashboard'],
      status: 'Scheduled email reports',
    },
  },
  'attrition-data': {
    inside: [
      'Attrition overall and by client, site, agency, role and tenure.',
      'Voluntary vs involuntary; early attrition in the first 90 days; exit reasons.',
      'The cost of every exit, and the guarantee-period replacements it triggers.',
    ],
    roles: ['Management / CHRO', 'HR – Head Office'],
    mockup: {
      title: 'Attrition data',
      fields: ['Overall', 'By client', 'By site', 'By agency', 'By role', 'By tenure', 'First 90 days', 'Exit reasons', 'Cost of exit', 'Guarantee replacements'],
    },
  },
  'manpower-budget': {
    inside: [
      'The year’s people plan by month, client and site.',
      'Approved headcount, planned hires and exits.',
      'Salary and statutory cost, expected revenue and true margin.',
      'Actual payroll and billing shown beside the budget.',
    ],
    roles: ['Management / CHRO', 'HR – Head Office', 'Finance Team'],
    mockup: {
      title: 'Manpower budget',
      fields: ['Month', 'Client', 'Site', 'Approved headcount', 'Planned hires', 'Planned exits', 'Salary and statutory cost', 'Expected revenue', 'True margin', 'Actual payroll', 'Actual billing'],
    },
  },
  'white-label-admin': {
    inside: [
      'Your own logo, colours and domain, with pages and portals under your brand.',
      'Users and roles with role-based access, plus the agency master.',
      'Masters: clients, sites, designations, departments, cost centres, document types, leave types, notification templates.',
      'Immutable audit log, import and export, and tenant settings for cycles, SLAs and statutory parameters.',
    ],
    roles: ['Management / CHRO', 'HR – Head Office'],
    rule: 'Every change is audit-logged.',
    mockup: {
      title: 'Tenant settings',
      fields: ['Logo', 'Colours', 'Domain', 'Users & roles', 'Masters', 'Audit log', 'Import / export'],
      status: 'Every change audit-logged',
    },
  },
};

export const familyMeta: Record<string, FamilyMeta> = {
  recruit: { slug: 'recruit', stages: [0, 1], next: 'deploy' },
  deploy: { slug: 'deploy', stages: [2, 3, 4], next: 'pay-and-comply' },
  'pay-and-comply': { slug: 'pay-and-comply', stages: [5, 6, 7], next: 'run-and-grow' },
  'run-and-grow': { slug: 'run-and-grow', stages: [], next: null },
};
