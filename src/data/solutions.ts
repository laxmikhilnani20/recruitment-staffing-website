export const agencyPage = {
  metaTitle: 'For staffing agencies',
  metaDescription: 'Manage client agreements, placements and contract staffing with OneHRDesk.',
  h1: 'For staffing agencies.',
  lede: 'Manage clients, placements and margins across every staffing contract.',
  scenarios: [
    {
      title: 'Two clients want the same candidate.',
      text: 'Check who owns the profile and which client has already seen it. Each client can review its own shortlist while the candidate follows the interview schedule.',
      slug: 'recruit', anchor: 'recruitment-ats', label: 'Candidate management',
    },
    {
      title: 'A client changes its fee.',
      text: 'Keep earlier placements on their agreed terms. When someone leaves, check which guarantee applies before promising a replacement.',
      slug: 'recruit', anchor: 'clients-requirements', label: 'Client agreements',
    },
    {
      title: 'A contract looks profitable on paper.',
      text: 'Check what remains after employer costs at each site. A delayed payment shows up separately so you can distinguish cash owed from margin earned.',
      slug: 'pay-and-comply', anchor: 'billing-receivables', label: 'Billing and receivables',
    },
  ],
};

export const companyPage = {
  metaTitle: 'For companies',
  metaDescription: 'Manage internal hiring, employee self-service and workforce planning with OneHRDesk.',
  h1: 'For companies.',
  lede: 'Manage employees across departments, shifts and locations.',
  scenarios: [
    {
      title: 'Who starts on Monday?',
      text: 'HR can check which new hires still owe documents. Site managers can see where each person belongs on the roster.',
      slug: 'deploy', anchor: 'workforce-hrms', label: 'Onboarding and shifts',
    },
    {
      title: 'Can I correct yesterday’s hours?',
      text: 'Employees can flag a missed check-in themselves. HR can review the request alongside approved leave before closing the month.',
      slug: 'run-and-grow', anchor: 'portals', label: 'Employee self-service',
    },
    {
      title: 'Can we afford another shift?',
      text: 'Compare staffing at each location with approved headcount. Include upcoming departures when deciding how many people to hire.',
      slug: 'run-and-grow', anchor: 'manpower-budget', label: 'Workforce planning',
    },
  ],
};
