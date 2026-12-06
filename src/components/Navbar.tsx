import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AGENCY_CONFIG } from '../data/agency';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
] as const;

export function Navbar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 36;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  return (
    <header className="hidden lg:flex fixed top-5 inset-x-0 z-50 justify-center px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={[
          'pointer-events-auto glass-nav rounded-full pl-5 pr-2.5 py-2 flex items-center justify-between gap-10 w-full max-w-4xl',
          isScrolled ? 'glass-nav-scrolled' : '',
        ].join(' ')}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[var(--ink-primary)] font-display font-semibold text-[1.0625rem] tracking-tight shrink-0"
        >
          <BrandMark className="h-[22px] w-auto" />
          <span>{AGENCY_CONFIG.name}</span>
        </Link>

        <ul className="flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.to ||
              (item.to === '/work' && pathname.startsWith('/work/'));

            return (
              <li key={item.to} className="relative">
                <NavLink
                  to={item.to}
                  className={[
                    'group relative z-10 block px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-nav-idle)] hover:text-[var(--ink-primary)]',
                  ].join(' ')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--glass-nav-active-pill)] border border-[var(--glass-nav-active-border)] shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                    />
                  )}
                  <span className="relative inline-block">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#FF5A1F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <Link
          to="/contact"
          className="glass-pill-dark rounded-full px-4 py-2 text-sm font-medium inline-flex items-center gap-2 shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" aria-hidden="true" />
          <span>Start a Project</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-80" strokeWidth={2} />
        </Link>
      </nav>
    </header>
  );
}
