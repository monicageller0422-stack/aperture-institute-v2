import {ArrowRight, ArrowUpRight} from 'lucide-react';
import type {MouseEvent, ReactNode} from 'react';
import {buildHref, navigateTo, type RoutePath} from '../lib/router';

interface ActionLinkProps {
  to: RoutePath;
  search?: string;
  variant?: 'primary' | 'secondary' | 'text';
  icon?: 'up-right' | 'right' | 'none';
  children: ReactNode;
  className?: string;
  darkSurface?: boolean;
}

export function ActionLink({
  to,
  search = '',
  variant = 'primary',
  icon = 'none',
  children,
  className = '',
  darkSurface = false,
}: ActionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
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
    navigateTo(to, search);
  };

  let styles = '';
  if (variant === 'primary') {
    styles = darkSurface
      ? 'inline-flex items-center justify-center gap-2.5 bg-lime text-navy-deep px-7 py-3.5 text-sm font-semibold tracking-[0.02em] border-2 border-lime transition-colors duration-200 hover:bg-white hover:border-white hover:text-navy whitespace-nowrap shrink-0'
      : 'inline-flex items-center justify-center gap-2.5 bg-violet-btn text-white px-7 py-3.5 text-sm font-semibold tracking-[0.02em] border-2 border-violet-btn transition-colors duration-200 hover:bg-navy hover:border-navy hover:text-white whitespace-nowrap shrink-0';
  } else if (variant === 'secondary') {
    styles = darkSurface
      ? 'inline-flex items-center justify-center gap-2.5 bg-transparent text-white px-7 py-3.5 text-sm font-semibold tracking-[0.02em] border-2 border-offwhite/45 transition-colors duration-200 hover:border-lime hover:text-lime whitespace-nowrap shrink-0'
      : 'inline-flex items-center justify-center gap-2.5 bg-transparent text-navy px-7 py-3.5 text-sm font-semibold tracking-[0.02em] border-2 border-navy transition-colors duration-200 hover:bg-navy hover:text-white whitespace-nowrap shrink-0';
  } else {
    styles = darkSurface
      ? 'group inline-flex items-center gap-2 text-sm font-semibold text-white pb-1 border-b-2 border-lime transition-colors duration-200 hover:text-lime whitespace-nowrap shrink-0'
      : 'group inline-flex items-center gap-2 text-sm font-semibold text-navy pb-1 border-b-2 border-violet transition-colors duration-200 hover:text-violet-deep hover:border-violet-deep whitespace-nowrap shrink-0';
  }

  return (
    <a href={buildHref(to, search)} onClick={handleClick} className={`${styles} ${className}`}>
      <span>{children}</span>
      {icon === 'up-right' && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
      {icon === 'right' && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </a>
  );
}

interface CtaBandProps {
  heading: string;
  description: string;
  buttonLabel: string;
  to: RoutePath;
}

export function CtaBand({heading, description, buttonLabel, to}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-full w-64 md:block"
      >
        <svg
          viewBox="0 0 260 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMaxYMax slice"
        >
          <polygon points="100,240 220,0 260,0 260,240" fill="#2A466D" fillOpacity="0.6" />
          <polygon points="180,240 260,80 260,240" fill="#8075F5" fillOpacity="0.82" />
          <polygon points="72,216 260,216 260,226 66,226" fill="#D7F688" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-5 h-[3px] w-12 bg-lime" aria-hidden="true" />
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white">
              {heading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-offwhite/85">{description}</p>
          </div>
          <ActionLink to={to} variant="primary" icon="up-right" darkSurface>
            {buttonLabel}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
