import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Clock, Plus } from 'lucide-react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { Link } from 'react-router-dom';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';
import {
  formatINR,
  MARKETING_ADDON,
  PRICING_SERVICES,
  type PricingServiceId,
} from '../data/pricing';

/** Counts the displayed price toward its new value; honours reduced motion. */
function AnimatedPrice({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const shown = useRef(value);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduceMotion) {
      shown.current = value;
      node.textContent = formatINR(value);
      return;
    }

    const controls = animate(shown.current, value, {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        shown.current = latest;
        node.textContent = formatINR(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, reduceMotion]);

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {formatINR(value)}
    </span>
  );
}

interface OptionSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description: string;
  priceLabel: string;
}

function OptionSwitch({ checked, onChange, label, description, priceLabel }: OptionSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={[
        'w-full text-left rounded-2xl border px-4 py-4 lg:px-5 flex items-start gap-4 cursor-pointer transition-[background-color,border-color] duration-200',
        checked
          ? 'border-[#FF5A1F] bg-[#FF5A1F]/[0.08]'
          : 'border-[var(--border-hairline)] bg-[var(--bg-input)] hover:border-[var(--border-dashed)]',
      ].join(' ')}
    >
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="font-display text-base font-semibold text-[var(--ink-primary)]">
            {label}
          </span>
          <span className="text-xs font-semibold text-[#FF5A1F] tabular-nums">{priceLabel}</span>
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-[var(--ink-secondary)]">
          {description}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={[
          'relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition-colors duration-200',
          checked ? 'bg-[#FF5A1F]' : 'bg-[var(--border-dashed)]',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-[0_2px_6px_-1px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            checked ? 'translate-x-5' : 'translate-x-0',
          ].join(' ')}
        />
      </span>
    </button>
  );
}

export function PricingPage() {
  const [serviceId, setServiceId] = useState<PricingServiceId>('website');
  const [withHosting, setWithHosting] = useState(false);
  const [withMaintenance, setWithMaintenance] = useState(false);
  const [withMarketing, setWithMarketing] = useState(false);

  const summaryRef = useRef<HTMLElement | null>(null);
  const summaryInView = useInView(summaryRef, { amount: 0.25 });

  const service = PRICING_SERVICES.find((item) => item.id === serviceId) ?? PRICING_SERVICES[0];

  const estimate = useMemo(() => {
    const lines: { key: string; label: string; amount: number }[] = [
      { key: 'base', label: `${service.title} development`, amount: service.base },
    ];

    if (withHosting && service.hosting) {
      lines.push({ key: 'hosting', label: service.hosting.label, amount: service.hosting.price });
    }
    if (withMarketing) {
      lines.push({ key: 'marketing', label: MARKETING_ADDON.label, amount: MARKETING_ADDON.price });
    }

    const total = lines.reduce((sum, line) => sum + line.amount, 0);
    const monthly = withMaintenance && service.maintenance ? service.maintenance.monthly : 0;

    return { lines, total, monthly };
  }, [service, withHosting, withMarketing, withMaintenance]);

  const planSummary = useMemo(() => {
    const parts = [`Service: ${service.title}`];
    if (withHosting && service.hosting) parts.push(service.hosting.label);
    if (withMaintenance && service.maintenance) {
      parts.push(
        `Maintenance (${service.maintenance.freeMonths} months free, then ${formatINR(service.maintenance.monthly)}/month)`,
      );
    }
    if (withMarketing) parts.push(MARKETING_ADDON.label);
    const totalLabel = `${service.startsFrom ? 'from ' : ''}${formatINR(estimate.total)}`;
    return `Estimate from the Pricing page — ${parts.join(' · ')}. Estimated one-time cost: ${totalLabel}. Please confirm scope and the final quote.`;
  }, [service, withHosting, withMaintenance, withMarketing, estimate.total]);

  const scrollToSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pt-24 lg:pt-36 pb-10">
      <section className="max-w-6xl mx-auto px-5 lg:px-8 pb-8 lg:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <h1 className="font-display text-[2.25rem] lg:text-[3.25rem] leading-[1.06] font-semibold text-[var(--ink-primary)] max-w-3xl text-balance">
            Pick what you need and see the price instantly.
          </h1>
          <p className="mt-3.5 lg:mt-4 text-[0.95rem] lg:text-base leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
            Honest starting prices for every kind of project. Choose a service, switch on the
            extras you want, and your estimate updates as you go. We confirm the final quote after
            a short discovery call.
          </p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 space-y-8 lg:space-y-10">
          {/* Service selector */}
          <Reveal>
            <h2 className="font-display text-xl lg:text-2xl font-semibold text-[var(--ink-primary)]">
              What are you building?
            </h2>
            <div
              role="radiogroup"
              aria-label="Choose the kind of project"
              className="mt-4 space-y-3"
            >
              {PRICING_SERVICES.map((item) => {
                const selected = item.id === serviceId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setServiceId(item.id)}
                    className={[
                      'w-full text-left rounded-2xl border px-4 py-4 lg:px-5 flex items-start gap-4 cursor-pointer transition-[background-color,border-color] duration-200',
                      selected
                        ? 'border-[#FF5A1F] bg-[#FF5A1F]/[0.08]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-input)] hover:border-[var(--border-dashed)]',
                    ].join(' ')}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        'mt-1 h-5 w-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors',
                        selected ? 'border-[#FF5A1F]' : 'border-[var(--border-dashed)]',
                      ].join(' ')}
                    >
                      {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base lg:text-lg font-semibold text-[var(--ink-primary)]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.summary}
                      </span>
                    </span>
                    <span className="shrink-0 text-right text-sm font-semibold text-[var(--ink-primary)] tabular-nums">
                      {item.startsFrom && (
                        <span className="block text-[11px] font-medium text-[var(--ink-muted)]">
                          from
                        </span>
                      )}
                      {formatINR(item.base)}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Add-ons */}
          <Reveal>
            <h2 className="font-display text-xl lg:text-2xl font-semibold text-[var(--ink-primary)]">
              Add what you need
            </h2>
            <div className="mt-4 space-y-3">
              {service.hosting && (
                <OptionSwitch
                  checked={withHosting}
                  onChange={setWithHosting}
                  label={service.hosting.label}
                  description={service.hosting.description}
                  priceLabel={`+ ${formatINR(service.hosting.price)}`}
                />
              )}

              {service.maintenance && (
                <OptionSwitch
                  checked={withMaintenance}
                  onChange={setWithMaintenance}
                  label="Ongoing maintenance"
                  description={`The first ${service.maintenance.freeMonths} months are free. After that it is ${formatINR(service.maintenance.monthly)} a month, and you can stop any time.`}
                  priceLabel={`${service.maintenance.freeMonths} months free`}
                />
              )}

              <OptionSwitch
                checked={withMarketing}
                onChange={setWithMarketing}
                label={MARKETING_ADDON.label}
                description={MARKETING_ADDON.description}
                priceLabel={`+ ${formatINR(MARKETING_ADDON.price)}`}
              />
            </div>
          </Reveal>
        </div>

        {/* Live estimate */}
        <aside
          ref={summaryRef}
          id="estimate"
          aria-label="Your estimate"
          className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-24"
        >
          <div className="glass-window-strong rounded-[24px] lg:rounded-[28px] p-6 lg:p-8">
            <h2 className="font-display text-lg font-semibold text-[var(--ink-secondary)]">
              Your estimate
            </h2>

            <div className="mt-2 flex items-baseline gap-2">
              {service.startsFrom && (
                <span className="text-sm font-medium text-[var(--ink-muted)]">from</span>
              )}
              <AnimatedPrice
                value={estimate.total}
                className="font-display text-[2.75rem] lg:text-[3.25rem] leading-none font-semibold text-[var(--ink-primary)] tabular-nums"
              />
            </div>
            <p className="sr-only" aria-live="polite">
              Estimated one-time cost {service.startsFrom ? 'from ' : ''}
              {formatINR(estimate.total)}
            </p>
            <p className="mt-1.5 text-xs text-[var(--ink-muted)]">One-time cost, in Indian rupees</p>

            <ul className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
              <AnimatePresence initial={false}>
                {estimate.lines.map((line) => (
                  <motion.li
                    key={line.key}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-4 text-sm">
                      <span className="text-[var(--ink-secondary)]">{line.label}</span>
                      <span className="font-semibold text-[var(--ink-primary)] tabular-nums shrink-0">
                        {formatINR(line.amount)}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <AnimatePresence initial={false}>
              {service.maintenance && withMaintenance && (
                <motion.div
                  key="maintenance-note"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[var(--bg-surface-muted)] px-4 py-3 text-sm text-[var(--ink-primary)]">
                    <Clock className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" strokeWidth={1.85} />
                    <span>
                      Then{' '}
                      <strong className="font-semibold tabular-nums">
                        {formatINR(estimate.monthly)}
                      </strong>{' '}
                      a month after {service.maintenance.freeMonths} free months.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <h3 className="text-xs font-semibold text-[var(--ink-primary)] mb-3">
                What’s included
              </h3>
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                  >
                    <Check className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
                {withMarketing && (
                  <li className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                    <Plus className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>Your project featured on our pages, linking to your site</span>
                  </li>
                )}
              </ul>
            </div>

            <Link
              to={`/contact?plan=${encodeURIComponent(planSummary)}`}
              className="mt-7 glass-pill-orange rounded-full px-6 py-3.5 text-sm font-medium inline-flex w-full items-center justify-center gap-2"
            >
              <span>Request this quote</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </Link>
            <p className="mt-3 text-center text-xs leading-relaxed text-[var(--ink-muted)]">
              Estimates are a starting point. Scope changes the final price, and we always confirm
              it with you first.
            </p>
          </div>
        </aside>
      </section>

      {/* Mobile: sticky running total above the dock while the summary is off screen */}
      <AnimatePresence>
        {!summaryInView && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            style={{ bottom: 'calc(5.75rem + env(safe-area-inset-bottom))' }}
            className="lg:hidden fixed inset-x-4 z-40 max-w-sm mx-auto pointer-events-none"
          >
            <div className="pointer-events-auto glass-nav glass-nav-scrolled rounded-full pl-5 pr-2 py-2 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[var(--ink-secondary)]">
                  Your estimate{service.startsFrom ? ' (from)' : ''}
                </div>
                <div className="font-display text-lg font-semibold leading-tight text-[var(--ink-primary)] tabular-nums">
                  {formatINR(estimate.total)}
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToSummary}
                className="glass-pill-dark rounded-full px-4 py-2 text-xs font-medium cursor-pointer shrink-0"
              >
                See breakdown
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
