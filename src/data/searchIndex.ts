import {
  DIRECT_CHANNELS,
  FEATURED_BUILDS,
  SERVICE_PILLARS,
} from './agency';

export type SearchResultKind = 'Service' | 'Build' | 'Page' | 'Channel';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  kind: SearchResultKind;
  to: string;
  external?: boolean;
  keywords: string[];
}

export const QUICK_SEARCH_TAGS = [
  'Web Apps',
  'Mobile',
  'Inventory',
  'Booking',
  'Quote',
  'WhatsApp',
] as const;

const PAGE_ENTRIES: SearchEntry[] = [
  {
    id: 'page-home',
    title: 'Home',
    subtitle: 'Overview, curved showcase & capabilities',
    kind: 'Page',
    to: '/',
    keywords: ['home', 'overview', 'betterconnect', 'agency', 'kerala', 'showcase'],
  },
  {
    id: 'page-services',
    title: 'Services & Process',
    subtitle: '4 Service Pillars and our Discover → Build → Launch process',
    kind: 'Page',
    to: '/services',
    keywords: ['services', 'process', 'discover', 'launch', 'capabilities'],
  },
  {
    id: 'page-pricing',
    title: 'Pricing',
    subtitle: 'Pick a service, add extras, see your estimate instantly',
    kind: 'Page',
    to: '/pricing',
    keywords: ['pricing', 'price', 'cost', 'estimate', 'quote', 'rupees', 'hosting', 'domain', 'vps', 'maintenance', 'ai', 'marketing'],
  },
  {
    id: 'page-work',
    title: 'Featured Builds',
    subtitle: 'Completed client work & live shipped builds',
    kind: 'Page',
    to: '/work',
    keywords: ['work', 'portfolio', 'projects', 'builds', 'sv global', 'svgbl', 'live'],
  },
  {
    id: 'page-about',
    title: 'About & Co-Founders',
    subtitle: 'Kerala roots, studio principles & our 5 Co-Founders',
    kind: 'Page',
    to: '/about',
    keywords: ['about', 'team', 'five', 'kerala', 'founders', 'co-founders', 'ceo', 'sales', 'marketing', 'finance', 'salman', 'lashan', 'abi', 'fadhi', 'sinan', 'story'],
  },
  {
    id: 'page-contact',
    title: 'Send an Inquiry',
    subtitle: 'Project contact form & Direct Channels',
    kind: 'Page',
    to: '/contact',
    keywords: ['contact', 'inquiry', 'email', 'hire', 'start', 'quote', 'message', 'call'],
  },
];

const SERVICE_ENTRIES: SearchEntry[] = SERVICE_PILLARS.map((pillar) => ({
  id: `service-${pillar.id}`,
  title: pillar.title,
  subtitle: `${pillar.shortTag} · ${pillar.timelineHint}`,
  kind: 'Service',
  to: '/services',
  keywords: [
    pillar.title.toLowerCase(),
    pillar.shortTag.toLowerCase(),
    pillar.summary.toLowerCase(),
    pillar.idealFor.toLowerCase(),
    ...pillar.deliverables.map((d) => d.toLowerCase()),
    'service',
    'quote',
  ],
}));

const BUILD_ENTRIES: SearchEntry[] = FEATURED_BUILDS.map((build) => ({
  id: `build-${build.slug}`,
  title: build.title,
  subtitle: `${build.category} · ${build.clientType}`,
  kind: 'Build',
  to: `/work/${build.slug}`,
  keywords: [
    build.title.toLowerCase(),
    build.category.toLowerCase(),
    build.summary.toLowerCase(),
    build.clientType.toLowerCase(),
    ...build.stack.map((s) => s.toLowerCase()),
    ...build.deliverables.map((d) => d.toLowerCase()),
    'wholesale',
    'trading',
    'dubai',
    'commodities',
    'svgbl',
  ],
}));

const CHANNEL_ENTRIES: SearchEntry[] = DIRECT_CHANNELS.map((channel) => ({
  id: `channel-${channel.id}`,
  title: channel.label,
  subtitle: channel.handle,
  kind: 'Channel',
  to: channel.href,
  external: channel.id !== 'email',
  keywords: [
    channel.label.toLowerCase(),
    channel.description.toLowerCase(),
    'contact',
    'chat',
    'dm',
    'message',
  ],
}));

export const ALL_SEARCH_ENTRIES: SearchEntry[] = [
  ...SERVICE_ENTRIES,
  ...BUILD_ENTRIES,
  ...PAGE_ENTRIES,
  ...CHANNEL_ENTRIES,
];

export function filterSearchEntries(rawQuery: string): SearchEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [...SERVICE_ENTRIES.slice(0, 3), ...BUILD_ENTRIES.slice(0, 2)];
  }

  const terms = query.split(/\s+/).filter(Boolean);
  return ALL_SEARCH_ENTRIES.filter((entry) => {
    const haystack = [entry.title, entry.subtitle, entry.kind, ...entry.keywords]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
