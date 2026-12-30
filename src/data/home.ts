export const thread = [
  {
    stage: 'Requirement',
    detail: 'The client’s need, recorded: position, skills, experience, budget and the fee agreed.',
  },
  {
    stage: 'Candidate',
    detail: 'One central candidate database with duplicate protection and clear ownership.',
  },
  {
    stage: 'Employee',
    detail: 'A joined candidate becomes an employee; the HRMS ID is created once.',
  },
  {
    stage: 'Deployed',
    detail: 'Placed at a client site with a valid location and shift.',
  },
  {
    stage: 'Attendance',
    detail: 'Check-in and check-out from the phone. The cycle runs 22nd → 21st and HQ HR approves it.',
  },
  {
    stage: 'Payslip',
    detail: 'Payroll from approved attendance — gross, PF, ESIC, professional tax, TDS, gratuity, net.',
  },
  {
    stage: 'Invoice',
    detail: 'Invoice the client on the placement fee or finalised attendance, GST-ready.',
  },
  {
    stage: 'Margin',
    detail: 'True margin after statutory cost and insurance; receivables tracked to payment.',
  },
];

export const moduleGroups = [
  {
    family: 'Recruit',
    tone: 'accent',
    line: 'Find the role, the people and the fee.',
    modules: [
      {
        name: 'Clients & requirements',
        icon: 'briefcase',
        detail:
          'Clients, contacts, sites and versioned agreements. The fee, payment terms and guarantee in force are frozen onto the placement.',
      },
      {
        name: 'Recruitment (ATS)',
        icon: 'users',
        detail:
          'Vacancy approval, one candidate database with duplicate protection, the pipeline, interviews and the standard feedback form.',
      },
      {
        name: 'Placements & fees',
        icon: 'badge-check',
        detail:
          'Offer letters, placement records, the fee from the frozen agreement and guarantee-period tracking.',
      },
    ],
  },
  {
    family: 'Deploy',
    tone: 'teal',
    line: 'Put the right person on the right site.',
    modules: [
      {
        name: 'Contract staffing',
        icon: 'clipboard-clock',
        detail:
          'Deployment to a client site: salary negotiation → Head approval → offer, HRMS ID on onboarding, and true margin after statutory costs.',
      },
      {
        name: 'Workforce HRMS',
        icon: 'id-card',
        detail:
          'Onboarding checklist, document vault, KYC / BGV / police verification, employee master, attendance, leave, shifts and rosters.',
      },
    ],
  },
  {
    family: 'Pay & comply',
    tone: 'sand',
    line: 'Payroll, statutory and the invoice.',
    modules: [
      {
        name: 'Payroll & compliance',
        icon: 'receipt',
        detail:
          'Payroll from HQ-approved attendance, paysheets and payslips, PF, ESIC, professional tax, TDS, gratuity, insurance, compliance calendar and minimum wages.',
      },
      {
        name: 'Billing & receivables',
        icon: 'invoice',
        detail:
          'GST invoices from finalised attendance and placement terms, payment tracking, TDS, receivable ageing and margin.',
      },
    ],
  },
  {
    family: 'Run & grow',
    tone: 'mint',
    line: 'Portals, insight, manpower planning and your own brand.',
    modules: [
      {
        name: 'Portals',
        icon: 'smartphone',
        detail:
          'Mobile-first self-service for deployed employees, plus candidate, client and agency portals.',
      },
      {
        name: 'Analytics & MIS',
        icon: 'chart',
        detail: 'Daily MIS, the month-end MIS pack, the CHRO dashboard and scheduled email reports.',
      },
      {
        name: 'Attrition data',
        icon: 'user-minus',
        detail:
          'Attrition rate overall and by client, site, agency, role and tenure; voluntary vs involuntary; early attrition in the first 90 days; exit reasons; the cost of every exit; and the guarantee-period replacements it triggers.',
      },
      {
        name: 'Manpower budget',
        icon: 'calculator',
        detail:
          'The year’s people plan by month, client and site: approved headcount, planned hires and exits, salary and statutory cost, expected revenue and true margin, with actual payroll and billing beside the budget.',
      },
      {
        name: 'White-label & admin',
        icon: 'sliders',
        detail:
          'Your own logo, colours and domain; users and roles; masters; audit log; import and export.',
      },
    ],
  },
];

export const gates = [
  {
    title: 'No submission without the checklist',
    detail:
      'Updated CV, agreed salary, previous payslips, KYC, BGV, police verification, and the client’s eligibility criteria.',
  },
  {
    title: 'No payroll without HQ-approved attendance',
    detail:
      'The agency submits; HQ HR verifies and approves the 22 → 21 cycle; payroll reads only the closed cycle.',
  },
  {
    title: 'No salary before the client pays',
    detail:
      'Disbursement is held until the client’s payment is received. An exception needs management approval and a reason.',
  },
];

export const gateFacts = [
  'F&F in 2 days after the last working day',
  '7-day no-show → the position reopens',
  'Every change audit-logged',
];

export const easyPoints = [
  'One login for every role.',
  'Mobile-first for the deployed worker: attendance, leave and payslips on a basic smartphone.',
  'Every recruiter step is at most three clicks from the last.',
  'Gates, not warnings: the system stops a step that is not allowed.',
  'Duplicate-proof: one candidate, one employee record.',
  'Every change is logged: who, when, what changed.',
];

export const roles = [
  {
    name: 'Recruitment Team',
    icon: 'users',
    detail: 'Vacancies, CV screening, interview status, selection and joining updates.',
  },
  {
    name: 'Agency HR',
    icon: 'id-card',
    detail: 'Onboarding, documents, attendance submission, leave and payroll coordination for the agency.',
  },
  {
    name: 'HR – Head Office',
    icon: 'shield-check',
    detail: 'Verifies and approves attendance; payroll MIS, compliance and reporting across all agencies.',
  },
  {
    name: 'Operations Team',
    icon: 'map-pin',
    detail: 'Deployment details, attendance, leave and location-wise manpower.',
  },
  {
    name: 'Finance Team',
    icon: 'invoice',
    detail: 'Salary sheets, invoices, billing, payment status and F&F settlements.',
  },
  {
    name: 'Management / CHRO',
    icon: 'chart',
    detail: 'Overall MIS: manpower strength, recruitment, compliance, payroll summaries and performance.',
  },
  {
    name: 'Deployed Employee',
    icon: 'smartphone',
    detail: 'Check-in and check-out, leave, payslips and attendance history from the phone.',
  },
  {
    name: 'Client',
    icon: 'briefcase',
    detail: 'Gives the requirement, reviews candidates, gives feedback and pays invoices.',
  },
];

export const walkthrough = [
  {
    title: 'Requirement',
    text: 'The client needs 3 Java developers. The requirement is recorded with the position, skills, experience, budget and the agreed fee.',
    rule: 'The fee, payment terms and guarantee stay with this requirement.',
  },
  {
    title: 'Submit gate',
    text: 'Before a CV goes to the client, the candidate’s file has to be complete.',
    rule: 'Updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.',
  },
  {
    title: 'Interview and feedback',
    text: 'The interview is scheduled, the interviewer records the standard feedback form, and the decision is based on it.',
    rule: 'No candidate is marked selected without recorded feedback.',
  },
  {
    title: 'Offer and joining (POP)',
    text: 'Salary is negotiated, the Head approves where required, and the offer is released. Follow-ups continue until the candidate confirms the joining date (POP).',
    rule: 'Release follows approval of the salary and commercial terms.',
  },
  {
    title: 'Onboarding and HRMS ID',
    text: 'The candidate joins, the pre-joining document checklist is verified, and the employee record and HRMS ID are created.',
    rule: 'Onboarding is not complete until the required documents are in.',
  },
  {
    title: 'Attendance, 22 → 21',
    text: 'The deployed employee checks in and out from the phone. Daily records roll up into the monthly attendance sheet.',
    rule: 'The attendance cycle runs from the 22nd to the 21st of the next month.',
  },
  {
    title: 'HQ approval and paysheet',
    text: 'The agency submits attendance, HQ HR verifies and approves it, and the paysheet is prepared from the closed cycle.',
    rule: 'No payroll without verified, approved attendance.',
  },
  {
    title: 'Client pays, then salary',
    text: 'After the client’s payment is received, salaries are released, the invoice is settled and the margin is known.',
    rule: 'No salary before the client pays.',
  },
];

export const whatsNew = [
  {
    title: 'Attendance & leave, consolidated',
    detail:
      'Daily check-ins and approved leave land in one monthly attendance sheet, and leave always reflects as leave, not absence.',
  },
  {
    title: 'Gazette updates on the portal',
    detail:
      'When a government Gazette notification changes a statutory value such as minimum wages or the ESIC ceiling, the portal values are updated and a notification says what changed.',
  },
  {
    title: 'Shift roster on manager approval',
    detail: 'The shift roster is set automatically as soon as the reporting manager approves it.',
  },
  {
    title: 'Email alerts: probation, contract, joining, absenteeism',
    detail:
      'Automatic emails for probation, contract, joining-date intimation, attendance and absenteeism.',
  },
  {
    title: '7-day no-show → the position reopens',
    detail: 'If a candidate does not join within 7 days, or absconds, the position goes back to open.',
  },
  {
    title: 'Exit intimation',
    detail: 'An exit raises its intimation automatically.',
  },
  {
    title: 'Old vs new payslip difference',
    detail:
      'Compare the old and the new payslip and highlight what changed — especially when minimum wages are revised.',
  },
  {
    title: 'POP reminder → F&F on resignation',
    detail:
      'A reminder is sent as the joining date approaches (POP confirmation). If an employee resigns, F&F preparation starts automatically — settlement is due within 2 days of the last working day.',
  },
];

export const differentiators = [
  'One database, not five tools.',
  'Gates, not warnings.',
  'True margin, not pay-rate margin.',
  'Your brand, not ours.',
  'India-first: GST, PF, ESIC, TDS, minimum wages.',
];
