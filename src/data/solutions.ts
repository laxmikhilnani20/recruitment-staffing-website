import { withBase } from './site';

export interface SolutionFamilyBenefit {
  slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
  benefit: string;
}

export interface SolutionPage {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  openingLine?: string;
  familyBenefits: SolutionFamilyBenefit[];
  flow: 'cycle' | 'lifecycle';
  flowHeading: string;
  flowItems: string[];
  teamHeading: string;
  roleNames: string[];
  portalHeading: string;
  portalItems: string[];
  controls: string[];
  crossLink: { label: string; href: string; note: string };
}

export const agencyPage: SolutionPage = {
  metaTitle: 'For staffing agencies',
  metaDescription: 'OneHRDesk for staffing and recruitment agencies: hire, deploy, pay and bill from one login.',
  h1: 'For staffing agencies.',
  lede: 'Hire, deploy, pay and bill from one login, under your own brand.',
  openingLine: 'Run your whole staffing business from one login.',
  familyBenefits: [
    { slug: 'recruit', benefit: 'Find the role, the people and the fee, from requirement to placement.' },
    { slug: 'deploy', benefit: 'Put the right person on the right site and keep attendance clean.' },
    { slug: 'pay-and-comply', benefit: 'Payroll only from approved attendance, GST invoices and the true margin.' },
    { slug: 'run-and-grow', benefit: 'Portals, MIS, attrition, manpower budget and your own brand.' },
  ],
  flow: 'cycle',
  flowHeading: 'The monthly cycle.',
  flowItems: [
    'Check-in and check-out on the phone',
    'Cycle 22nd to 21st: the agency submits',
    'HQ HR verifies and approves',
    'Paysheet from the closed cycle',
    'Client pays, then salary is released',
    'GST invoice, then margin',
  ],
  teamHeading: 'Built for your team.',
  roleNames: ['Recruitment Team', 'Agency HR', 'HR – Head Office', 'Operations Team', 'Finance Team', 'Management / CHRO'],
  portalHeading: 'What your clients and candidates see.',
  portalItems: [
    'Client portal: shortlists, interview feedback and schedule.',
    'Candidate portal: application status, interview schedule, offer accept or decline.',
    'Employee self-service on the phone: attendance, leave and payslips.',
    'Your own logo, colours and domain.',
  ],
  controls: [
    'Records scoped to your organisation.',
    'Role-based access.',
    'An immutable audit log.',
    'Duplicate-proof candidate and employee records.',
  ],
  crossLink: {
    label: 'For companies',
    href: withBase('/solutions/companies/'),
    note: 'Onboarding and managing your own workforce.',
  },
};
