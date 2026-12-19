export const CV_PDF_PATH = '/assets/aistudio/Shahid_Ahmed_CV_Dec_2026_04017e7d.pdf';
export const CV_DOWNLOAD_FILENAME = 'Shahid_Ahmed_CV_Dec_2026.pdf';

export const PROFILE = {
  name: 'Shahid Ahmed',
  title: 'Accountant & Accounts Executive',
  location: 'Hojai, Assam, India',
  availability: 'Immediate Joiner',
  phone: '+91 8486917490',
  phoneHref: 'tel:+918486917490',
  email: 'shahid.ah406@gmail.com',
  linkedin: 'https://linkedin.com/in/shahid-accountant',
  linkedinLabel: 'linkedin.com/in/shahid-accountant',
  summary:
    'Accountant with 4+ years of experience in full-cycle accounting, accounts payable/receivable (AP/AR), bank and vendor reconciliations, and statutory compliance (GST, TDS, EPF/ESI) across healthcare and international hospitality. Administered payroll for 125+ employees, maintained audit-ready ledgers, and supported timely month-end close.',
  openTo: 'India & Gulf Opportunities',
};

export const KEY_METRICS = [
  {
    value: '4+ Years',
    label: 'Full-cycle accounting across healthcare and international hospitality',
  },
  {
    value: '125+ Staff',
    label: 'End-to-end payroll administered via Qatar WPS and India EPF/ESI',
  },
  {
    value: '100% On-Time',
    label: 'Monthly GSTR-1, GSTR-3B and quarterly TDS statutory filings',
  },
  {
    value: 'Zero Discrepancy',
    label: 'Daily POS cash and end-of-day reconciliation track record',
  },
];

export type ExperienceCategory = 'all' | 'accounting' | 'teaching' | 'retail';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  employmentNote?: string;
  category: Exclude<ExperienceCategory, 'all'>;
  highlights: {
    area: string;
    detail: string;
  }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'coaching-tutor',
    role: 'Tutor',
    organization: 'Private Coaching Centers',
    location: 'Hojai, Assam',
    period: 'January 2026 – Present',
    employmentNote: 'Part-Time',
    category: 'teaching',
    highlights: [
      {
        area: 'Academic Instruction',
        detail:
          'Conduct coaching classes in Accountancy for Classes 11 and 12 and Assamese for Classes 9 and 10 at several private coaching centers.',
      },
    ],
  },
  {
    id: 'rare-burger',
    role: 'Accountant',
    organization: 'The Rare Burger',
    location: 'Doha, Qatar',
    period: 'November 2023 – January 2026',
    category: 'accounting',
    highlights: [
      {
        area: 'General Accounting',
        detail:
          'Managed daily accounting in QuickBooks, posting journal entries and maintaining general ledgers with accurate, complete transaction records.',
      },
      {
        area: 'AP/AR and Reconciliations',
        detail:
          'Processed supplier invoices and customer billing; completed monthly bank and supplier statement reconciliations, resolving discrepancies and preventing overdue accounts to keep books audit-ready.',
      },
      {
        area: 'Payroll Administration',
        detail:
          "Administered monthly payroll and salary disbursements for 125+ staff through Qatar's Wage Protection System (WPS), ensuring timely payment and regulatory compliance.",
      },
      {
        area: 'Inventory Control',
        detail:
          'Tracked purchases, sales, and transfers of food and operational supplies to produce accurate monthly inventory valuations and variance reports.',
      },
      {
        area: 'Reporting and Audits',
        detail:
          'Prepared monthly MIS reports and financial summaries for senior management and organised documentation to support external audits.',
      },
    ],
  },
  {
    id: 'arogya-clinic',
    role: 'Accountant',
    organization: 'Arogya Clinic & Laboratory',
    location: 'Hojai, Assam',
    period: 'July 2021 – October 2023',
    category: 'accounting',
    highlights: [
      {
        area: 'Full-Cycle Accounting',
        detail:
          'Handled end-to-end accounting in Tally Prime and Advanced Excel, covering AP/AR, daily cash collections, bank deposits, and general ledger postings.',
      },
      {
        area: 'GST and TDS Compliance',
        detail:
          'Achieved 100% on-time filing of monthly GSTR-1 and GSTR-3B returns; reconciled GSTR-2B against purchase registers; calculated TDS on vendor and contractor payments and filed quarterly returns.',
      },
      {
        area: 'Payroll and Statutory Filing',
        detail:
          'Processed monthly payroll and managed EPF/ESI compliance and records for 24 clinic and laboratory staff.',
      },
      {
        area: 'Reporting and Cost Control',
        detail:
          'Prepared monthly and quarterly financial statements, including P&L reports, to support budgeting and cost control.',
      },
      {
        area: 'Cash and Reconciliation',
        detail:
          'Performed regular bank and petty cash reconciliations and monitored patient receivables, vendor balances, and medical inventory.',
      },
    ],
  },
  {
    id: 'fila-india',
    role: 'Retail Sales Executive',
    organization: 'FILA India Limited',
    location: 'Guwahati, Assam',
    period: 'November 2019 – June 2021',
    category: 'retail',
    highlights: [
      {
        area: 'Cash and POS Management',
        detail:
          'Handled store billing, POS cash operations, and end-of-day cash reconciliations with zero cash discrepancies.',
      },
      {
        area: 'Inventory Auditing',
        detail:
          'Monitored stock levels, conducted physical stock checks, and coordinated replenishment to minimise shrinkage and stockouts.',
      },
    ],
  },
];

export type ProjectCategory =
  | 'all'
  | 'accounting'
  | 'compliance'
  | 'payroll'
  | 'ai';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  context: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  tags: string[];
  outcome: string;
  csvKey?:
    | 'wps-payroll'
    | 'gstr-2b'
    | 'inventory-variance'
    | 'bank-reconciliation'
    | 'statutory-calendar';
  externalLink?: {
    label: string;
    url: string;
  };
  caseStudy: {
    objective: string;
    approach: string[];
    deliverables: string[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wps-payroll-framework',
    index: '01',
    title: 'Qatar WPS Payroll & Disbursement Framework',
    context: 'Hospitality Operations · Doha, Qatar',
    category: 'payroll',
    categoryLabel: 'Payroll & Inventory',
    description:
      'Structured monthly payroll workbook and verification checklist supporting timely, compliant salary disbursements for 125+ staff under Qatar’s Wage Protection System.',
    tags: ['WPS (Qatar)', 'QuickBooks', 'Advanced MS Excel', 'Payroll Audit'],
    outcome: '125+ employee salaries reconciled monthly with zero late cycles',
    csvKey: 'wps-payroll',
    caseStudy: {
      objective:
        'Standardise monthly salary computation, deductions, overtime, and bank transfer checks across a multi-department hospitality team so every cycle passes WPS validation before disbursement deadlines.',
      approach: [
        'Consolidated attendance inputs, basic pay, housing/transport allowances, and authorised deductions into a locked calculation schedule.',
        'Cross-checked net payable totals against QuickBooks payroll expense ledgers and bank clearing control accounts.',
        'Maintained an audit-ready signed payroll pack separating employee ID verification, leave settlements, and transfer confirmations.',
      ],
      deliverables: [
        'Monthly Payroll Reconciliation Schedule (anonymised sample CSV included)',
        'Pre-submission WPS variance checklist',
        'Journal entry posting summary for general ledger close',
      ],
    },
  },
  {
    id: 'gstr2b-reconciliation',
    index: '02',
    title: 'GSTR-2B vs. Purchase Register Matching Pack',
    context: 'Healthcare & Laboratory · Hojai, Assam',
    category: 'compliance',
    categoryLabel: 'Tax & Compliance',
    description:
      'Reconciliation template pairing Tally Prime purchase registers against portal GSTR-2B statements to catch missing invoices, GSTIN errors, and ITC timing mismatches before filing.',
    tags: ['Tally Prime', 'GSTR-1 / 3B', 'XLOOKUP', 'Pivot Tables'],
    outcome: '100% on-time monthly GST filing across 28 months',
    csvKey: 'gstr-2b',
    caseStudy: {
      objective:
        'Eliminate input tax credit discrepancies and late-minute filing surprises by systematically reconciling supplier invoices recorded in Tally Prime against monthly GSTR-2B portal downloads.',
      approach: [
        'Standardised invoice numbers, GSTINs, taxable values, and IGST/CGST/SGST splits across both data sources.',
        'Flagged exact matches, rounding variances, missing-in-portal invoices, and unclaimed credits using lookup formulas and Pivot summaries.',
        'Followed up directly with vendors to resolve unfiled invoices ahead of the next filing window.',
      ],
      deliverables: [
        'GSTR-2B Reconciliation Register (anonymised sample CSV included)',
        'ITC holdback and vendor follow-up tracker',
        'Monthly GSTR-1 / GSTR-3B filing sign-off summary',
      ],
    },
  },
  {
    id: 'inventory-variance-tracker',
    index: '03',
    title: 'Food & Operational Inventory Variance Tracker',
    context: 'Hospitality Supply Control · Doha, Qatar',
    category: 'payroll',
    categoryLabel: 'Payroll & Inventory',
    description:
      'Monthly stock valuation and transfer tracker comparing opening stock, purchases, inter-branch transfers, and closing physical counts to spotlight shrinkage and cost variance.',
    tags: ['QuickBooks', 'Stock Valuation', 'Variance Analysis', 'MS Excel'],
    outcome: 'Monthly MIS valuation packs delivered to senior management',
    csvKey: 'inventory-variance',
    caseStudy: {
      objective:
        'Give management clear monthly visibility into food cost and operational supply consumption by reconciling book stock against physical counts across categories.',
      approach: [
        'Logged all vendor purchases, internal transfers, and wastage write-offs sequentially with matching invoice dates.',
        'Valued closing stock using consistent unit cost rates and compared actual vs. expected usage per category.',
        'Summarised high-variance items in a concise one-page MIS commentary sheet for procurement review.',
      ],
      deliverables: [
        'Inventory Valuation & Variance Sheet (anonymised sample CSV included)',
        'Physical stock-count discrepancy log',
        'Category-level consumption summary for monthly P&L',
      ],
    },
  },
  {
    id: 'month-end-recon-pack',
    index: '04',
    title: 'Bank, Petty Cash & Supplier Reconciliation Pack',
    context: 'Multi-Industry Month-End Close',
    category: 'accounting',
    categoryLabel: 'Accounting & Audit',
    description:
      'Audit-ready month-end closing pack uniting bank statements, petty cash vouchers, and aged vendor payables to resolve timing differences and prevent overdue accounts.',
    tags: ['QuickBooks', 'Tally Prime', 'AP / AR', 'Audit Preparation'],
    outcome: 'Clean external audit trails with resolved reconciling items',
    csvKey: 'bank-reconciliation',
    caseStudy: {
      objective:
        'Maintain continuously audit-ready general ledgers by tying out cash, bank, and supplier balances every month before financial statements are issued.',
      approach: [
        'Matched every bank statement line against cashbook entries, isolating deposits in transit, unpresented cheques, and bank charges.',
        'Reconciled supplier monthly statements against AP sub-ledgers to clear duplicate invoices or unapplied credits.',
        'Filed signed petty cash vouchers alongside numbered supporting bills for seamless external audit verification.',
      ],
      deliverables: [
        'Bank Reconciliation Schedule (anonymised sample CSV included)',
        'Aged vendor payable verification tracker',
        'Month-end close voucher indexing checklist',
      ],
    },
  },
  {
    id: 'statutory-tds-epf-calendar',
    index: '05',
    title: 'Quarterly TDS & EPF/ESI Compliance Calendar',
    context: 'Healthcare & Laboratory · Hojai, Assam',
    category: 'compliance',
    categoryLabel: 'Tax & Compliance',
    description:
      'Statutory obligation tracker organising vendor TDS calculations, quarterly return milestones, and monthly EPF/ESI payroll contributions for 24 clinic and lab employees.',
    tags: ['TDS Compliance', 'EPF / ESI', 'Tally ERP 9', 'MS Excel'],
    outcome: 'Zero statutory penalties across quarterly and monthly filings',
    csvKey: 'statutory-calendar',
    caseStudy: {
      objective:
        'Track recurring Indian statutory deadlines, deduction rates, challan payment dates, and employee-employer contribution splits in one unified compliance register.',
      approach: [
        'Mapped contractor and vendor payments to applicable TDS sections and verified deduction amounts before payment release.',
        'Calculated monthly employee and employer EPF/ESI shares for 24 staff members alongside salary register finalisation.',
        'Recorded challan numbers, payment dates, and acknowledgement references immediately after every portal submission.',
      ],
      deliverables: [
        'Statutory Filing Calendar & Tracker (anonymised sample CSV included)',
        'Quarterly TDS deduction summary register',
        'Monthly EPF/ESI contribution verification sheet',
      ],
    },
  },
  {
    id: 'ai-accounting-workflows',
    index: '06',
    title: 'AI-Assisted MIS Documentation & Review Workflows',
    context: 'Continuous Learning · December 2026',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    description:
      'Structured prompt checklists and privacy-first review templates applying Google AI Fundamentals and Claude Fluency principles to draft MIS commentary and debug Excel formulas.',
    tags: ['AI Fundamentals', 'Prompt Design', 'Excel Formulas', 'MIS Reporting'],
    outcome: 'Backed by verified Google (Coursera) & Claude Academy credentials',
    externalLink: {
      label: 'Verify Google Credential',
      url: 'https://coursera.org/verify/SXJDJB141N2C',
    },
    caseStudy: {
      objective:
        'Integrate responsible AI literacy into routine accounting workflows—improving spreadsheet troubleshooting, SOP documentation, and executive summary clarity while keeping confidential ledger data strictly offline.',
      approach: [
        'Designed anonymised prompt templates using synthetic column headers so real financial figures never leave local spreadsheets.',
        'Applied structured verification steps to test generated Excel lookup formulas and macro logic against known control totals.',
        'Drafted clearer month-end variance explanations tailored for non-finance operations managers.',
      ],
      deliverables: [
        'Data-privacy checklist for finance teams using AI tools',
        'Verified Excel troubleshooting prompt library',
        'Google AI Fundamentals (ID: SXJDJB141N2C) & Claude Academy credentials',
      ],
    },
  },
];

export interface CompetencyGroup {
  index: string;
  title: string;
  items: string[];
}

export const COMPETENCIES: CompetencyGroup[] = [
  {
    index: '01',
    title: 'Full-Cycle Accounting',
    items: [
      'General Ledger Management',
      'Journal Entries',
      'Purchase & Sales Accounting',
      'Cash Flow Monitoring',
      'Invoicing',
    ],
  },
  {
    index: '02',
    title: 'AP / AR Management',
    items: [
      'Vendor Invoice Processing',
      'Customer Billing',
      'Ledger Reconciliation',
      'Vendor Coordination',
      'Receivables Tracking',
    ],
  },
  {
    index: '03',
    title: 'Reconciliation & Reporting',
    items: [
      'Bank, Petty Cash & Supplier Reconciliations',
      'Variance Analysis',
      'MIS Reporting',
      'P&L and Balance Sheet Preparation',
      'Audit Documentation',
    ],
  },
  {
    index: '04',
    title: 'Taxation & Statutory Compliance',
    items: [
      'GSTR-1 & GSTR-3B Filing',
      'GSTR-2B Reconciliation',
      'TDS Calculation & Quarterly Filing',
      'EPF / ESI Compliance',
      'Statutory Recordkeeping',
    ],
  },
  {
    index: '05',
    title: 'Payroll & Inventory',
    items: [
      'End-to-End Payroll (24 to 125+ Staff)',
      'Qatar Wage Protection System (WPS)',
      'Inventory Accounting',
      'Stock Valuation',
      'Physical Stock Audits',
    ],
  },
  {
    index: '06',
    title: 'Software & Tools',
    items: [
      'Tally Prime & Tally ERP 9',
      'QuickBooks',
      'SAP Finance (End-User)',
      'Advanced MS Excel (Pivot Tables, VLOOKUP / XLOOKUP, Macros)',
      'MS Word & MS PowerPoint',
    ],
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AI Fundamentals',
    issuer: 'Google (via Coursera)',
    date: 'December 2026',
    detail: 'Credential ID: SXJDJB141N2C',
    verifyUrl: 'https://coursera.org/verify/SXJDJB141N2C',
    verifyLabel: 'Verify on Coursera',
  },
  {
    title: 'AI Fluency: Framework and Foundations',
    issuer: 'Claude Academy',
    date: 'December 2026',
    detail: 'Practical foundations in effective and responsible AI collaboration',
    verifyUrl: 'https://academy.claude.com/verify/6a2d64df07e496be953e4c4f7112e0de',
    verifyLabel: 'Verify Badge',
  },
  {
    title: 'Certificate of Merit, Skills Training and Assessment',
    issuer: 'ICMAI & EME',
    date: 'Verified Certificate',
    detail: 'SAP Finance, MS Office, Corporate Communication, e-Filing',
    verifyUrl:
      'https://verify.nergy360.com/certificate/8c82b4a7-eb2b-4a53-8c2b-b9afb548ada7',
    verifyLabel: 'Verify Certificate',
  },
  {
    title: 'Advanced Excel and Tally ERP Training',
    issuer: '6-Month Professional Program',
    date: '2021 – 2022',
    detail: 'Tally Prime, GST Accounting, Advanced Excel',
  },
  {
    title: 'Diploma in Computer Applications (DCA)',
    issuer: 'Abacus Institute, Hojai',
    date: 'Completed',
    detail: 'Grade A',
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  score?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Com (Honours) in Accountancy',
    institution: 'Gauhati Commerce College',
    location: 'Guwahati',
    year: '2020',
    score: '60% (B+)',
  },
  {
    degree: 'Higher Secondary (Commerce)',
    institution: 'Ajmal Senior Secondary School',
    location: 'Hojai',
    year: '2017',
    score: '79%',
  },
  {
    degree: 'Schooling (High School)',
    institution: 'Maulana Masaddar Ali Vidyapith',
    location: 'Nilbagan',
    year: '2015',
  },
];

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export const PERSONAL_MILESTONES: MilestoneItem[] = [
  {
    year: '1998',
    title: 'Born',
    detail: '11 December 1998',
  },
  {
    year: '2015',
    title: 'Schooling',
    detail: 'Maulana Masaddar Ali Vidyapith, Nilbagan',
  },
  {
    year: '2017',
    title: 'Higher Secondary',
    detail: 'Ajmal Senior Secondary School, Hojai',
  },
  {
    year: '2020',
    title: 'B.Com (Honours)',
    detail: 'Gauhati Commerce College, Guwahati',
  },
  {
    year: '2022',
    title: 'Moved to Qatar',
    detail: 'International chapter abroad',
  },
  {
    year: '2025',
    title: 'Married',
    detail: 'Personal milestone',
  },
];

export const LANGUAGES = [
  {name: 'English', proficiency: 'Fluent'},
  {name: 'Hindi', proficiency: 'Fluent'},
  {name: 'Assamese', proficiency: 'Native'},
  {name: 'Bangla', proficiency: 'Professional'},
];
