import {ArrowUpRight, Menu, X} from 'lucide-react';
import {useEffect, useState, type MouseEvent, type ReactNode} from 'react';
import {SITE_CONTACT} from '../data/siteContent';
import {buildHref, navigateTo, type RoutePath} from '../lib/router';

interface NavLinkItem {
  label: string;
  to: RoutePath;
  match: (path: RoutePath) => boolean;
}

const NAV_ITEMS: NavLinkItem[] = [
  {label: 'Home', to: '/index.html', match: (p) => p === '/index.html'},
  {label: 'About', to: '/about.html', match: (p) => p === '/about.html'},
  {
    label: 'Programs',
    to: '/programs.html',
    match: (p) => p === '/programs.html' || p.startsWith('/programs/'),
  },
  {
    label: 'Learning Experience',
    to: '/learning-experience.html',
    match: (p) => p === '/learning-experience.html',
  },
  {label: 'FAQs', to: '/faqs.html', match: (p) => p === '/faqs.html'},
];

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/APERTURE_INSTITUTE_logo__1__59dc270a.png`;

interface LayoutProps {
  currentPath: RoutePath;
  children: ReactNode;
}

function handleClientNav(event: MouseEvent<HTMLAnchorElement>, to: RoutePath, onDone?: () => void) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  navigateTo(to);
  onDone?.();
}

export function Layout({currentPath, children}: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-offwhite text-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-navy/15 bg-offwhite/98 backdrop-blur-sm">
        {/* Crisp 3px APERTURE brand signature bar */}
        <div className="flex h-[3px] w-full" aria-hidden="true">
          <div className="h-full flex-1 bg-navy" />
          <div className="h-full w-[22%] bg-violet" />
          <div className="h-full w-[8%] bg-lime" />
        </div>

        <div className="mx-auto flex h-[74px] max-w-[1160px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Untouched APERTURE logo and bold wordmark */}
          <a
            href={buildHref('/index.html')}
            onClick={(e) => handleClientNav(e, '/index.html', () => setMenuOpen(false))}
            aria-label="APERTURE Institute home"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85"
          >
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              className="h-11 w-11 object-contain shrink-0"
            />
            <span className="font-sans text-[19px] font-bold tracking-[0.18em] text-navy">
              APERTURE
            </span>
          </a>

          {/* Zone 2: Confident desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = item.match(currentPath);
              return (
                <a
                  key={item.to}
                  href={buildHref(item.to)}
                  onClick={(e) => handleClientNav(e, item.to)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-[14px] tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'font-bold text-navy'
                      : 'font-medium text-navy-muted hover:text-violet-deep'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-0.5 left-0 h-[2px] transition-opacity duration-200 ${
                      active ? 'bg-violet opacity-100' : 'bg-violet opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Bold primary action */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={buildHref('/contact.html')}
              onClick={(e) => handleClientNav(e, '/contact.html')}
              aria-current={currentPath === '/contact.html' ? 'page' : undefined}
              className="inline-flex items-center gap-2 bg-violet-btn px-5 py-2.5 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-navy whitespace-nowrap shrink-0"
            >
              <span>Make an inquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center text-navy transition-colors hover:text-violet-deep lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-navy/15 bg-offwhite px-6 py-6 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-rule">
              {NAV_ITEMS.map((item) => {
                const active = item.match(currentPath);
                return (
                  <a
                    key={item.to}
                    href={buildHref(item.to)}
                    onClick={(e) => handleClientNav(e, item.to, () => setMenuOpen(false))}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between text-[15px] transition-colors ${
                      active
                        ? 'font-bold text-navy'
                        : 'font-medium text-navy-muted hover:text-violet-deep'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-[3px] w-6 bg-violet" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-5">
                <a
                  href={buildHref('/contact.html')}
                  onClick={(e) => handleClientNav(e, '/contact.html', () => setMenuOpen(false))}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-violet-btn px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
                >
                  <span>Make an inquiry</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t-2 border-navy bg-offwhite">
        <div className="mx-auto max-w-[1160px] px-6 py-16 md:px-10 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6">
              <a
                href={buildHref('/index.html')}
                onClick={(e) => handleClientNav(e, '/index.html')}
                className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-85"
              >
                <img
                  src={LOGO_SRC}
                  alt=""
                  aria-hidden="true"
                  className="h-11 w-11 object-contain shrink-0"
                />
                <span className="font-sans text-[19px] font-bold tracking-[0.18em] text-navy">
                  APERTURE
                </span>
              </a>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.68] text-navy-muted">
                Expanding knowledge. Empowering people. Online learning for a world of possibilities.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-[13px] font-bold tracking-[0.06em] text-navy">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] font-medium text-navy-muted">
                <li>
                  <a
                    href={buildHref('/about.html')}
                    onClick={(e) => handleClientNav(e, '/about.html')}
                    className="transition-colors hover:text-violet-deep"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href={buildHref('/programs.html')}
                    onClick={(e) => handleClientNav(e, '/programs.html')}
                    className="transition-colors hover:text-violet-deep"
                  >
                    Programs
                  </a>
                </li>
                <li>
                  <a
                    href={buildHref('/learning-experience.html')}
                    onClick={(e) => handleClientNav(e, '/learning-experience.html')}
                    className="transition-colors hover:text-violet-deep"
                  >
                    Learning experience
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-[13px] font-bold tracking-[0.06em] text-navy">
                Connect
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] font-medium text-navy-muted">
                <li>
                  <a
                    href={buildHref('/faqs.html')}
                    onClick={(e) => handleClientNav(e, '/faqs.html')}
                    className="transition-colors hover:text-violet-deep"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href={buildHref('/contact.html')}
                    onClick={(e) => handleClientNav(e, '/contact.html')}
                    className="transition-colors hover:text-violet-deep"
                  >
                    Contact &amp; inquiries
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow APERTURE Institute on Instagram"
                    className="inline-flex items-center gap-1 transition-colors hover:text-violet-deep"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
                <li className="text-[14px] font-normal text-navy-muted">Online institution</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-rule pt-7 text-[13px] font-medium text-navy-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© {currentYear} APERTURE Institute. All rights reserved.</span>
            <span>Expanding knowledge. Empowering people.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
