const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a root-relative path with the site's configured base path ('' at the domain root). */
export const withBase = (path = '/') => `${base}/${path.replace(/^\/+/, '')}`;
export const contactEmail = 'hello@onehrdesk.com';

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const site = {
  brandName: 'OneHRDesk',
  productName: 'Recruitment & Staffing Platform',
  description:
    'OneHRDesk runs a recruitment and staffing business end to end: clients, candidates, deployment, attendance, payroll, compliance, manpower budget and billing.',
  cta: { label: 'Get in touch', href: withBase('/contact/') },
  nav: [
    {
      label: 'Platform',
      href: withBase('/platform/'),
      children: [
        { label: 'Platform overview', href: withBase('/platform/') },
        { label: 'Recruit', href: withBase('/platform/recruit/') },
        { label: 'Deploy', href: withBase('/platform/deploy/') },
        { label: 'Pay & comply', href: withBase('/platform/pay-and-comply/') },
        { label: 'Run & grow', href: withBase('/platform/run-and-grow/') },
      ],
    },
    {
      label: 'Solutions',
      href: withBase('/solutions/staffing-agencies/'),
      children: [
        { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/') },
        { label: 'For companies', href: withBase('/solutions/companies/') },
      ],
    },
    { label: 'How it works', href: withBase('/how-it-works/') },
    { label: 'Pricing', href: withBase('/pricing/') },
    { label: 'About', href: withBase('/about/') },
  ],
  footerGroups: [
    {
      label: 'Platform',
      links: [
        { label: 'Platform overview', href: withBase('/platform/') },
        { label: 'Recruit', href: withBase('/platform/recruit/') },
        { label: 'Deploy', href: withBase('/platform/deploy/') },
        { label: 'Pay & comply', href: withBase('/platform/pay-and-comply/') },
        { label: 'Run & grow', href: withBase('/platform/run-and-grow/') },
      ],
    },
    {
      label: 'Solutions',
      links: [
        { label: 'For staffing agencies', href: withBase('/solutions/staffing-agencies/') },
        { label: 'For companies', href: withBase('/solutions/companies/') },
      ],
    },
    {
      label: 'Company',
      links: [
        { label: 'About', href: withBase('/about/') },
        { label: 'Pricing', href: withBase('/pricing/') },
        { label: 'Updates', href: withBase('/updates/') },
        { label: 'Contact', href: withBase('/contact/') },
      ],
    },
  ],
  contact: {
    email: contactEmail,
    location: 'India',
  },
};
