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
] as const;

/** Accent colour per program, as in PRD Prompt 2 / Prompt 3. */
export const PROGRAM_STYLE = {
  emergency: { label: 'Emergency relief', bg: 'bg-terracotta-clay', text: 'text-terracotta-clay', hex: '#A9552A', slug: 'emergency-relief' },
  water: { label: 'Clean water', bg: 'bg-lagoon-teal', text: 'text-lagoon-teal', hex: '#256D7E', slug: 'clean-water' },
  sanitation: { label: 'Sanitation & hygiene', bg: 'bg-forest-green', text: 'text-forest-green', hex: '#2F6B4F', slug: 'sanitation-hygiene' },
  health: { label: 'Community health', bg: 'bg-harvest-sun', text: 'text-deep-canopy', hex: '#E3AC45', slug: 'community-health' },
} as const;

export type ProgramKey = keyof typeof PROGRAM_STYLE;

export const NEWS_CATEGORY_STYLE: Record<string, string> = {
  Emergency: 'bg-terracotta-clay text-on-terracotta-clay',
  Water: 'bg-lagoon-teal text-on-lagoon-teal',
  Sanitation: 'bg-forest-green text-on-forest-green',
  Health: 'bg-harvest-sun text-on-harvest-sun',
  Updates: 'bg-sage-mist text-on-sage-mist',
};

export const REGIONS = ['Savanes', 'Kara', 'Centrale', 'Plateaux', 'Maritime'] as const;

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
