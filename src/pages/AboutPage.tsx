import { ArrowUpRight, Check, MapPin, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { EASE_OUT_EXPO, Reveal, RevealItem, RevealStagger } from '../components/MotionPrimitives';
import { TeamIcon } from '../components/TeamIcon';
import { useTheme } from '../context/ThemeContext';
import { AGENCY_CONFIG, TEAM_MEMBERS } from '../data/agency';

const PRINCIPLES = [
  {
    title: 'International craft for local scale',
    body: 'Small companies deserve the same visual clarity, speed, and reliability as global SaaS brands—without enterprise budgets.',
  },
  {
    title: 'Direct access to the builders',
    body: 'No layers of account managers. When you message BetterConnect, you talk directly with the five co-founders running your project.',
  },
  {
    title: 'Plain English, dependable delivery',
    body: 'We explain every trade-off clearly, ship testable builds weekly, and make sure your staff feels confident running what we hand over.',
  },
];

export function AboutPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="pt-24 lg:pt-36 pb-10">
      {/* Studio Story Hero */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <h1 className="font-display text-[2.25rem] lg:text-[3.25rem] leading-[1.06] font-semibold text-[var(--ink-primary)]">
              Five co-founders in Kerala bringing everyday businesses online with craft.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 glass-window rounded-[24px] p-6 lg:p-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <MapPin className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.75} />
              <span>
                {AGENCY_CONFIG.location} · Working with Clients worldwide
              </span>
            </div>
            <div className="mt-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FF5A1F]">
              {AGENCY_CONFIG.tagline}
            </div>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
              BetterConnect started with a simple observation: great local shops, clinics, small
              agencies, and non-technical firms run on grit, yet their software is often
              clunky or nonexistent. We build calm, durable digital products that match their
              ambition.
            </p>
            <div className="mt-5">
              <Link
                to="/contact"
                className="glass-pill-dark rounded-full px-4 py-2 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <span>Talk with our team</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principles Strip */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-8 lg:py-10">
        <RevealStagger className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 border-t border-b border-[var(--border-hairline)] py-8 lg:py-10">
          {PRINCIPLES.map((item) => (
            <RevealItem key={item.title}>
              <div className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] mt-2.5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{item.body}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* How our structure works */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 pt-10 lg:pt-14">
        <Reveal className="mb-8 lg:mb-10">
          <h2 className="font-display text-[2rem] lg:text-[2.5rem] leading-[1.1] font-semibold text-[var(--ink-primary)] text-balance max-w-2xl">
            This is how our structure works.
          </h2>
          <p className="mt-3 text-[0.95rem] lg:text-base text-[var(--ink-secondary)] max-w-xl">
            Everybody has their role. One CEO leads the technology and signs off every
            deliverable, and four Co-Founders each own sales, marketing, or finance.
          </p>
        </Reveal>

        {TEAM_MEMBERS.filter((member) => member.isLead).map((lead) => (
          <Reveal key={lead.id}>
            <article className="glass-window rounded-[24px] lg:rounded-[28px] p-6 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-[var(--ink-primary)] text-[#FF5A1F] flex items-center justify-center shrink-0">
                    <TeamIcon iconKey={lead.iconKey} className="w-7 h-7 lg:w-8 lg:h-8" />
                  </span>
                  <span className="rounded-full bg-[#FF5A1F]/12 px-3 py-1 text-xs font-semibold text-[#FF5A1F]">
                    Final approval authority
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.75rem] lg:text-[2.25rem] leading-tight font-semibold text-[var(--ink-primary)]">
                  {lead.name}
                </h3>
                <p className="mt-1.5 text-sm lg:text-base font-medium text-[var(--ink-secondary)] text-balance">
                  {lead.title}
                </p>
              </div>
              <ul className="lg:col-span-7 space-y-3 lg:pt-1">
                {lead.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm lg:text-[0.95rem] leading-relaxed text-[var(--ink-primary)]"
                  >
                    <Check className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-1" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}

        <RevealStagger className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.filter((member) => !member.isLead).map((member) => (
            <RevealItem key={member.id}>
              <article className="glass-window rounded-[24px] p-6 flex flex-col h-full">
                <span className="w-12 h-12 rounded-2xl bg-[var(--ink-primary)] text-[#FF5A1F] flex items-center justify-center">
                  <TeamIcon iconKey={member.iconKey} className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-[var(--ink-primary)]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#FF5A1F] text-balance">
                  {member.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {member.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Desktop Appearance Toggle Section */}
      <section className="hidden lg:block max-w-6xl mx-auto px-8 pt-10">
        <Reveal>
          <div className="glass-window rounded-[24px] px-7 py-5 flex items-center justify-between gap-6">
            <div>
              <div className="font-display text-base font-semibold text-[var(--ink-primary)]">
                Appearance
              </div>
              <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                Switch between Warm Alabaster and Deep Obsidian studio theme across all pages.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              className="glass-pill rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2.5 text-[var(--ink-primary)] shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.85} />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.85} />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
