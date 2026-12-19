export type PageId =
  | 'home'
  | 'philosophy'
  | 'capabilities'
  | 'approach'
  | 'intelligence'
  | 'about'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  hash: string;
}

/**
 * Primary top navigation strictly aligned with the reference video's 5-link
 * centered text bar mapped to XD Capital's core sections.
 */
export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'philosophy', label: 'Philosophy', hash: '#philosophy' },
  { id: 'capabilities', label: 'Capabilities', hash: '#capabilities' },
  { id: 'approach', label: 'Approach', hash: '#approach' },
  { id: 'intelligence', label: 'Intelligence', hash: '#intelligence' },
  { id: 'about', label: 'About', hash: '#about' },
];

export function resolvePageFromHash(hash: string): PageId {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  switch (normalized) {
    case 'philosophy':
    case 'our-philosophy':
      return 'philosophy';
    case 'capabilities':
    case 'our-capabilities':
    case 'what-we-do':
      return 'capabilities';
    case 'approach':
    case 'investment-approach':
      return 'approach';
    case 'intelligence':
    case 'technology':
      return 'intelligence';
    case 'about':
    case 'about-xd-capital':
      return 'about';
    case 'contact':
    case 'contact-us':
    case 'connect':
      return 'contact';
    case 'home':
    case '':
    default:
      return 'home';
  }
}

export function getHashForPage(page: PageId): string {
  if (page === 'home') return '#home';
  if (page === 'contact') return '#contact';
  const match = PRIMARY_NAV_ITEMS.find((item) => item.id === page);
  return match ? match.hash : '#home';
}
