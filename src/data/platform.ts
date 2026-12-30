export interface ModuleMockupData {
  title: string;
  fields: string[];
  status?: string;
}

export interface ModuleExtra {
  inside: string[];
  roles: string[];
  rule?: string;
  mockup: ModuleMockupData;
}

export interface FamilyMeta {
  slug: 'recruit' | 'deploy' | 'pay-and-comply' | 'run-and-grow';
  stages: number[]; // 0-based indices into `thread`; [] for run-and-grow
  next: 'deploy' | 'pay-and-comply' | 'run-and-grow' | null;
}

export const moduleExtras: Record<string, ModuleExtra> = {
  'clients-requirements': {
    inside: [
      'Client master: contacts, sites, GSTIN and billing address.',
      'Requirements: position, skills, experience, budget, bill rate and fee terms; open, on hold or closed.',
      'Versioned agreements: fee model (fixed or % of annual CTC), payment terms, guarantee period, invoicing trigger.',
      'The fee, payment terms and guarantee in force stay with the requirement and are frozen onto the placement.',
    ],
    roles: ['Recruitment Team', 'Client', 'Management / CHRO'],
    rule: 'The fee, payment terms and guarantee stay with this requirement.',
    mockup: {
      title: 'Requirement record',
      fields: ['Client', 'Contacts', 'Sites', 'Position', 'Skills', 'Experience', 'Budget', 'Fee agreed'],
      status: 'Fee, payment terms and guarantee frozen onto the placement',
    },
  },
  'recruitment-ats': {
    inside: [
      'Vacancy approval before publishing.',
      'One central candidate database with clear ownership and duplicate detection on phone, email, PAN, resume hash and name + date of birth.',
      'The pipeline: sourcing, screening, interviews, selection, salary negotiation, offer, joining confirmation, documentation and onboarding.',
      'The standard interview feedback form and POP follow-up reminders.',
    ],
    roles: ['Recruitment Team', 'Client'],
    rule: 'No submission without the checklist: updated CV, agreed salary, previous payslips, KYC, BGV, police verification and the client’s eligibility criteria.',
    mockup: {
      title: 'Candidate pipeline',
      fields: ['Sourced', 'Screening', 'Interview', 'Selection', 'Offer', 'Joining', 'Onboarding'],
      status: 'Submission checklist complete',
    },
  },
  'placements-fees': {
    inside: [
      'Offer letters with the agreed salary structure, released only after the required approvals.',
      'Placement record: candidate, client, agreed CTC, frozen fee arrangement, joining date and HRMS ID.',
      'Fee from the frozen agreement: fixed or a percentage of annual CTC.',
      'Guarantee-period tracking with expiry alerts, free-replacement search and the refund/clawback obligation if not replaced.',
    ],
    roles: ['Recruitment Team', 'Finance Team', 'Client'],
    mockup: {
      title: 'Placement record',
      fields: ['Candidate', 'Client', 'Agreed CTC', 'Fee basis', 'Joining date', 'HRMS ID'],
      status: 'Guarantee period active',
    },
  },
};

export const familyMeta: Record<string, FamilyMeta> = {
  recruit: { slug: 'recruit', stages: [0, 1], next: 'deploy' },
};
