import {useEffect, useState} from 'react';

export type RoutePath =
  | '/index.html'
  | '/about.html'
  | '/programs.html'
  | '/programs/english.html'
  | '/programs/examination-preparation.html'
  | '/programs/professional.html'
  | '/learning-experience.html'
  | '/faqs.html'
  | '/contact.html';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/index.html': {
    title: 'APERTURE Institute | Expanding knowledge. Empowering people.',
    description:
      'APERTURE Institute offers purposeful online learning in English, examination preparation, and professional communication.',
  },
  '/about.html': {
    title: 'About Us | APERTURE Institute',
    description:
      'APERTURE Institute is a modern online learning academy dedicated to helping individuals develop knowledge, skills, and confidence.',
  },
  '/programs.html': {
    title: 'Programs | APERTURE Institute',
    description:
      "Explore APERTURE Institute's three active programs: APERTURE English, Examination Preparation, and APERTURE Professional.",
  },
  '/programs/english.html': {
    title: 'APERTURE English | APERTURE Institute',
    description:
      'Develop practical English skills for everyday communication, academic purposes, and personal growth.',
  },
  '/programs/examination-preparation.html': {
    title: 'Examination Preparation | APERTURE Institute',
    description:
      'Develop language proficiency and examination strategies for IELTS, TOEFL, TOEIC, and other English proficiency assessments.',
  },
  '/programs/professional.html': {
    title: 'APERTURE Professional | APERTURE Institute',
    description:
      'Build the communication skills needed to navigate modern workplaces and professional environments.',
  },
  '/learning-experience.html': {
    title: 'Learning Experience | APERTURE Institute',
    description:
      "Discover APERTURE Institute's live online learning, self-paced courses, and five-step learning journey.",
  },
  '/faqs.html': {
    title: 'FAQs | APERTURE Institute',
    description:
      'Frequently asked questions about APERTURE Institute, online courses, programs, and enrollment.',
  },
  '/contact.html': {
    title: 'Contact | APERTURE Institute',
    description:
      'Contact APERTURE Institute to inquire about English courses, examination preparation, and professional communication.',
  },
};

function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/' || raw === './') return '';
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

export function normalizeRoutePath(pathname: string): RoutePath {
  const base = getBasePrefix();
  let relative = pathname;
  if (base && relative.startsWith(base)) {
    relative = relative.slice(base.length);
  }
  if (!relative.startsWith('/')) relative = `/${relative}`;
  relative = relative.replace(/\/+$/, '') || '/';

  switch (relative) {
    case '/':
    case '/index':
    case '/index.html':
      return '/index.html';
    case '/about':
    case '/about.html':
      return '/about.html';
    case '/programs':
    case '/programs.html':
      return '/programs.html';
    case '/programs/english':
    case '/programs/english.html':
      return '/programs/english.html';
    case '/programs/examination-preparation':
    case '/programs/examination-preparation.html':
      return '/programs/examination-preparation.html';
    case '/programs/professional':
    case '/programs/professional.html':
      return '/programs/professional.html';
    case '/learning-experience':
    case '/learning-experience.html':
      return '/learning-experience.html';
    case '/faqs':
    case '/faqs.html':
      return '/faqs.html';
    case '/contact':
    case '/contact.html':
      return '/contact.html';
    default:
      return '/index.html';
  }
}

export function buildHref(path: RoutePath, search = ''): string {
  const base = getBasePrefix();
  const normalizedSearch = search ? (search.startsWith('?') ? search : `?${search}`) : '';
  return `${base}${path}${normalizedSearch}`;
}

export function navigateTo(path: RoutePath, search = ''): void {
  const href = buildHref(path, search);
  window.history.pushState({path, search}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({top: 0, behavior: 'auto'});
}

export interface RouterState {
  path: RoutePath;
  search: string;
}

export function useAppRouter(): RouterState {
  const readLocation = (): RouterState => ({
    path: normalizeRoutePath(window.location.pathname),
    search: window.location.search,
  });

  const [state, setState] = useState<RouterState>(readLocation);

  useEffect(() => {
    const handlePop = () => {
      setState(readLocation());
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[state.path];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [state.path]);

  return state;
}
