const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a root-relative path with the site's configured base path ('' at the domain root). */
export const withBase = (path = '/') => `${base}/${path.replace(/^\/+/, '')}`;

export const site = {
  brandName: 'OneHRDesk',
  productName: 'Recruitment & Staffing Platform',
  description:
    'OneHRDesk runs a recruitment and staffing business end to end: clients, candidates, deployment, attendance, payroll, compliance, manpower budget and billing.',
  nav: [
    { label: 'Home', href: withBase('/') },
    { label: 'About Us', href: withBase('/about/') },
    { label: 'Pricing', href: withBase('/#pricing') },
    { label: 'Contact', href: withBase('/contact/') },
  ],
  contact: {
    email: 'hello@onehrdesk.com',
    phone: '+91 00000 00000', // placeholder
    location: 'India',
  },
  social: [
    { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/onehrdesk' }, // placeholder
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/onehrdesk' }, // placeholder
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/onehrdesk' }, // placeholder
    { label: 'X', icon: 'x', href: 'https://x.com/onehrdesk' }, // placeholder
  ],
};
