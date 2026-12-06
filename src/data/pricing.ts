/**
 * Indicative starting prices (INR) used by the interactive Pricing page.
 * Final quotes are always confirmed after a short discovery call.
 */
export type PricingServiceId = 'website' | 'multipage' | 'backend' | 'ai';

export interface PricingHostingOption {
  label: string;
  description: string;
  price: number;
}

export interface PricingMaintenance {
  freeMonths: number;
  monthly: number;
}

export interface PricingService {
  id: PricingServiceId;
  title: string;
  summary: string;
  /** Development cost with nothing else included. */
  base: number;
  /** When true the base price is a "starting from" figure rather than fixed. */
  startsFrom?: boolean;
  includes: string[];
  hosting?: PricingHostingOption;
  maintenance?: PricingMaintenance;
}

export const PRICING_SERVICES: PricingService[] = [
  {
    id: 'website',
    title: 'Business Website',
    summary: 'A fast, polished website for a shop, clinic, or growing brand.',
    base: 6000,
    includes: [
      'Custom responsive design for phone and desktop',
      'Contact form and WhatsApp button',
      'Speed and search-friendly setup',
    ],
    hosting: {
      label: 'Domain name included',
      description: 'We register your domain and connect it for you.',
      price: 2500,
    },
  },
  {
    id: 'multipage',
    title: 'Multi-Page Application',
    summary: 'A full multi-page front-end application with its own navigation and screens.',
    base: 8000,
    includes: [
      'Multiple linked pages and screens',
      'Interactive features such as filters, forms, and dashboards',
      'Responsive on every device',
    ],
    hosting: {
      label: 'VPS hosting + domain included',
      description: 'We deploy to a VPS and connect your domain.',
      price: 2000,
    },
  },
  {
    id: 'backend',
    title: 'Backend Application',
    summary: 'An application with a database, user accounts, and server-side logic.',
    base: 18000,
    includes: [
      'Secure server, database, and APIs',
      'User accounts and admin controls',
      'Integrations such as payments, WhatsApp, or email',
    ],
    hosting: {
      label: 'VPS hosting included',
      description: 'We set up and deploy the server for you.',
      price: 7000,
    },
    maintenance: { freeMonths: 3, monthly: 3000 },
  },
  {
    id: 'ai',
    title: 'AI-Integrated Application',
    summary: 'An application with backend AI built in, for smarter automation and assistants.',
    base: 30000,
    startsFrom: true,
    includes: [
      'Backend AI integration scoped to your workflow',
      'Secure server and data handling',
      'Final price depends on the AI features you need',
    ],
  },
];

export const MARKETING_ADDON = {
  label: 'Featured on our marketing page',
  description:
    'We showcase your project on our own pages as work we built for a client, with a link to your site so you get free visits.',
  price: 3000,
} as const;

const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(value: number): string {
  return INR.format(value);
}
