import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Layers,
  MessageCircle,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { BuildVisual } from '../components/BuildVisual';
import { CurvedHeroCarousel } from '../components/CurvedHeroCarousel';
import { MobileHeroCarousel } from '../components/MobileHeroCarousel';
import {
  EASE_OUT_EXPO,
  Reveal,
  RevealItem,
  RevealStagger,
} from '../components/MotionPrimitives';
import {
  AGENCY_CONFIG,
  FEATURED_BUILDS,
  SERVICE_PILLARS,
  TEAM_MEMBERS,
} from '../data/agency';
import { TeamIcon } from '../components/TeamIcon';

const PILLAR_ICONS = {
  'web-apps': Globe,
  'mobile-apps': Smartphone,
  'automation-tools': Workflow,
  'ui-ux-launch': Layers,
} as const;

export function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const carouselScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const carouselY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const heroFooterY = useTransform(scrollYProgress, [0, 1], [0, -14]);

  const [activePillarId, setActivePillarId] = useState(SERVICE_PILLARS[0].id);
  const [mobileOpenPillarId, setMobileOpenPillarId] = useState<string | null>(
    SERVICE_PILLARS[0].id,
  );
  const [focusedBuildSlug, setFocusedBuildSlug] = useState<string | null>(null);
  const activePillar =
    SERVICE_PILLARS.find((pillar) => pillar.id === activePillarId) ?? SERVICE_PILLARS[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.id as keyof typeof PILLAR_ICONS] ?? Globe;

  const pairBuilds = FEATURED_BUILDS.slice(0, 2);
  const overflowBuilds = FEATURED_BUILDS.slice(2);

  return (
    <div>
      {/* Hero Section with Panoramic Concave Curved Carousel */}
      <section ref={heroRef} className="pt-22 lg:pt-28 pb-10 lg:pb-12">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="font-display text-[2.35rem] lg:text-[3.5rem] leading-[1.07] lg:leading-[1.05] font-semibold text-[var(--ink-primary)] max-w-3xl mx-auto"
          >
            Digital products built for real businesses.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mt-3.5 lg:mt-4 text-base lg:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl mx-auto"
          >
            A five-person team in Kerala bringing international-quality web apps, mobile
            apps, and custom software to small businesses and growing brands.
          </motion.p>
        </div>

        {/* Desktop Curved Carousel (Locked >= 1024px) */}
        <motion.div
          style={{ scale: carouselScale, y: carouselY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="hidden lg:block mt-9 will-change-transform"
        >
          <CurvedHeroCarousel />
        </motion.div>

        {/* Mobile Curved Carousel (< 1024px) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="lg:hidden mt-6"
        >
          <MobileHeroCarousel />
        </motion.div>

        {/* Desktop Hero Footer Bar (Locked >= 1024px) */}
        <motion.div
          style={{ y: heroFooterY }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="hidden lg:grid max-w-6xl mx-auto px-8 mt-5 grid-cols-12 items-center gap-4 will-change-transform"
        >
          <div className="col-span-4 flex justify-start">
            <Link
              to="/about"
              className="glass-pill rounded-2xl px-4 py-2.5 inline-flex items-center gap-3.5"
            >
              <div className="flex -space-x-2" aria-hidden="true">
                {TEAM_MEMBERS.map((member, index) => (
                  <span
                    key={member.id}
                    className={[
                      'w-7 h-7 rounded-full border-2 border-[var(--bg-canvas)] flex items-center justify-center',
                      index === 0
                        ? 'bg-[#FF5A1F] text-white'
                        : 'bg-[#232328] text-[#F5F4EE]',
                    ].join(' ')}
                  >
                    <TeamIcon iconKey={member.iconKey} className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                ))}
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-[var(--ink-primary)]">
                  Team of {AGENCY_CONFIG.teamSize} · {AGENCY_CONFIG.location}
                </div>
                <div className="text-[11px] text-[var(--ink-secondary)]">Meet the founders</div>
              </div>
            </Link>
          </div>

          <div className="col-span-4 flex flex-col items-center justify-center gap-2">
            <a
              href="#why-betterconnect"
              className="group flex flex-col items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <span>Explore More</span>
              <span className="w-10 h-10 rounded-full border border-dashed border-[var(--border-dashed)] flex items-center justify-center group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F] transition-colors">
                <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
              </span>
            </a>
          </div>

          <div className="col-span-4 flex items-center justify-end gap-3">
            <Link to="/work" className="glass-pill rounded-full px-5 py-2.5 text-sm font-medium">
              Featured Builds
            </Link>
            <Link
              to="/contact"
              className="glass-pill-orange rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-1.5"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>

        {/* Mobile Hero Footer Stack (< 1024px) */}
        <div className="lg:hidden px-5 mt-5 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-2.5 w-full max-w-sm">
            <Link
              to="/work"
              className="glass-pill rounded-full px-4 py-2.5 text-xs font-medium flex-1 text-center"
            >
              Featured Builds
            </Link>
            <Link
              to="/contact"
              className="glass-pill-orange rounded-full px-4 py-2.5 text-xs font-medium inline-flex items-center justify-center gap-1.5 flex-1"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <Link
            to="/about"
            className="glass-pill rounded-2xl px-4 py-2.5 inline-flex items-center gap-3"
          >
            <div className="flex -space-x-2" aria-hidden="true">
              {TEAM_MEMBERS.map((member, index) => (
                <span
                  key={member.id}
                  className={[
                    'w-6 h-6 rounded-full border-2 border-[var(--bg-canvas)] flex items-center justify-center',
                    index === 0 ? 'bg-[#FF5A1F] text-white' : 'bg-[#232328] text-[#F5F4EE]',
                  ].join(' ')}
                >
                  <TeamIcon iconKey={member.iconKey} className="w-3 h-3" strokeWidth={2} />
                </span>
              ))}
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-[var(--ink-primary)]">
                Team of {AGENCY_CONFIG.teamSize} · {AGENCY_CONFIG.location}
              </div>
              <div className="text-[11px] text-[var(--ink-secondary)]">Meet the founders</div>
            </div>
          </Link>
        </div>
      </section>

      {/* Positioning Split */}
      <section id="why-betterconnect" className="max-w-6xl mx-auto px-5 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[2rem] lg:text-[2.5rem] leading-[1.1] font-semibold text-[var(--ink-primary)]">
              Local roots, international engineering standards.
            </h2>
            <p className="mt-4 lg:mt-5 text-[0.95rem] lg:text-base leading-relaxed text-[var(--ink-secondary)] max-w-md">
              Small companies and non-technical businesses rarely get clean, custom software—they
              get stuck with clumsy spreadsheets or generic templates. We bridge that gap.
            </p>
            <div className="mt-6 lg:mt-7">
              <Link
                to="/about"
                className="glass-pill rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 text-[var(--ink-primary)]"
              >
                <span>How our team works</span>
                <ArrowRight className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.75} />
              </Link>
            </div>
          </Reveal>

          <RevealStagger className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {[
              {
                title: 'Built for everyday teams, not tech jargon',
                detail:
                  'You talk directly to the five co-founders running your project. We translate business goals into clear screens anyone on your staff can learn in minutes.',
              },
              {
                title: 'Designed for desktop and mobile clarity',
                detail:
                  'Whether a shop owner checks inventory on a desktop monitor or a customer books on a budget phone, every workflow feels calm, fast, and reliable.',
              },
              {
                title: 'Practical scope that respects your budget',
                detail:
                  'We help you launch the exact core product you need first, then expand cleanly—no bloated enterprise retainers or unnecessary features.',
              },
            ].map((item) => (
              <RevealItem key={item.title} className="py-5 lg:py-6 flex gap-4 lg:gap-6 items-start">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F] mt-2 shrink-0"
                />
                <div>
                  <h3 className="font-display text-lg lg:text-xl font-semibold text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)] max-w-[65ch]">
                    {item.detail}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Service Pillars Showcase */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <h2 className="font-display text-[2rem] lg:text-[2.5rem] leading-[1.1] font-semibold text-[var(--ink-primary)]">
              What we build for Clients
            </h2>
            <p className="mt-3 text-[0.95rem] lg:text-base text-[var(--ink-secondary)] max-w-xl">
              Four focused Service Pillars covering everything needed to bring a business or
              product online.
            </p>
          </div>
          <Link
            to="/services"
            className="glass-pill rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 self-start lg:self-auto shrink-0"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </Reveal>

        {/* Desktop Split Tabs + Preview Panel (Locked >= 1024px) */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
          <RevealStagger className="col-span-5 flex flex-col gap-3">
            <div role="tablist" aria-label="Service Pillars" className="flex flex-col gap-3">
              {SERVICE_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Globe;
                const isSelected = pillar.id === activePillar.id;
                return (
                  <RevealItem key={pillar.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={[
                        'w-full text-left rounded-2xl px-5 py-4 flex items-center justify-between gap-4 cursor-pointer',
                        isSelected ? 'glass-pill-dark' : 'glass-pill',
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={[
                            'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                            isSelected
                              ? 'bg-[#FF5A1F]/15 text-[#FF5A1F]'
                              : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)]',
                          ].join(' ')}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="font-display text-base font-semibold">{pillar.title}</div>
                          <div
                            className={[
                              'text-xs mt-0.5',
                              isSelected ? 'opacity-75' : 'text-[var(--ink-secondary)]',
                            ].join(' ')}
                          >
                            {pillar.shortTag}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={[
                          'w-4 h-4 shrink-0 transition-transform',
                          isSelected ? 'text-[#FF5A1F] translate-x-0.5' : 'text-[var(--ink-muted)]',
                        ].join(' ')}
                        strokeWidth={1.75}
                      />
                    </button>
                  </RevealItem>
                );
              })}
            </div>
          </RevealStagger>

          <Reveal delay={0.12} className="col-span-7 glass-window rounded-[24px] p-9 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-[var(--ink-primary)] text-[#FF5A1F] flex items-center justify-center">
                      <ActiveIcon className="w-6 h-6" strokeWidth={1.75} />
                    </span>
                    <span className="glass-pill rounded-full px-3.5 py-1 text-xs font-medium text-[var(--ink-primary)] tabular-nums">
                      {activePillar.timelineHint}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-semibold text-[var(--ink-primary)]">
                    {activePillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] max-w-[60ch]">
                    {activePillar.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[var(--border-hairline)]">
                    <div className="text-xs font-semibold text-[var(--ink-primary)] mb-3">
                      Included deliverables
                    </div>
                    <ul className="grid grid-cols-2 gap-3">
                      {activePillar.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                          <Check className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" strokeWidth={2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                  <div className="text-xs text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink-primary)]">Best fit:</strong>{' '}
                    {activePillar.idealFor}
                  </div>
                  <Link
                    to="/contact"
                    className="glass-pill-dark rounded-full px-4 py-2 text-xs font-medium inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Request a Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        {/* Mobile Inline Liquid Glass Accordion (< 1024px) */}
        <RevealStagger className="lg:hidden space-y-3">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Globe;
            const isOpen = mobileOpenPillarId === pillar.id;
            return (
              <RevealItem key={pillar.id}>
                <div className="glass-window rounded-[22px] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpenPillarId(isOpen ? null : pillar.id)}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={[
                          'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                          isOpen
                            ? 'bg-[var(--ink-primary)] text-[#FF5A1F]'
                            : 'bg-[var(--bg-surface-muted)] text-[var(--ink-primary)]',
                        ].join(' ')}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-semibold text-[var(--ink-primary)]">
                          {pillar.title}
                        </div>
                        <div className="text-xs text-[var(--ink-secondary)] truncate">{pillar.shortTag}</div>
                      </div>
                    </div>
                    <ChevronDown
                      className={[
                        'w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-300',
                        isOpen ? 'rotate-180 text-[#FF5A1F]' : '',
                      ].join(' ')}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 pt-1 border-t border-[var(--border-hairline)]">
                          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] mt-3">
                            {pillar.summary}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {pillar.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-[var(--ink-primary)]"
                              >
                                <Check
                                  className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5"
                                  strokeWidth={2}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                            <span className="text-[11px] font-medium text-[var(--ink-secondary)] tabular-nums">
                              {pillar.timelineHint}
                            </span>
                            <Link
                              to="/contact"
                              className="glass-pill-dark rounded-full px-4 py-2 text-xs font-medium inline-flex items-center gap-1.5"
                            >
                              <span>Request a Quote</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </section>

      {/* Featured Builds Staggered Showcase */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <h2 className="font-display text-[2rem] lg:text-[2.5rem] leading-[1.1] font-semibold text-[var(--ink-primary)]">
              Featured Builds
            </h2>
            <p className="mt-3 text-[0.95rem] lg:text-base text-[var(--ink-secondary)] max-w-xl">
              Real client work designed, built, and shipped by BetterConnect—explore our
              completed web platforms for S V Global Trading L.L.C. and KN Fruits.
            </p>
          </div>
          <Link
            to="/work"
            className="glass-pill rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 self-start lg:self-auto shrink-0"
          >
            <span>View all work</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </Reveal>

        {/* Desktop Side-by-Side Interactive Pair (>= 1024px) */}
        <Reveal delay={0.05} className="hidden lg:flex gap-6 items-stretch">
          {pairBuilds.map((build) => {
            const isFocused = focusedBuildSlug === build.slug;
            const hasSelection = focusedBuildSlug !== null;
            return (
              <article
                key={build.slug}
                style={{
                  flexGrow: !hasSelection ? 1 : isFocused ? 1.38 : 0.72,
                  flexShrink: 1,
                  flexBasis: 0,
                }}
                className={[
                  'min-w-0 glass-window rounded-[24px] overflow-hidden flex flex-col transition-[flex-grow,opacity,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  isFocused ? 'border-[#FF5A1F]/45' : '',
                  hasSelection && !isFocused ? 'opacity-90' : '',
                ].join(' ')}
              >
                <button
                  type="button"
                  aria-pressed={isFocused}
                  onClick={() => setFocusedBuildSlug(isFocused ? null : build.slug)}
                  className="group text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-none"
                >
                  <div className="w-full h-[290px] bg-[var(--bg-surface-muted)] overflow-hidden">
                    <BuildVisual
                      build={build}
                      className="object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 pb-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                      <span className="truncate">{build.clientType}</span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
                        {build.category}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                      {build.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {build.summary}
                    </p>
                  </div>
                </button>

                <div className="px-7 pb-7 pt-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[var(--ink-muted)] truncate">
                    {build.metricsLabel}
                  </span>
                  <Link
                    to={`/work/${build.slug}`}
                    aria-label={`Inspect ${build.title}`}
                    className={[
                      'rounded-full inline-flex items-center gap-1.5 text-xs font-medium shrink-0 transition-colors',
                      isFocused
                        ? 'glass-pill-dark px-4 py-2 hover:bg-[#FF5A1F] hover:text-white'
                        : 'glass-pill w-9 h-9 justify-center hover:bg-[#FF5A1F] hover:text-white',
                    ].join(' ')}
                  >
                    {isFocused && <span>Inspect Build</span>}
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </Link>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* Additional Builds (3rd+ stacked cleanly below on Desktop) */}
        {overflowBuilds.length > 0 && (
          <RevealStagger className="hidden lg:grid grid-cols-2 gap-6 mt-6">
            {overflowBuilds.map((build) => (
              <RevealItem key={build.slug}>
                <Link
                  to={`/work/${build.slug}`}
                  className="group glass-window rounded-[24px] overflow-hidden flex flex-col h-full hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <div className="h-[280px] bg-[var(--bg-surface-muted)] overflow-hidden">
                    <BuildVisual
                      build={build}
                      className="object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-secondary)]">
                        <span>{build.clientType}</span>
                        <span className="text-[var(--ink-primary)]">{build.category}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                        {build.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {build.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {build.metricsLabel}
                      </span>
                      <span className="glass-pill rounded-full w-9 h-9 flex items-center justify-center group-hover:bg-[#FF5A1F] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        )}

        {/* Mobile Stacked Cards (< 1024px) */}
        <RevealStagger className="lg:hidden grid grid-cols-1 gap-5">
          {FEATURED_BUILDS.map((build) => (
            <RevealItem key={build.slug}>
              <Link
                to={`/work/${build.slug}`}
                className="group glass-window rounded-[24px] overflow-hidden flex flex-col h-full"
              >
                <div className="h-[220px] bg-[var(--bg-surface-muted)] overflow-hidden">
                  <BuildVisual build={build} className="object-top" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ink-secondary)]">
                      <span className="truncate">{build.clientType}</span>
                      <span className="text-[var(--ink-primary)] shrink-0">{build.category}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                      {build.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {build.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {build.metricsLabel}
                    </span>
                    <span className="glass-pill rounded-full w-9 h-9 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Closing Conversion Window */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10">
        <Reveal>
          <div className="glass-window-strong rounded-[24px] lg:rounded-[28px] p-7 lg:p-12 grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-6 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[1.95rem] lg:text-[2.5rem] leading-[1.1] font-semibold text-[var(--ink-primary)]">
                Ready to bring your business online cleanly?
              </h2>
              <p className="mt-3 text-[0.95rem] lg:text-base text-[var(--ink-secondary)] max-w-xl">
                Tell us what you’re building or fixing. Send an Inquiry directly to our email, or
                reach out on WhatsApp—no formal RFP required.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3 w-full">
              <a
                href={AGENCY_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill rounded-full px-5 py-3 text-sm font-medium inline-flex items-center gap-2 text-[var(--ink-primary)]"
              >
                <MessageCircle className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.75} />
                <span>WhatsApp Us</span>
              </a>
              <Link
                to="/contact"
                className="glass-pill-orange rounded-full px-6 py-3 text-sm font-medium inline-flex items-center gap-2"
              >
                <span>Send an Inquiry</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
