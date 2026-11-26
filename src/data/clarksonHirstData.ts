export type AudienceFilter =
  | 'all'
  | 'individuals'
  | 'property'
  | 'defence'
  | 'business';

export interface CategoryTheme {
  baseBg: string;
  surfaceBg: string;
  glowColor: string;
  secondaryGlow: string;
  accentHex: string;
  accentSoft: string;
}

export interface PracticeCategory {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  audience: Exclude<AudienceFilter, 'all'>;
  audienceLabel: string;
  accreditation: string;
  funding: string;
  backdropImage: string;
  backdropAlt: string;
  theme: CategoryTheme;
  summary: string;
  details: string;
  services: string[];
  leadNote: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  role: string;
  addressLine1: string;
  addressLine2: string;
  postcode: string;
  phone: string;
  phoneHref: string;
  hours: string;
  coverage: string;
  highlights: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  email?: string;
  bio: string;
}

export interface HourlyRate {
  tier: string;
  rate: string;
  unit: string;
  notes: string;
}

export interface CharterPillar {
  number: string;
  title: string;
  description: string;
}

export interface ClientTestimonial {
  quote: string;
  matter: string;
  office: string;
}

export const HERO_DEFAULT_IMAGE =
  '/src/assets/images/hero_legal_chambers_1795717534325.jpg';

export const DEFAULT_CHAMBERS_THEME: CategoryTheme = {
  baseBg: '#ffffff',
  surfaceBg: '#f8fafc',
  glowColor: 'rgba(30, 58, 109, 0.12)',
  secondaryGlow: 'rgba(180, 134, 56, 0.08)',
  accentHex: '#1e3a6d',
  accentSoft: 'rgba(30, 58, 109, 0.08)',
};

export const CLIENT_CHARTER: CharterPillar[] = [
  {
    number: '01',
    title: '24-Hour Callback Guarantee',
    description:
      'We return client telephone calls and enquiries within 24 working hours so you are never left waiting on critical updates.',
  },
  {
    number: '02',
    title: 'Upfront Cost Transparency',
    description:
      'Clear written fee estimates, fixed-fee options, or Legal Aid assessments provided before any chargeable work begins.',
  },
  {
    number: '03',
    title: 'Local & Accessible Counsel',
    description:
      'Face-to-face appointments across Lancaster, Kendal, Barrow, and Blackpool alongside direct phone and email access.',
  },
];

export const CLIENT_FEEDBACK: ClientTestimonial[] = [
  {
    quote:
      'Empathetic, calm, and meticulously prepared throughout a difficult family matter. Every question was answered the same day.',
    matter: 'Family & Children Client',
    office: 'Lancaster Office',
  },
  {
    quote:
      'Straightforward communication and transparent fixed fees from start to completion. Our house move proceeded without a single delay.',
    matter: 'Residential Conveyancing Client',
    office: 'Kendal Office',
  },
];

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  {
    id: 'conveyancing',
    number: '01',
    title: 'Residential Conveyancing',
    shortLabel: 'Conveyancing',
    audience: 'property',
    audienceLabel: 'Property & Estates',
    accreditation: 'Conveyancing Quality Scheme (CQS)',
    funding: 'Upfront Fixed-Fee Quotes',
    backdropImage: '/src/assets/images/office_lancaster_heritage_1795717097940.jpg',
    backdropAlt: 'Georgian sandstone Lancaster townhouse facade representing Residential Conveyancing',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f4f9f7',
      glowColor: 'rgba(15, 118, 92, 0.12)',
      secondaryGlow: 'rgba(20, 83, 67, 0.07)',
      accentHex: '#0f6a53',
      accentSoft: 'rgba(15, 106, 83, 0.1)',
    },
    summary:
      'Prompt, reliable property transfers for homebuyers, sellers, first-time buyers, and residential investors.',
    details:
      'Accredited under the Law Society Conveyancing Quality Scheme (CQS), our property teams across Lancaster, Kendal, Barrow, and Blackpool combine deep local market knowledge with modern communication and direct solicitor access.',
    services: [
      'Freehold & Leasehold Sales and Purchases',
      'First-Time Buyer Support & Lifetime ISA',
      'Remortgages & Re-Financing',
      'Transfers of Equity & Co-Ownership Deeds',
      'New-Build & Shared Ownership Transactions',
      'Auction Property Packs & Title Reviews',
    ],
    leadNote: 'Upfront fixed-fee conveyancing quotes provided before instruction',
  },
  {
    id: 'family-law',
    number: '02',
    title: 'Divorce & Family Law',
    shortLabel: 'Divorce & Family',
    audience: 'individuals',
    audienceLabel: 'Individuals & Families',
    accreditation: 'Law Society Family Law Accredited',
    funding: 'Fixed-Fee & Legal Aid Options',
    backdropImage: '/src/assets/images/cat_family_property_1795717534485.jpg',
    backdropAlt: 'Warm sunlit English stone home doorway representing Divorce & Family Law',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#fcf6f7',
      glowColor: 'rgba(136, 41, 68, 0.11)',
      secondaryGlow: 'rgba(180, 110, 62, 0.07)',
      accentHex: '#7d2641',
      accentSoft: 'rgba(125, 38, 65, 0.1)',
    },
    summary:
      'Constructive, decisive representation for divorce, separation, financial settlements, and protective injunctions.',
    details:
      'Headed by Director Charlotte Bamber, our Family Department supports clients through separation and divorce with clarity and sensitivity. We offer fixed-fee divorce packages as well as Legal Aid for qualifying domestic abuse matters.',
    services: [
      'Divorce & Civil Partnership Dissolution',
      'Financial Settlements & Clean Break Orders',
      'Separation Agreements',
      'Domestic Abuse Injunctions & Non-Molestation Orders',
      'Pre-Nuptial & Post-Nuptial Agreements',
      'Cohabitation & Property Disputes',
    ],
    leadNote: 'Led by Charlotte Bamber, Director & Head of Family Department',
  },
  {
    id: 'children-law',
    number: '03',
    title: 'Children Law Specialist',
    shortLabel: 'Children Law',
    audience: 'individuals',
    audienceLabel: 'Individuals & Families',
    accreditation: 'Legal Aid Care & Children Specialists',
    funding: 'Legal Aid & Private Representation',
    backdropImage: '/src/assets/images/cat_family_property_1795717534485.jpg',
    backdropAlt: 'Warm English stone home entrance representing Children Law',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f9f6fa',
      glowColor: 'rgba(98, 62, 116, 0.11)',
      secondaryGlow: 'rgba(148, 102, 74, 0.07)',
      accentHex: '#5b396d',
      accentSoft: 'rgba(91, 57, 109, 0.1)',
    },
    summary:
      'Specialist child arrangements, parental responsibility, and care proceedings representation protecting children’s welfare.',
    details:
      'Our Children Law specialists represent parents, grandparents, and guardians in child arrangement disputes and local authority care proceedings. Parents involved in care or pre-proceedings regularly qualify for non-means-tested Legal Aid.',
    services: [
      'Child Arrangement Orders (Living & Contact)',
      'Care Proceedings & Social Services Pre-Proceedings',
      'Special Guardianship & Adoption Orders',
      'Parental Responsibility & Relocation Applications',
      'Specific Issue & Prohibited Steps Orders',
      'Grandparents’ Rights & Kinship Care',
    ],
    leadNote: 'Legal Aid available for qualifying care and pre-proceedings cases',
  },
  {
    id: 'criminal-defence',
    number: '04',
    title: 'Criminal Defence Law',
    shortLabel: 'Criminal Defence',
    audience: 'defence',
    audienceLabel: 'Defence & Injury',
    accreditation: 'Law Society Criminal Litigation Accredited',
    funding: 'Criminal Legal Aid & Fixed Fees',
    backdropImage: '/src/assets/images/cat_criminal_court_1795717535602.jpg',
    backdropAlt: 'Historic British Crown Court stone colonnade and skylight representing Criminal Defence',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f4f7fc',
      glowColor: 'rgba(29, 62, 118, 0.12)',
      secondaryGlow: 'rgba(56, 98, 168, 0.08)',
      accentHex: '#1c3d75',
      accentSoft: 'rgba(28, 61, 117, 0.1)',
    },
    summary:
      '24-hour police station representation and experienced Magistrates’ and Crown Court defence advocacy.',
    details:
      'Our Criminal Litigation accredited solicitors defend clients facing allegations ranging from motoring offences to serious indictable charges, fraud, and youth court proceedings. Free police station representation and court Legal Aid are available for eligible clients.',
    services: [
      '24-Hour Police Station Advice & Attendance',
      'Magistrates’ & Crown Court Representation',
      'Motoring Offences, Drink/Drug Driving & Totting-Up',
      'Youth & Juvenile Court Defence',
      'Fraud, Regulatory & Business Offences',
      'Appeals Against Conviction or Sentence',
    ],
    leadNote: 'Criminal Legal Aid available subject to means and merits criteria',
  },
  {
    id: 'wills-probate',
    number: '05',
    title: 'Wills, Probate & Inheritance',
    shortLabel: 'Wills & Probate',
    audience: 'property',
    audienceLabel: 'Property & Estates',
    accreditation: 'Lexcel Practice Management Standard',
    funding: 'Fixed-Fee Wills & Estate Quotes',
    backdropImage: '/src/assets/images/cat_estates_business_1795717536032.jpg',
    backdropAlt: 'Leather-bound statute books and brass lamp representing Wills & Probate',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#fbf8f3',
      glowColor: 'rgba(138, 92, 28, 0.12)',
      secondaryGlow: 'rgba(182, 134, 62, 0.08)',
      accentHex: '#7f5318',
      accentSoft: 'rgba(127, 83, 24, 0.1)',
    },
    summary:
      'Careful Will drafting, Grant of Probate, full estate administration, trusts, and contested inheritance advice.',
    details:
      'We guide individuals and families through drafting watertight Wills, administering estates smoothly after bereavement, structuring trusts, minimising inheritance tax exposure, and resolving contentious probate disputes.',
    services: [
      'Single & Mirror Will Drafting (Fixed Fee)',
      'Grant of Probate & Letters of Administration',
      'Full Estate Administration & Tax Reporting',
      'Family Trusts & Asset Protection',
      'Contentious Probate & Inheritance Act Claims',
      'Deeds of Variation',
    ],
    leadNote: 'Transparent published pricing for making a Will and probate administration',
  },
  {
    id: 'elderly-client',
    number: '06',
    title: 'Elderly Client & LPA',
    shortLabel: 'Elderly Client',
    audience: 'property',
    audienceLabel: 'Property & Estates',
    accreditation: 'SRA Regulated Private Client Team',
    funding: 'Fixed-Fee Lasting Powers of Attorney',
    backdropImage: '/src/assets/images/cat_estates_business_1795717536032.jpg',
    backdropAlt: 'Antique law library desk representing Elderly Client Services & LPA',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f9f7f2',
      glowColor: 'rgba(116, 88, 42, 0.11)',
      secondaryGlow: 'rgba(164, 132, 78, 0.07)',
      accentHex: '#6c5126',
      accentSoft: 'rgba(108, 81, 38, 0.1)',
    },
    summary:
      'Dedicated Lasting Powers of Attorney (LPA), Court of Protection deputyships, and care fee planning.',
    details:
      'Planning ahead gives peace of mind to older clients and their relatives. We prepare Property & Financial Affairs and Health & Welfare LPAs, manage Court of Protection applications, and offer home or hospital visits across Lancashire and Cumbria.',
    services: [
      'Lasting Powers of Attorney (Property & Financial)',
      'Lasting Powers of Attorney (Health & Welfare)',
      'Court of Protection Deputyship Applications',
      'Registration of Enduring Powers of Attorney',
      'Care Home Funding & Asset Guidance',
      'Home & Hospital Appointment Visits',
    ],
    leadNote: 'Fixed-fee LPA packages with home visit availability',
  },
  {
    id: 'personal-injury',
    number: '07',
    title: 'Personal Injury Law',
    shortLabel: 'Personal Injury',
    audience: 'defence',
    audienceLabel: 'Defence & Injury',
    accreditation: 'SRA Regulated Specialist Practice',
    funding: 'Conditional Fee (No Win, No Fee)',
    backdropImage: '/src/assets/images/hero_legal_chambers_1795717534325.jpg',
    backdropAlt: 'Historic chambers street scene representing Personal Injury advocacy',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f2f9fa',
      glowColor: 'rgba(14, 102, 114, 0.12)',
      secondaryGlow: 'rgba(34, 130, 146, 0.08)',
      accentHex: '#0e616d',
      accentSoft: 'rgba(14, 97, 109, 0.1)',
    },
    summary:
      'Direct local representation for road traffic collisions, workplace injuries, and public liability claims.',
    details:
      'Unlike impersonal national call-centres, your claim is handled by a local solicitor you can meet face-to-face. Following a free initial assessment, eligible claims proceed under Conditional Fee Agreements ("No Win, No Fee").',
    services: [
      'Road Traffic Accidents (Drivers, Passengers, Cyclists)',
      'Accidents at Work & Employer Liability',
      'Public Liability, Slips, Trips & Falls',
      'Serious & Catastrophic Injury Rehabilitation',
      'Criminal Injuries Compensation (CICA)',
      'Industrial Disease & Repetitive Strain Claims',
    ],
    leadNote: 'Free initial 30-minute assessment to review prospects and funding',
  },
  {
    id: 'employment-commercial',
    number: '08',
    title: 'Employment & Business Law',
    shortLabel: 'Business & Employment',
    audience: 'business',
    audienceLabel: 'Business & Employment',
    accreditation: 'Cyber Essentials & Lexcel Certified',
    funding: 'Transparent Hourly & Fixed Retainers',
    backdropImage: '/src/assets/images/legal_consultation_studio_1795717098507.jpg',
    backdropAlt: 'Executive oak legal boardroom representing Employment & Commercial Law',
    theme: {
      baseBg: '#ffffff',
      surfaceBg: '#f5f6fb',
      glowColor: 'rgba(42, 54, 108, 0.12)',
      secondaryGlow: 'rgba(154, 98, 56, 0.07)',
      accentHex: '#28366c',
      accentSoft: 'rgba(40, 54, 108, 0.1)',
    },
    summary:
      'Pragmatic workplace and commercial counsel for individuals and employers—from settlement agreements to contracts.',
    details:
      'We advise both individual employees facing unfair dismissal or workplace disputes and North West businesses requiring commercial contracts, HR compliance, redundancy guidance, and Employment Tribunal representation.',
    services: [
      'Settlement Agreements & Severance Reviews',
      'Unfair & Constructive Dismissal Claims',
      'Discrimination, Grievance & Disciplinary Counsel',
      'Employment Contracts & Staff Handbooks',
      'Redundancy & TUPE Restructuring Advice',
      'Commercial Agreements & Business Disputes',
    ],
    leadNote: 'Direct access to senior solicitors for both employees and employers',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'lancaster',
    city: 'Lancaster',
    role: 'Head Office',
    addressLine1: '73 Church Street',
    addressLine2: 'Lancaster, Lancashire',
    postcode: 'LA1 1ET',
    phone: '01524 39760',
    phoneHref: 'tel:0152439760',
    hours: 'Mon – Fri · 09:00 – 17:00',
    coverage: 'North Lancashire, Morecambe, Heysham & Lune Valley',
    highlights: [
      'Full-service headquarters housing Family, Crime, Conveyancing, Wills & Probate, and Employment teams',
      'Historic Church Street offices near Lancaster Castle and Magistrates’ Court',
      'In-person, telephone, and video appointments available',
    ],
  },
  {
    id: 'kendal',
    city: 'Kendal',
    role: 'Cumbria Office',
    addressLine1: '35a Stricklandgate',
    addressLine2: 'Kendal, Cumbria',
    postcode: 'LA9 4LT',
    phone: '01539 736916',
    phoneHref: 'tel:01539736916',
    hours: 'Mon – Fri · 09:00 – 17:00',
    coverage: 'South Lakes, Windermere, Ambleside & Kirkby Lonsdale',
    highlights: [
      'Dedicated South Cumbria hub for Family Law, Conveyancing, and Wills & Probate',
      'Central Stricklandgate location with convenient nearby town parking',
      'Local expertise in Lake District residential and rural property transfers',
    ],
  },
  {
    id: 'barrow',
    city: 'Barrow-in-Furness',
    role: 'Furness Office',
    addressLine1: '101 Duke Street',
    addressLine2: 'Barrow-in-Furness, Cumbria',
    postcode: 'LA14 1RH',
    phone: '01229 820600',
    phoneHref: 'tel:01229820600',
    hours: 'Mon – Fri · 09:00 – 17:00',
    coverage: 'Barrow, Ulverston, Dalton & Furness Peninsula',
    highlights: [
      'Established Duke Street presence serving Furness families and employers',
      'Criminal Defence, Family, Care Proceedings, and Residential Conveyancing',
      'Accessible ground-level consultation facilities by arrangement',
    ],
  },
  {
    id: 'blackpool',
    city: 'Blackpool',
    role: 'Fylde Coast Office',
    addressLine1: '8 The Enterprise Centre',
    addressLine2: 'Blackpool, Lancashire',
    postcode: 'FY4 1EW',
    phone: '01253 209831',
    phoneHref: 'tel:01253209831',
    hours: 'Mon – Fri · 09:00 – 17:00',
    coverage: 'Blackpool, Lytham St Annes, Fleetwood & Fylde Coast',
    highlights: [
      'Serving clients across the Fylde Coast for Family, Criminal, and Private Client matters',
      'Modern business park setting with direct parking and meeting suites',
      'Seamless cross-branch collaboration with our Lancaster head office',
    ],
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Matthew Winder',
    role: 'Managing Director & Solicitor',
    department: 'Firm Leadership & Litigation',
    email: 'mattheww@clarksonhirst.com',
    bio: 'Leads Clarkson Hirst Solicitors Limited across its four North West offices, overseeing client service standards, regulatory compliance, and strategic legal counsel.',
  },
  {
    name: 'Charlotte Bamber',
    role: 'Director, Solicitor & Head of Family',
    department: 'Family & Children Law',
    bio: 'Directs our Law Society accredited Family Department, advising clients on complex financial settlements, children disputes, and Legal Aid care proceedings.',
  },
  {
    name: 'Specialist Legal Teams',
    role: 'Solicitors, Associates, Trainees & Paralegals',
    department: 'Conveyancing · Crime · Private Client · Employment',
    bio: 'Every matter is handled by dedicated departmental specialists supported by trainee solicitors and paralegals—combining personal continuity with clear cost control.',
  },
];

export const PRIVATE_HOURLY_RATES: HourlyRate[] = [
  {
    tier: 'Directors & Senior Solicitors',
    rate: '£270',
    unit: 'per hour + VAT',
    notes: 'Complex litigation, high-value financial settlements, and senior advisory work.',
  },
  {
    tier: 'Associate Solicitors',
    rate: '£247',
    unit: 'per hour + VAT',
    notes: 'Dedicated case management across family, employment, and contested matters.',
  },
  {
    tier: 'Trainee Solicitors & Paralegals',
    rate: '£195',
    unit: 'per hour + VAT',
    notes: 'Routine drafting, correspondence, and supervised case preparation to minimise cost.',
  },
];

export const ACCREDITATIONS = [
  {
    id: 'sra',
    label: 'SRA Regulated',
    sub: 'ID 543248',
  },
  {
    id: 'cqs',
    label: 'Law Society CQS',
    sub: 'Conveyancing Quality',
  },
  {
    id: 'lexcel',
    label: 'Lexcel Accredited',
    sub: 'Practice Management',
  },
  {
    id: 'crime',
    label: 'Criminal & Family',
    sub: 'Law Society Panels',
  },
  {
    id: 'cyber',
    label: 'Cyber Essentials',
    sub: 'Certified Security',
  },
];
