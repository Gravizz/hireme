export interface NavItem {
  name: string;
  path: string;
  subtitle: string;
}

export interface SocialLink {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { name: 'Home', path: '#hero', subtitle: 'Start here' },
  { name: 'Projects', path: '#projects', subtitle: 'My work' },
  { name: 'Resume', path: '#resume', subtitle: 'Experience' },
  { name: 'Contact', path: '#contact', subtitle: 'Get in touch' },
];
