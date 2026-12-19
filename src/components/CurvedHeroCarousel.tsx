import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type FeaturedBuild } from '../data/agency';
import { BuildVisual } from './BuildVisual';

interface CarouselPanel {
  key: string;
  title: string;
  badgeText: string;
  build: FeaturedBuild;
}

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const SHOWCASE_BUILDS: Record<'retail' | 'booking' | 'ops', FeaturedBuild> = {
  retail: {
    slug: 'malabar-fresh-commerce',
    title: 'Malabar Fresh Market',
    clientType: 'Local Retail & Grocery',
    category: 'Web Apps',
    year: '2026',
    summary: '',
    challenge: '',
    solution: '',
    deliverables: [],
    stack: [],
    metricsLabel: '',
    image: assetUrl('images/build-retail.jpg'),
    imageAlt: 'Retail storefront and order board web application preview',
    isTemplate: false,
    liveUrlPlaceholder: '/work',
  },
  booking: {
    slug: 'kairali-care-booking',
    title: 'Kairali Care Booking',
    clientType: 'Clinic & Service Appointments',
    category: 'Mobile Apps',
    year: '2026',
    summary: '',
    challenge: '',
    solution: '',
    deliverables: [],
    stack: [],
    metricsLabel: '',
    image: assetUrl('images/build-booking.jpg'),
    imageAlt: 'Mobile appointment and clinic booking screens preview',
    isTemplate: false,
    liveUrlPlaceholder: '/work',
  },
  ops: {
    slug: 'coastline-ops-ledger',
    title: 'Coastline Ops Ledger',
    clientType: 'Inventory & Dispatch Console',
    category: 'Operations',
    year: '2026',
    summary: '',
    challenge: '',
    solution: '',
    deliverables: [],
    stack: [],
    metricsLabel: '',
    image: '',
    imageAlt: 'Inventory and operations dispatch console preview',
    isTemplate: false,
    liveUrlPlaceholder: '/work',
  },
};

const BASE_PANELS: CarouselPanel[] = [
  {
    key: 'panel-retail-1',
    title: SHOWCASE_BUILDS.retail.title,
    badgeText: 'Storefront & Order Board',
    build: SHOWCASE_BUILDS.retail,
  },
  {
    key: 'panel-booking-1',
    title: SHOWCASE_BUILDS.booking.title,
    badgeText: 'Clinic & Service Booking',
    build: SHOWCASE_BUILDS.booking,
  },
  {
    key: 'panel-ops-1',
    title: SHOWCASE_BUILDS.ops.title,
    badgeText: 'Inventory & Ops Console',
    build: SHOWCASE_BUILDS.ops,
  },
  {
    key: 'panel-retail-2',
    title: SHOWCASE_BUILDS.retail.title,
    badgeText: 'Direct Local Commerce',
    build: SHOWCASE_BUILDS.retail,
  },
  {
    key: 'panel-booking-2',
    title: SHOWCASE_BUILDS.booking.title,
    badgeText: 'Mobile App Experience',
    build: SHOWCASE_BUILDS.booking,
  },
  {
    key: 'panel-ops-2',
    title: SHOWCASE_BUILDS.ops.title,
    badgeText: 'Custom Internal Tools',
    build: SHOWCASE_BUILDS.ops,
  },
];

const LOOP_PANELS = [...BASE_PANELS, ...BASE_PANELS];

/**
 * Panoramic concave-curved horizontal showcase carousel.
 * Clicking any panel navigates to the Work section (/work).
 */
export function CurvedHeroCarousel() {
  return (
    <div
      className="carousel-viewport relative w-full overflow-hidden select-none"
      aria-label="Featured product showcase carousel"
    >
      {/* Top concave arc mask: matches canvas to carve panoramic lens curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-[54px] md:h-[68px] z-20"
      >
        <path d="M 0 0 L 1440 0 L 1440 8 Q 720 78 0 8 Z" fill="var(--bg-canvas)" />
        <path
          d="M 0 8 Q 720 78 1440 8"
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Scrolling horizontal panel track */}
      <div className="carousel-track py-2">
        {LOOP_PANELS.map((panel, index) => (
          <Link
            key={`${panel.key}-${index}`}
            to="/work"
            className="group relative block shrink-0 w-[460px] h-[410px] mx-2.5 overflow-hidden bg-[var(--bg-surface-muted)] focus-visible:outline-none"
          >
            <BuildVisual
              build={panel.build}
              compact
              className="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="absolute bottom-14 left-5 right-5 flex items-center justify-between gap-3">
              <div className="carousel-card-surface rounded-full px-4 py-2 flex items-center gap-2.5 max-w-[78%]">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                  {panel.title}
                </span>
                <span className="text-xs text-[var(--ink-secondary)] truncate">
                  · {panel.badgeText}
                </span>
              </div>

              <span className="carousel-card-arrow rounded-full w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#FF5A1F] group-hover:text-white">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom concave arc mask */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-[54px] md:h-[68px] z-20"
      >
        <path d="M 0 84 L 1440 84 L 1440 76 Q 720 6 0 76 Z" fill="var(--bg-canvas)" />
        <path
          d="M 0 76 Q 720 6 1440 76"
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
