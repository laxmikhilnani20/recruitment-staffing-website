import { flat, rate, rupees } from './pricing';
import { contactEmail } from './site';

export function pricingEmail(employees: number) {
  const body = [
    'Hello OneHRDesk,',
    '',
    `Please help me compare plans for ${employees} ${employees === 1 ? 'employee' : 'employees'} on payroll.`,
    `Flat plan: ${rupees(flat)} per month.`,
    `Per-employee plan: ${rupees(rate * employees)} per month.`,
    'Both estimates exclude 18% GST.',
  ].join('\r\n');

  return `mailto:${contactEmail}?subject=Pricing%20enquiry&body=${encodeURIComponent(body)}`;
}
