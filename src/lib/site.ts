import settings from '../data/settings.json';

export { settings };

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/where-we-work', label: 'Where We Work' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
] as const;

export const LEGAL_NAV = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/safeguarding-policy', label: 'Safeguarding policy' },
  { href: '/photo-credits', label: 'Photo credits' },
] as const;

/** Accent color per program. */
export const PROGRAM_STYLE = {
  education: { label: 'Education', bg: 'bg-harvest-sun', text: 'text-deep-canopy', hex: '#E3AC45', slug: 'education' },
  health: { label: 'Health & hygiene', bg: 'bg-lagoon-teal', text: 'text-lagoon-teal', hex: '#256D7E', slug: 'health-hygiene' },
  civic: { label: 'Youth & civic engagement', bg: 'bg-terracotta-clay', text: 'text-terracotta-clay', hex: '#A9552A', slug: 'youth-civic-engagement' },
  environment: { label: 'Environment', bg: 'bg-forest-green', text: 'text-forest-green', hex: '#2F6B4F', slug: 'environment' },
} as const;

export type ProgramKey = keyof typeof PROGRAM_STYLE;

export const NEWS_CATEGORY_STYLE: Record<string, string> = {
  Education: 'bg-harvest-sun text-on-harvest-sun',
  Health: 'bg-lagoon-teal text-on-lagoon-teal',
  Environment: 'bg-forest-green text-on-forest-green',
  Youth: 'bg-terracotta-clay text-on-terracotta-clay',
  Updates: 'bg-sage-mist text-on-sage-mist',
};

export const REGIONS = ['Savanes', 'Kara', 'Centrale', 'Plateaux', 'Maritime'] as const;

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
