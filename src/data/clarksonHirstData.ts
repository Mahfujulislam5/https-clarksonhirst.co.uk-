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
  baseBg: '#080D18',
  surfaceBg: '#0E1628',
  glowColor: 'rgba(212, 175, 106, 0.22)',
  secondaryGlow: 'rgba(32, 58, 108, 0.38)',
  accentHex: '#D9B675',
  accentSoft: 'rgba(217, 182, 117, 0.16)',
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
      baseBg: '#081311',
      surfaceBg: '#0E201D',
      glowColor: 'rgba(126, 199, 174, 0.24)',
      secondaryGlow: 'rgba(24, 78, 66, 0.36)',
      accentHex: '#84CDB4',
      accentSoft: 'rgba(132, 205, 180, 0.18)',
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
      baseBg: '#120B10',
      surfaceBg: '#1D1219',
      glowColor: 'rgba(229, 178, 120, 0.26)',
      secondaryGlow: 'rgba(116, 46, 68, 0.34)',
      accentHex: '#E5B278',
      accentSoft: 'rgba(229, 178, 120, 0.18)',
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
      baseBg: '#110D14',
      surfaceBg: '#1B1520',
      glowColor: 'rgba(226, 184, 146, 0.24)',
      secondaryGlow: 'rgba(84, 58, 96, 0.34)',
      accentHex: '#E2B892',
      accentSoft: 'rgba(226, 184, 146, 0.18)',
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
      baseBg: '#070D1B',
      surfaceBg: '#0F1B33',
      glowColor: 'rgba(138, 178, 232, 0.25)',
      secondaryGlow: 'rgba(29, 62, 118, 0.42)',
      accentHex: '#92B9EC',
      accentSoft: 'rgba(146, 185, 236, 0.18)',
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
      baseBg: '#120E09',
      surfaceBg: '#1D170F',
      glowColor: 'rgba(222, 180, 102, 0.27)',
      secondaryGlow: 'rgba(104, 72, 26, 0.36)',
      accentHex: '#E0B566',
      accentSoft: 'rgba(224, 181, 102, 0.18)',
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
      baseBg: '#100E0B',
      surfaceBg: '#1B1712',
      glowColor: 'rgba(216, 186, 130, 0.24)',
      secondaryGlow: 'rgba(90, 74, 42, 0.34)',
      accentHex: '#D8BA82',
      accentSoft: 'rgba(216, 186, 130, 0.18)',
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
      baseBg: '#071217',
      surfaceBg: '#0D1E26',
      glowColor: 'rgba(118, 200, 212, 0.24)',
      secondaryGlow: 'rgba(22, 76, 92, 0.38)',
      accentHex: '#7BC8D4',
      accentSoft: 'rgba(123, 200, 212, 0.18)',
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
      baseBg: '#0B0E1A',
      surfaceBg: '#14192E',
      glowColor: 'rgba(218, 166, 124, 0.25)',
      secondaryGlow: 'rgba(42, 54, 102, 0.4)',
      accentHex: '#DDA87E',
      accentSoft: 'rgba(221, 168, 126, 0.18)',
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
