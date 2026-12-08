export interface NavItem {
  id: string;
  name: string;
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', name: 'Home', href: '#home', label: 'Home' },
  { id: 'about', name: 'About', href: '#about', label: 'About' },
  { id: 'skills', name: 'Skills', href: '#skills', label: 'Skills' },
  { id: 'services', name: 'Services', href: '#services', label: 'Services' },
  { id: 'projects', name: 'Projects', href: '#projects', label: 'Projects' },
  { id: 'analytics', name: 'Data Lab', href: '#analytics', label: 'Data Lab' },
  { id: 'journey', name: 'Journey', href: '#journey', label: 'Journey' },
  { id: 'contact', name: 'Contact', href: '#contact', label: 'Contact' },
];
