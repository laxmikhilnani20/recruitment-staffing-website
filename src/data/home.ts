export type FamilySlug = 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';

export interface ModuleGroup {
  family: string;
  slug: FamilySlug;
  modules: { name: string; anchor: string; icon: string }[];
}

export const moduleGroups: ModuleGroup[] = [
  {
    family: 'Recruit',
    slug: 'recruit',
    modules: [
      {
        name: 'Clients & requirements',
        anchor: 'clients-requirements',
        icon: 'briefcase',
      },
      {
        name: 'Recruitment (ATS)',
        anchor: 'recruitment-ats',
        icon: 'users',
      },
      {
        name: 'Placements & fees',
        anchor: 'placements-fees',
        icon: 'badge-check',
      },
    ],
  },
  {
    family: 'Deploy',
    slug: 'deploy',
    modules: [
      {
        name: 'Contract staffing',
        anchor: 'contract-staffing',
        icon: 'clipboard-clock',
      },
      {
        name: 'Workforce HRMS',
        anchor: 'workforce-hrms',
        icon: 'id-card',
      },
    ],
  },
  {
    family: 'Pay & comply',
    slug: 'pay-and-comply',
    modules: [
      {
        name: 'Payroll & compliance',
        anchor: 'payroll-compliance',
        icon: 'receipt',
      },
      {
        name: 'Billing & receivables',
        anchor: 'billing-receivables',
        icon: 'invoice',
      },
    ],
  },
  {
    family: 'Run & grow',
    slug: 'run-and-grow',
    modules: [
      {
        name: 'Portals',
        anchor: 'portals',
        icon: 'smartphone',
      },
      {
        name: 'Analytics & MIS',
        anchor: 'analytics-mis',
        icon: 'chart',
      },
      {
        name: 'Attrition data',
        anchor: 'attrition-data',
        icon: 'user-minus',
      },
      {
        name: 'Manpower budget',
        anchor: 'manpower-budget',
        icon: 'calculator',
      },
      {
        name: 'White-label & admin',
        anchor: 'white-label-admin',
        icon: 'sliders',
      },
    ],
  },
];

export const walkthrough = [
  {stage:'A vacancy opens', detail:'Northstar needs a service engineer for its Pune site.', record:['Requirement 024', 'Field service · 3 years’ experience']},
  {stage:'Asha applies', detail:'Her recruiter checks the file and sends her profile to Northstar.', record:['Shortlisted', 'Documents verified']},
  {stage:'The interview', detail:'Northstar records its feedback before the team can mark Asha as selected.', record:['Recommended', 'Interview complete · 12 May']},
  {stage:'An offer arrives', detail:'Asha accepts the offer and confirms her start date.', record:['Joining 1 June', 'Gross salary · ₹35,000 a month']},
  {stage:'Her first day', detail:'Her placement becomes an employee record. Nobody has to type her details again.', record:['EMP-024', 'Pune · 09:00 to 18:00']},
  {stage:'On site', detail:'Asha checks in on her phone each morning. Her manager can see her hours.', record:['Day shift', '08:57 in · 18:03 out']},
  {stage:'The first paysheet', detail:'HQ approves her attendance. Payroll calculates her pay for the days worked.', record:['Attendance approved', 'Paysheet ready for review']},
  {stage:'Payday', detail:'Northstar settles its invoice. Asha can now open her payslip and see her deductions.', record:['Salary released', 'Invoice paid · Margin recorded']},
];

export const whatsNew = [
  {title: 'Attendance & leave, consolidated', detail: 'The monthly sheet now counts approved leave separately from absences.', href: '/platform/deploy/#workforce-hrms'},
  {title: 'Gazette notifications', detail: 'The portal flags updated statutory values, including minimum wages and the ESIC ceiling.', href: '/platform/pay-and-comply/#payroll-compliance'},
  {title: 'Shift rosters', detail: 'A manager’s approval now sets the roster automatically.'},
  {title: 'Email alerts', detail: 'Teams receive updates about probation, contracts, joining dates, attendance and absences.'},
  {title: 'Unfilled positions', detail: 'A position reopens if the candidate fails to join within seven days or leaves without notice.', href: '/platform/recruit/#recruitment-ats'},
  {title: 'Exit notices', detail: 'Recording an exit triggers a notification.'},
  {title: 'Payslip comparison', detail: 'See exactly which amounts changed after a revision.', href: '/platform/pay-and-comply/#payroll-compliance'},
  {title: 'POP reminder → F&F on resignation', detail: 'Joining reminders go out before the start date. Resignation starts final settlement automatically.', href: '/platform/deploy/#workforce-hrms'},
];
