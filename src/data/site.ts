const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a root-relative path with the site's configured base path ('' at the domain root). */
export const withBase = (path = '/') => `${base}/${path.replace(/^\/+/, '')}`;

export const site = {
  brandName: '', // intentionally blank for now
  productName: 'Recruitment & Staffing Platform',
  description:
    'One platform for recruitment, deployment, attendance, payroll, compliance and billing. Built for Indian staffing agencies.',
  nav: [
    { label: 'Home', href: withBase('/') },
    { label: 'About Us', href: withBase('/about/') },
    { label: 'Contact', href: withBase('/contact/') },
  ],
  contact: {
    email: 'hello@example.com', // placeholder
    phone: '+91 00000 00000', // placeholder
    location: 'India',
  },
};
