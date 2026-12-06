import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Briefcase,
  Ellipsis,
  Home,
  Layers,
  Moon,
  Search,
  Send,
  Sun,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { AGENCY_CONFIG } from '../data/agency';
import { filterSearchEntries, type SearchEntry } from '../data/searchIndex';
import { BrandMark } from './BrandMark';

const DOCK_ITEMS = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/services', label: 'Services', Icon: Layers },
  { to: '/work', label: 'Work', Icon: Briefcase },
  { to: '/pricing', label: 'Pricing', Icon: Tag },
] as const;

const COMPACT_SEARCH_TAGS = ['Web Apps', 'Mobile', 'Ops', 'WhatsApp'] as const;

export function MobileNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = filterSearchEntries(query).slice(0, 5);

  useEffect(() => {
    setIsSearchOpen(false);
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  const handleSelectEntry = (entry: SearchEntry) => {
    setIsSearchOpen(false);
    setQuery('');
    if (entry.external) {
      window.open(entry.to, '_blank', 'noopener,noreferrer');
      return;
    }
    if (entry.to.startsWith('mailto:')) {
      window.location.href = entry.to;
      return;
    }
    navigate(entry.to);
  };

  return (
    <>
      {/* Split Mobile Floating Top Bar */}
      <header className="lg:hidden fixed top-3.5 inset-x-0 z-40 px-4 pointer-events-none">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <Link
            to="/"
            className="pointer-events-auto glass-nav rounded-full h-11 pl-4 pr-5 inline-flex items-center gap-2.5 text-[var(--ink-primary)] font-display font-semibold text-sm tracking-tight shrink-0"
          >
            <BrandMark className="h-[18px] w-auto" />
            <span>{AGENCY_CONFIG.name}</span>
          </Link>

          <div className="relative pointer-events-auto shrink-0">
            <div className="glass-nav rounded-full h-11 p-1 inline-flex items-center gap-1">
              <Link
                to="/contact"
                aria-label="Start a project"
                title="Start a project"
                className={[
                  'relative h-9 w-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors',
                  pathname === '/contact'
                    ? 'bg-[var(--glass-nav-active-pill)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)]',
                ].join(' ')}
              >
                <Send className="w-4 h-4" strokeWidth={pathname === '/contact' ? 2.1 : 1.75} />
                {pathname === '/contact' && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] absolute bottom-1"
                  />
                )}
              </Link>

              <button
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  setIsMenuOpen((prev) => !prev);
                }}
                aria-haspopup="menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-more-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'More options'}
                title="More"
                className={[
                  'h-9 w-9 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors',
                  isMenuOpen
                    ? 'bg-[var(--glass-nav-active-pill)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-nav-idle)]',
                ].join(' ')}
              >
                <Ellipsis className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            <AnimatePresence>
              {isMenuOpen && (
                <>
                  {/* Tap anywhere outside to dismiss */}
                  <button
                    type="button"
                    aria-label="Close menu"
                    tabIndex={-1}
                    onClick={() => setIsMenuOpen(false)}
                    className="fixed inset-0 -z-10 cursor-default"
                  />
                  <motion.div
                    id="mobile-more-menu"
                    role="menu"
                    aria-label="More options"
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                    }}
                    exit={{
                      opacity: 0,
                      y: -4,
                      scale: 0.97,
                      transition: { duration: 0.15, ease: [0.4, 0, 1, 1] },
                    }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 top-full mt-2 w-56 glass-nav glass-nav-scrolled rounded-[22px] p-1.5"
                  >
                    <Link
                      to="/about"
                      role="menuitem"
                      onClick={() => setIsMenuOpen(false)}
                      className={[
                        'flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-colors',
                        pathname === '/about'
                          ? 'bg-[var(--glass-nav-active-pill)] text-[var(--ink-primary)]'
                          : 'text-[var(--ink-primary)] active:bg-[var(--glass-nav-active-pill)]',
                      ].join(' ')}
                    >
                      <Users className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.85} />
                      <span>About</span>
                    </Link>

                    <div
                      aria-hidden="true"
                      className="my-1 mx-3 h-px bg-[var(--border-hairline)]"
                    />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        toggleTheme();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium text-[var(--ink-primary)] cursor-pointer active:bg-[var(--glass-nav-active-pill)] transition-colors"
                    >
                      {isDark ? (
                        <Sun className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.85} />
                      ) : (
                        <Moon className="w-4 h-4 text-[#FF5A1F]" strokeWidth={1.85} />
                      )}
                      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Portaled Search Layer outside any transform/backdrop-filter ancestor */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence mode="wait">
            {isSearchOpen && (
              <motion.div
                key="mobile-search-overlay"
                exit={{ transition: { duration: 0.22 } }}
                className="lg:hidden fixed inset-0 z-40"
              >
                <motion.div
                  onClick={() => setIsSearchOpen(false)}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
                  }}
                  className="absolute inset-0 bg-black/25"
                  aria-hidden="true"
                />

                <motion.section
                  role="dialog"
                  aria-label="Search services, builds, and contact channels"
                  initial={{ y: 28 }}
                  animate={{
                    y: 0,
                    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={{
                    y: 20,
                    opacity: 0,
                    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
                  }}
                  onAnimationComplete={() => {
                    if (isSearchOpen) {
                      inputRef.current?.focus({ preventScroll: true });
                    }
                  }}
                  style={{ bottom: 'calc(5.6rem + env(safe-area-inset-bottom))' }}
                  className="absolute inset-x-4 max-w-md mx-auto glass-nav glass-nav-scrolled rounded-[26px] p-3.5 will-change-transform"
                >
                  {/* Search Input */}
                  <div className="relative flex items-center">
                    <Search
                      className="w-4 h-4 text-[#FF5A1F] absolute left-3.5 pointer-events-none"
                      strokeWidth={2}
                    />
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search services, builds, WhatsApp..."
                      aria-label="Search BetterConnect by keyword"
                      className="w-full rounded-2xl bg-[var(--bg-input)] border border-[var(--border-hairline)] pl-10 pr-9 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[#FF5A1F]"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 w-6 h-6 rounded-full bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--ink-primary)]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Minimal Quick Tags */}
                  <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {COMPACT_SEARCH_TAGS.map((tag) => {
                      const active = query.toLowerCase() === tag.toLowerCase();
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setQuery(active ? '' : tag)}
                          className={[
                            'px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors',
                            active
                              ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                              : 'bg-[var(--bg-input)] text-[var(--ink-primary)] border border-[var(--border-hairline)]',
                          ].join(' ')}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>

                  {/* Clean Single-Line Clickable Results */}
                  <div className="mt-2.5 max-h-[38vh] overflow-y-auto space-y-1.5">
                    {results.length > 0 ? (
                      results.map((entry) => (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => handleSelectEntry(entry)}
                          className="w-full text-left rounded-2xl bg-[var(--bg-input)] border border-[var(--border-hairline)] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors"
                        >
                          <span className="text-sm font-medium text-[var(--ink-primary)] truncate">
                            {entry.title}
                          </span>
                          <span className="inline-flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-surface-muted)] text-[var(--ink-secondary)]">
                              {entry.kind}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A1F]" strokeWidth={2} />
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="rounded-2xl bg-[var(--bg-input)] p-4 text-center">
                        <p className="text-xs text-[var(--ink-secondary)]">No match for “{query}”.</p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false);
                            navigate('/contact');
                          }}
                          className="mt-2 glass-pill-dark rounded-full px-4 py-1.5 text-xs font-medium inline-flex items-center gap-1.5"
                        >
                          <span>Ask BetterConnect</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.section>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* Bottom Floating Dock: 4-Icon Main Pill (Home, Services, Work, Pricing) + single floating Search button */}
      <nav
        aria-label="Mobile navigation"
        style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
        className="lg:hidden fixed inset-x-0 z-50 px-4 pointer-events-none"
      >
        <div className="flex items-center justify-center gap-2.5 max-w-sm mx-auto">
          <div className="pointer-events-auto glass-nav rounded-full p-1.5 flex items-center gap-1">
            {DOCK_ITEMS.map(({ to, label, Icon }) => {
              const isActive =
                !isSearchOpen &&
                (to === '/'
                  ? pathname === '/'
                  : pathname === to || (to === '/work' && pathname.startsWith('/work/')));

              return (
                <Link
                  key={to}
                  to={to}
                  aria-label={label}
                  title={label}
                  className={[
                    'relative z-10 w-12 h-11 rounded-full flex items-center justify-center transition-colors',
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)]',
                  ].join(' ')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-dock-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--glass-nav-active-pill)] border border-[var(--glass-nav-active-border)] shadow-[0_2px_10px_-2px_rgba(17,17,17,0.14)]"
                    />
                  )}
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.1 : 1.75} />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] absolute bottom-1.5"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Single floating Search button, separate from the main pill */}
          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              setIsSearchOpen((prev) => !prev);
            }}
            aria-expanded={isSearchOpen}
            aria-label={isSearchOpen ? 'Close search' : 'Search services and builds'}
            title="Search"
            className={[
              'pointer-events-auto relative glass-nav rounded-full w-14 h-14 flex items-center justify-center cursor-pointer transition-transform active:scale-95',
              'text-[var(--ink-primary)]',
            ].join(' ')}
          >
            {isSearchOpen ? (
              <X className="w-5 h-5" strokeWidth={2} />
            ) : (
              <>
                <Search className="w-5 h-5" strokeWidth={1.85} />
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] absolute top-3.5 right-3.5"
                />
              </>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
