export type BuildCategory = 'Web Apps' | 'Mobile Apps' | 'Operations';

export interface FeaturedBuild {
  slug: string;
  title: string;
  clientType: string;
  category: BuildCategory;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  metricsLabel: string;
  image: string;
  imageAlt: string;
  isTemplate: boolean;
  liveUrlPlaceholder: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  timelineHint: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  outcome: string;
}

export type TeamIconKey = 'crown' | 'handshake' | 'shield-check' | 'megaphone' | 'wallet';

export interface TeamMember {
  id: string;
  name: string;
  /** Full title shown on the About page, e.g. "Co-Founder & Head of Sales". */
  title: string;
  /** Short role used in compact spots (avatar stack tooltips, aria labels). */
  shortRole: string;
  iconKey: TeamIconKey;
  /** True for the CEO tile that holds final approval authority. */
  isLead?: boolean;
  responsibilities: string[];
}

export interface DirectChannel {
  id: 'whatsapp' | 'instagram' | 'email';
  label: string;
  handle: string;
  description: string;
  href: string;
  ctaLabel: string;
}

/**
 * Centralized BetterConnect configuration.
 * Add instagramHref once the agency Instagram account is created.
 */
export const AGENCY_CONFIG = {
  name: 'BetterConnect',
  tagline: 'Connecting Ideas. Building Futures',
  location: 'Kerala, India',
  timezone: 'IST (UTC+5:30)',
  teamSize: 5,
  inquiryEndpoint:
    import.meta.env.VITE_FORM_ENDPOINT ||
    'https://formsubmit.co/ajax/contact@thebetterconnect.com',
  contactEmail: 'contact@thebetterconnect.com',
  whatsappHref:
    'https://wa.me/919544571233?text=Hi%20BetterConnect%2C%20we%27d%20like%20to%20discuss%20a%20project.',
  instagramHref: '',
} as const;

const RAW_DIRECT_CHANNELS: DirectChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+91 95445 71233',
    description: 'Fastest way to start a conversation, share voice notes, or ask quick questions.',
    href: AGENCY_CONFIG.whatsappHref,
    ctaLabel: 'Message on WhatsApp',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '',
    description: 'Follow behind-the-scenes builds or send a DM directly to our team.',
    href: AGENCY_CONFIG.instagramHref,
    ctaLabel: 'Open Instagram',
  },
  {
    id: 'email',
    label: 'Direct Email',
    handle: AGENCY_CONFIG.contactEmail,
    description: 'Ideal for sharing briefs, documents, or existing product links directly.',
    href: `mailto:${AGENCY_CONFIG.contactEmail}?subject=Project%20Inquiry%20for%20BetterConnect`,
    ctaLabel: 'Send an Email',
  },
];

export const DIRECT_CHANNELS: DirectChannel[] = RAW_DIRECT_CHANNELS.filter(
  (channel) => Boolean(channel.href),
);

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'web-apps',
    title: 'Web Applications & Websites',
    shortTag: 'Storefronts, Portals & SaaS',
    summary:
      'Fast, responsive web applications and high-converting business websites built to international usability standards—without bloated templates.',
    idealFor: 'Retailers, service companies, local brands, and early startups moving online.',
    deliverables: [
      'Custom React / modern frontend architecture',
      'Product catalogs, customer portals, and booking flows',
      'Speed optimization and clean search fundamentals',
      'Handover documentation & post-launch support',
    ],
    timelineHint: 'Typical build: 3–6 weeks',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    shortTag: 'iOS & Android Experiences',
    summary:
      'Intuitive mobile apps designed for everyday customers and field teams who expect smooth performance on any phone.',
    idealFor: 'Clinics, delivery services, hospitality, and community-driven businesses.',
    deliverables: [
      'Cross-platform iOS & Android app development',
      'Push notifications, bookings, and offline-friendly flows',
      'Clean onboarding designed for non-technical users',
      'App Store & Play Store release readiness',
    ],
    timelineHint: 'Typical build: 5–8 weeks',
  },
  {
    id: 'automation-tools',
    title: 'Business Automation & Internal Tools',
    shortTag: 'Dashboards, Inventory & Billing',
    summary:
      'Replace messy spreadsheets and WhatsApp order chaos with calm, purpose-built dashboards tailored around how your staff actually works.',
    idealFor: 'Wholesalers, clinics, logistics teams, and multi-branch small firms.',
    deliverables: [
      'Custom inventory, dispatch, and billing consoles',
      'Role-based staff views and automated alerts',
      'WhatsApp / email notification integrations',
      'Clean data export and reporting workflows',
    ],
    timelineHint: 'Typical build: 3–5 weeks',
  },
  {
    id: 'ui-ux-launch',
    title: 'UI/UX & Digital Launch',
    shortTag: 'Product Design & Modernization',
    summary:
      'Turn an offline business or rough idea into a clear, trustworthy digital presence—from user flows and visual design to launch.',
    idealFor: 'Non-technical founders and traditional businesses going digital for the first time.',
    deliverables: [
      'Clickable product prototypes before code begins',
      'Clear visual systems tailored to your business',
      'Copy structure that explains what you sell clearly',
      'Practical launch roadmap without unnecessary scope',
    ],
    timelineHint: 'Typical build: 1–3 weeks',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Discover',
    description:
      'We listen to how your business actually operates—over a call, WhatsApp, or in person—and map out the simplest software that solves the real bottleneck.',
    outcome: 'Clear scope, realistic timeline, and a custom quote.',
  },
  {
    step: 2,
    title: 'Build',
    description:
      'Our team of five designs and engineers in tight weekly sprints. You see working builds early and often, never disappearing into months of silence.',
    outcome: 'Testable weekly previews and clean, maintainable code.',
  },
  {
    step: 3,
    title: 'Launch',
    description:
      'We deploy, test across desktop and mobile, train your team if needed, and stay available so your software keeps running smoothly as you grow.',
    outcome: 'Live product in customers’ hands with direct support.',
  },
];

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const FEATURED_BUILDS: FeaturedBuild[] = [
  {
    slug: 'sv-global-trading',
    title: 'S V Global Trading L.L.C.',
    clientType: 'Dubai, UAE · International Wholesale Trading',
    category: 'Web Apps',
    year: '2026',
    summary:
      'A full wholesale commodity trading web platform built for Dubai-based S V Global Trading L.L.C., showcasing 17 global agricultural product lines across 6 categories with interactive specification dossiers and container-load trade inquiries.',
    challenge:
      'International wholesale buyers sourcing bulk nuts, dried fruits, pulses, rice, cooking oils, chocolates, and fresh eggs need immediate clarity on origins, grading, and container packaging—without digging through cluttered PDFs or waiting on slow email back-and-forth.',
    solution:
      'We designed and shipped a multi-page React web platform featuring an interactive 17-item commodity catalog with category filters, split-screen specification overlays (origins, grades, bulk packaging, and shelf life), and a pre-filled wholesale trade quote desk connected directly to WhatsApp and email.',
    deliverables: [
      'Custom Multi-Page React Web Platform',
      'Interactive 17-Commodity Catalog & Filters',
      'Split-Screen Export Specification Dossiers',
      'Pre-Filled Wholesale Quote & WhatsApp Trade Desk',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    metricsLabel: 'Live at svgbl.com · 17 Commodity Lines',
    image: assetUrl('images/build-sv-global.jpg'),
    imageAlt: 'S V Global Trading L.L.C. wholesale commodity trading website hero preview',
    isTemplate: false,
    liveUrlPlaceholder: 'https://svgbl.com/',
  },
  {
    slug: 'kn-fruits',
    title: 'KN Fruits',
    clientType: 'Dubai, UAE · B2B Wholesale Fresh Produce',
    category: 'Web Apps',
    year: '2026',
    summary:
      'A B2B wholesale fresh produce platform for Al Aweer-based KN Fruits (Kanhaiya Nishad Vegetables & Fruits Trading L.L.C), showcasing 86 graded fruit, vegetable, and egg lines with pack-unit quotes and one-tap live WhatsApp rate requests.',
    challenge:
      'Hotels, restaurants, and retail buyers need daily wholesale rates across dozens of produce varieties and pack sizes without logging into complex portals or waiting on manual price lists.',
    solution:
      'We built a fast, login-free React catalog with category and pack-unit filters, per-item wholesale specification modals (origin, grade, cold-storage temperature, and unit selector), and a consolidated multi-item Quote List that sends structured inquiries straight to WhatsApp.',
    deliverables: [
      '86-Line Searchable Produce Catalog',
      'Pack-Unit & Grade Specification Modals',
      'Multi-Item Consolidated Quote Drawer',
      'One-Tap WhatsApp Wholesale Rate Builder',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    metricsLabel: 'Live at knfruits.com · 86 Produce Lines',
    image: assetUrl('images/build-kn-fruits.jpg'),
    imageAlt: 'KN Fruits B2B wholesale fresh produce website hero preview',
    isTemplate: false,
    liveUrlPlaceholder: 'https://knfruits.com/',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'salman-ahamed',
    name: 'Salman Ahamed',
    title: 'Co-Founder, CEO & Chief Technology Lead',
    shortRole: 'CEO & Technology Lead',
    iconKey: 'crown',
    isLead: true,
    responsibilities: [
      'Leads the overall technical development of every project',
      'Hands-on development and technical implementation',
      'Oversees all departments and project activity',
      'Final approval on project execution, technical decisions and deliverables',
      'Supervises overall progress and quality of work',
    ],
  },
  {
    id: 'lashan',
    name: 'Lashan Muhammed Iqbal',
    title: 'Co-Founder & Head of Sales',
    shortRole: 'Head of Sales',
    iconKey: 'handshake',
    responsibilities: [
      'Identifies and approaches potential Clients',
      'Handles Client acquisition and sales opportunities',
      'Keeps Client communication clear through the sales process',
    ],
  },
  {
    id: 'abi-hijan',
    name: 'Abi Hijan',
    title: 'Co-Founder & Head of Sales',
    shortRole: 'Head of Sales',
    iconKey: 'shield-check',
    responsibilities: [
      'Identifies and approaches potential Clients',
      'Maintains Client relationships through the sales process',
      'Explores new business opportunities for agency growth',
    ],
  },
  {
    id: 'muhammed-fadhi-pk',
    name: 'Muhammed Fadhi PK',
    title: 'Co-Founder & Chief Marketing Officer',
    shortRole: 'Chief Marketing Officer',
    iconKey: 'megaphone',
    responsibilities: [
      'Develops and manages BetterConnect’s marketing strategy',
      'Owns brand positioning and promotional activity',
      'Runs social media and campaigns to grow brand visibility',
    ],
  },
  {
    id: 'mohammed-sinan-c-c',
    name: 'Mohammed Sinan C C',
    title: 'Co-Founder, Head of Finance & Technical Operations',
    shortRole: 'Finance & Technical Operations',
    iconKey: 'wallet',
    responsibilities: [
      'Manages financial records, spreadsheets and expense tracking',
      'Maintains project documentation and administrative operations',
      'Supports the technical team with editing, documentation and operations',
    ],
  },
];
