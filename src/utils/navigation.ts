export type PageRoute = 'home' | 'what-we-do' | 'our-approach' | 'connect';

export interface NavDestination {
  id: PageRoute;
  label: string;
  path: string;
}

export const NAV_DESTINATIONS: readonly NavDestination[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'what-we-do', label: 'What We Do', path: '/what-we-do' },
  { id: 'our-approach', label: 'Our Approach', path: '/our-approach' },
  { id: 'connect', label: 'Connect With Us', path: '/connect' },
];

export function routeFromPathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/what-we-do') return 'what-we-do';
  if (clean === '/our-approach') return 'our-approach';
  if (clean === '/connect') return 'connect';
  return 'home';
}

export function pathForRoute(route: PageRoute): string {
  const found = NAV_DESTINATIONS.find((d) => d.id === route);
  return found ? found.path : '/';
}
