import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type FeaturedBuild } from '../data/agency';
import { BuildVisual } from './BuildVisual';

interface MobilePanel {
  key: string;
  build: FeaturedBuild;
  shortLabel: string;
}

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const MOBILE_SHOWCASE_BUILDS: Record<'retail' | 'booking' | 'ops', FeaturedBuild> = {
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

const BASE_MOBILE_PANELS: MobilePanel[] = [
  { key: 'm-retail', build: MOBILE_SHOWCASE_BUILDS.retail, shortLabel: 'Malabar Market' },
  { key: 'm-booking', build: MOBILE_SHOWCASE_BUILDS.booking, shortLabel: 'Care Booking' },
  { key: 'm-ops', build: MOBILE_SHOWCASE_BUILDS.ops, shortLabel: 'Coastline Ops' },
  { key: 'm-retail-2', build: MOBILE_SHOWCASE_BUILDS.retail, shortLabel: 'Retail Storefront' },
];

const LOOP_MOBILE_PANELS = [...BASE_MOBILE_PANELS, ...BASE_MOBILE_PANELS];

const AUTO_GLIDE_DURATION_SECONDS = 34;
const DRAG_THRESHOLD_PX = 6;
const RESUME_DELAY_MS = 800;
const RESUME_RAMP_MS = 450;
const FLICK_DECAY_PER_SEC = 6.5;
const MAX_FLICK_SPEED_PX = 1600;

/** Wrap x seamlessly into (-loopWidth, 0] for endless two-way looping. */
function wrapOffset(x: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  const wrapped = ((x % loopWidth) - loopWidth) % loopWidth;
  return Object.is(wrapped, -0) ? 0 : wrapped;
}

/**
 * Mobile-tuned panoramic concave-curved showcase carousel (< 1024px only).
 * Supports 1:1 horizontal touch/pointer scrubbing with light flick momentum,
 * vertical scroll pass-through, seamless infinite wrap-around, and automatic
 * resumption of gentle auto-glide using compositor-only translate3d transforms.
 */
export function MobileHeroCarousel() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const suppressClickUntilRef = useRef(0);

  const stateRef = useRef({
    offset: 0,
    loopWidth: 0,
    velocity: 0,
    gesture: 'idle' as 'idle' | 'pending' | 'dragging',
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastMoveAt: 0,
    resumeAt: 0,
    reducedMotion: false,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const state = stateRef.current;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    state.reducedMotion = motionQuery.matches;

    const updateReducedMotion = (e: MediaQueryListEvent) => {
      state.reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', updateReducedMotion);

    const measureLoop = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) {
        state.loopWidth = half;
        state.offset = wrapOffset(state.offset, half);
        track.style.transform = `translate3d(${state.offset}px, 0, 0)`;
      }
    };

    measureLoop();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureLoop) : null;
    resizeObserver?.observe(track);

    let rafId = 0;
    let lastFrameAt = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastFrameAt) / 1000));
      lastFrameAt = now;

      if (state.loopWidth > 0 && state.gesture !== 'dragging') {
        let dirty = false;

        if (Math.abs(state.velocity) > 4) {
          state.offset += state.velocity * dt;
          state.velocity *= Math.exp(-FLICK_DECAY_PER_SEC * dt);
          if (Math.abs(state.velocity) <= 4) {
            state.velocity = 0;
          }
          dirty = true;
        }

        if (!state.reducedMotion && now >= state.resumeAt) {
          const baseSpeed = state.loopWidth / AUTO_GLIDE_DURATION_SECONDS;
          const ramp =
            state.resumeAt > 0
              ? Math.min(1, (now - state.resumeAt) / RESUME_RAMP_MS)
              : 1;
          state.offset -= baseSpeed * ramp * dt;
          dirty = true;
        }

        if (dirty) {
          state.offset = wrapOffset(state.offset, state.loopWidth);
          track.style.transform = `translate3d(${state.offset}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handlePageScroll = () => {
      if (state.gesture === 'pending') {
        state.gesture = 'idle';
        state.pointerId = -1;
      }
      if (state.velocity !== 0) {
        state.velocity = 0;
      }
    };

    window.addEventListener('scroll', handlePageScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      motionQuery.removeEventListener('change', updateReducedMotion);
      window.removeEventListener('scroll', handlePageScroll);
    };
  }, []);

  const endInteraction = (e: React.PointerEvent<HTMLDivElement>, keepVelocity: boolean) => {
    const state = stateRef.current;
    if (e.pointerId !== state.pointerId) return;

    if (state.gesture === 'dragging') {
      const now = performance.now();
      state.resumeAt = now + RESUME_DELAY_MS;
      suppressClickUntilRef.current = now + 260;
      if (!keepVelocity || now - state.lastMoveAt > 90) {
        state.velocity = 0;
      }
    }

    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }

    state.gesture = 'idle';
    state.pointerId = -1;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const state = stateRef.current;
    const now = performance.now();
    state.gesture = 'pending';
    state.pointerId = e.pointerId;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.lastX = e.clientX;
    state.lastMoveAt = now;
    state.velocity = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = stateRef.current;
    const track = trackRef.current;
    if (!track || e.pointerId !== state.pointerId || state.gesture === 'idle') return;

    const totalDx = e.clientX - state.startX;
    const totalDy = e.clientY - state.startY;
    const now = performance.now();

    if (state.gesture === 'pending') {
      if (Math.abs(totalDx) < DRAG_THRESHOLD_PX && Math.abs(totalDy) < DRAG_THRESHOLD_PX) {
        return;
      }

      // Vertical intent hands straight back to native page scroll
      if (Math.abs(totalDy) >= Math.abs(totalDx)) {
        state.gesture = 'idle';
        state.pointerId = -1;
        return;
      }

      state.gesture = 'dragging';
      state.lastX = e.clientX;
      state.lastMoveAt = now;
      state.resumeAt = now + RESUME_DELAY_MS;
      suppressClickUntilRef.current = now + 400;

      try {
        viewportRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is rejected during browser pan handover
      }
    }

    if (state.gesture === 'dragging' && state.loopWidth > 0) {
      const stepDx = e.clientX - state.lastX;
      const elapsedSec = Math.max(0.004, (now - state.lastMoveAt) / 1000);
      const instantVelocity = Math.max(
        -MAX_FLICK_SPEED_PX,
        Math.min(MAX_FLICK_SPEED_PX, stepDx / elapsedSec),
      );

      state.velocity = state.velocity * 0.45 + instantVelocity * 0.55;
      state.offset = wrapOffset(state.offset + stepDx, state.loopWidth);
      state.lastX = e.clientX;
      state.lastMoveAt = now;
      state.resumeAt = now + RESUME_DELAY_MS;
      suppressClickUntilRef.current = now + 260;

      track.style.transform = `translate3d(${state.offset}px, 0, 0)`;
    }
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      e.preventDefault();
    }
  };

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => endInteraction(e, true)}
      onPointerCancel={(e) => endInteraction(e, false)}
      style={{ touchAction: 'pan-y' }}
      className="carousel-viewport relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
      aria-label="Mobile product showcase carousel"
    >
      {/* Top concave arc mask */}
      <svg
        aria-hidden="true"
        viewBox="0 0 430 36"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-[26px] z-20"
      >
        <path d="M 0 0 L 430 0 L 430 3 Q 215 32 0 3 Z" fill="var(--bg-canvas)" />
        <path
          d="M 0 3 Q 215 32 430 3"
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="1.2"
        />
      </svg>

      <div ref={trackRef} className="flex w-max py-1 will-change-transform">
        {LOOP_MOBILE_PANELS.map((panel, index) => (
          <Link
            key={`${panel.key}-${index}`}
            to="/work"
            draggable={false}
            onClick={handleCardClick}
            className="relative block shrink-0 w-[296px] h-[232px] mx-2 overflow-hidden bg-[var(--bg-surface-muted)] [&_img]:pointer-events-none"
          >
            <BuildVisual build={panel.build} mobile />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 via-black/8 to-transparent"
            />

            <div className="pointer-events-none absolute bottom-6 left-3 right-3 flex items-center justify-between gap-2">
              <div className="carousel-card-surface rounded-full px-3 py-1.5 flex items-center gap-2 min-w-0 max-w-[78%]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] shrink-0" />
                <span className="text-[11px] font-semibold text-[var(--ink-primary)] truncate">
                  {panel.shortLabel}
                </span>
              </div>

              <span className="carousel-card-arrow rounded-full w-7 h-7 flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom concave arc mask */}
      <svg
        aria-hidden="true"
        viewBox="0 0 430 36"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-[26px] z-20"
      >
        <path d="M 0 36 L 430 36 L 430 33 Q 215 4 0 33 Z" fill="var(--bg-canvas)" />
        <path
          d="M 0 33 Q 215 4 430 33"
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
