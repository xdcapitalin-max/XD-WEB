export type PageId =
  | 'home'
  | 'philosophy'
  | 'what-we-do'
  | 'about'
  | 'private-access';

export interface NavItem {
  id: PageId;
  label: string;
  hash: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'philosophy', label: 'Our Philosophy', hash: '#philosophy' },
  { id: 'what-we-do', label: 'What We Do', hash: '#what-we-do' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'private-access', label: 'Private Access', hash: '#private-access' },
];

export function resolvePageFromHash(hash: string): PageId {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  switch (normalized) {
    case 'philosophy':
    case 'our-philosophy':
      return 'philosophy';
    case 'what-we-do':
      return 'what-we-do';
    case 'about':
    case 'about-xd-capital':
      return 'about';
    case 'private-access':
    case 'waiting-list':
    case 'contact':
      return 'private-access';
    case 'home':
    case '':
    default:
      return 'home';
  }
}

export function getHashForPage(page: PageId): string {
  const match = PRIMARY_NAV_ITEMS.find((item) => item.id === page);
  return match ? match.hash : '#home';
}
