export type PageId = 'home' | 'what-we-do' | 'calculator' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  hash: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'what-we-do', label: 'What We Do', hash: '#what-we-do' },
  { id: 'calculator', label: 'Calculator', hash: '#calculator' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
];

export function resolvePageFromHash(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (
    clean === 'what-we-do' ||
    clean === 'whatwedo' ||
    clean === 'about' ||
    clean === 'about-xd-capital'
  ) {
    return 'what-we-do';
  }
  if (clean === 'calculator' || clean === 'growth-calculator') return 'calculator';
  if (clean === 'contact' || clean === 'connect' || clean === 'enquiries') return 'contact';
  return 'home';
}

export function getHashForPage(page: PageId): string {
  return `#${page}`;
}
