import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { AGENCY_CONFIG, DIRECT_CHANNELS } from '../data/agency';
import { BrandMark } from './BrandMark';
import { ChannelIcon } from './ChannelIcon';

export function Footer() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <footer className="mt-20 lg:mt-28 pb-10 lg:pb-12 px-5 lg:px-8">
      <div className="max-w-6xl mx-auto glass-window rounded-[24px] lg:rounded-[28px] p-6 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 lg:pb-10 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:gap-6">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-3.5 text-[var(--ink-primary)]"
              >
                <BrandMark className="h-8 w-auto" />
                <div>
                  <div className="font-display font-semibold text-xl leading-tight">
                    {AGENCY_CONFIG.name}
                  </div>
                  <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ink-secondary)] mt-0.5">
                    {AGENCY_CONFIG.tagline}
                  </div>
                </div>
              </Link>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)] max-w-sm">
                A five-person software agency in Kerala building international-quality web apps,
                mobile apps, and custom digital tools for growing businesses.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
              <span>
                Based in {AGENCY_CONFIG.location} · {AGENCY_CONFIG.timezone}
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-3 lg:mb-4">Pages</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'Work', to: '/work' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-3 lg:mb-4">
                Direct Channels
              </h3>
              <div className="space-y-2.5">
                {DIRECT_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="glass-pill rounded-2xl px-4 py-2.5 flex items-center justify-between text-sm text-[var(--ink-primary)]"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium">
                      <ChannelIcon id={channel.id} className="w-4 h-4 text-[#FF5A1F]" />
                      {channel.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-secondary)]" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                Appearance
              </h3>
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                className="w-full glass-pill rounded-2xl px-4 py-2.5 flex items-center justify-between text-sm text-[var(--ink-primary)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5 font-medium">
                  {isDark ? (
                    <Sun className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.75} />
                  ) : (
                    <Moon className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.75} />
                  )}
                  <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                </span>
                <span className="text-xs text-[var(--ink-muted)]">
                  {isDark ? 'Dark' : 'Light'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>
            © {new Date().getFullYear()} {AGENCY_CONFIG.name}. {AGENCY_CONFIG.tagline}.
          </span>
          <span>Team of {AGENCY_CONFIG.teamSize} · Built for small businesses</span>
        </div>
      </div>
    </footer>
  );
}
