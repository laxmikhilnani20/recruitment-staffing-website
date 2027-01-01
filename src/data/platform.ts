export interface ModuleExtra {
  inside: string[];
}

export const moduleExtras: Record<string, ModuleExtra> = {
  'clients-requirements': {
    inside: [
      'Save client contacts, sites, GSTIN and billing addresses. Track open, paused and closed roles by skills, experience, budget and bill rate.',
      'Version each agreement. Placements retain the original fee, payment terms, invoicing trigger and guarantee period.',
    ],
  },
  'recruitment-ats': {
    inside: [
      'Approve vacancies before publishing. Assign each candidate to a recruiter and flag duplicates by phone, email, PAN, résumé hash or name and date of birth.',
      'Track sourcing, screening, interviews and standard feedback. Each recruiter step takes at most three clicks.',
    ],
  },
  'placements-fees': {
    inside: [
      'After salary negotiations, get the required approvals for pay and commercial terms before releasing an offer letter.',
      'Record the client, candidate, agreed CTC, joining date and HRMS ID. Charge a fixed fee or a percentage of annual CTC.',
      'Expiry alerts flag guarantees. Track free replacements and any refund or clawback due if a replacement falls through.',
    ],
  },
  'contract-staffing': {
    inside: [
      'Assign each employee to a client, position, site and shift. Track start date, status, salary structure and billing rate.',
      'Compare staffing levels across locations and see how statutory costs affect each contract’s margin.',
    ],
  },
  'workforce-hrms': {
    inside: [
      'Block duplicate employee IDs. Onboarding requires a CV, PAN, Aadhaar, UAN, bank and insurance details, education, work history and previous payslips.',
      'Store documents securely and track KYC, background checks and police verification.',
      'Manage shift rosters, leave policies and balances. Review mobile check-ins, check-outs and attendance corrections.',
    ],
  },
  'payroll-compliance': {
    inside: [
      'Calculate pay from salary structure, payable days, overtime, arrears and deductions. Retain each version of a corrected payslip.',
      'Track PF (EPFO and UAN), ESIC, professional tax, TDS, gratuity and state minimum wages. Manage GPA, GMC with eligible dependants and WC insurance.',
      'Schedule compliance reminders, track challans and ECR filings, and review gross pay, net pay, employer costs and pending approvals.',
      'Early salary release requires management approval and a recorded reason.',
    ],
  },
  'billing-receivables': {
    inside: [
      'Invoice placement fees or finalised attendance at 18% GST with GSTIN, SAC and place of supply. Bill final settlements separately.',
      'Track credit periods, ageing and receipts, including Section 194J TDS. Compare billing against payroll, insurance and statutory costs for each deployment.',
    ],
  },
  portals: {
    inside: [
      'Employees can request leave, correct attendance, check history, view payslips and update personal details on a basic smartphone using mobile data. No app download required.',
      'Candidates track applications and interviews, upload KYC documents and accept or decline offers.',
      'Clients review shortlists, schedule interviews, give feedback and approve offers when enabled. Partners submit attendance and compliance documents and coordinate payroll.',
    ],
  },
  'analytics-mis': {
    inside: [
      'Daily reports show vacancies, hires against requirements, interviews and selections. Schedule email reports or use the CHRO dashboard.',
      'Month-end reports cover recruitment, leave exceptions, staffing by site, missing documents, expiring insurance, outstanding invoices, payroll and final settlements.',
    ],
  },
  'attrition-data': {
    inside: [
      'Compare voluntary and involuntary exits by client, site, agency, role and tenure. Identify departures in the first 90 days, their reasons, costs and replacement obligations.',
    ],
  },
  'manpower-budget': {
    inside: [
      'Plan monthly headcount, hires and exits by client and site for the year. Compare actual payroll and billing with budgeted salaries, statutory costs, revenue and margin.',
    ],
  },
  'white-label-admin': {
    inside: [
      'Use your logo, colours and domain on pages and portals. Each organisation’s records stay separate. Assign access by role.',
      'Recruitment manages vacancies. Agency HR coordinates onboarding, Head Office HR oversees compliance and Operations tracks site staffing. Finance handles settlements. Management and the CHRO review performance.',
      'Import and export data. Configure agencies, clients, sites, designations, departments, cost centres, document and leave types, notifications, cycles, deadlines and statutory settings.',
      'An immutable audit log records who changed what and when.',
    ],
  },
};
