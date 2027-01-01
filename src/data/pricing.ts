export const flat = 10000;
export const rate = 850;
export const limit = 50;
export const rupees = (value:number) => `₹${value.toLocaleString('en-IN')}`;
export const pricingPlans = [
  {
    name: 'Flat',
    price: rupees(flat),
    unit: 'per month',
    fit: 'Up to 50 employees on payroll',
    detail: 'One flat price for the whole platform, up to 50 people on payroll. Every module, every role.',
    icon: 'users',
  },
  {
    name: 'Per employee',
    price: rupees(rate),
    unit: 'per employee, per month',
    fit: 'Pay only for the people you run',
    detail: 'No flat fee. Pay per employee on payroll. Every module, every role.',
    icon: 'id-card',
  },
];

export const pricingNotes = [
  'Prices exclude 18% GST.',
  'Start with a 14-day free trial.',
  'Annual billing comes at a discount.',
];
