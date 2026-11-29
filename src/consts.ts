// Site-wide values. A value set to null is not confirmed yet: in dev a TODO marker is shown in its
// place, in the production build nothing is rendered (see src/components/Todo.astro).
export const SITE = {
  name: 'Loose: Stretching and Recovery',
  shortName: 'Loose',
  url: 'https://loosestretching.com',
  // Use this exact sentence everywhere the app is described.
  description:
    'Loose is an iPhone app with guided stretching routines for after workouts, mornings and evenings.',
  appStoreId: '6792308380',
  appStoreUrl: 'https://apps.apple.com/app/id6792308380',
  author: { name: 'Bernardo Lourenço', role: 'founder of Loose', location: 'Lisbon' },
  contactEmail: 'looseapp.support@gmail.com',
  // Privacy and Terms have their real text (src/legal/*.md): indexed and in the sitemap.
  legalPagesReady: true,
};

export const NAV = [
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/stretches/', label: 'Stretches' },
  { href: '/routines/', label: 'Routines' },
  { href: '/blog/', label: 'Blog' },
  { href: '/compare/', label: 'Compare' },
  { href: '/faq/', label: 'FAQ' },
];

export const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: [
      { href: '/how-it-works/', label: 'How it works' },
      { href: '/features/', label: 'Features' },
      { href: '/stretches/', label: 'Stretches' },
      { href: '/routines/', label: 'Routines' },
      { href: '/blog/', label: 'Blog' },
      { href: '/faq/', label: 'FAQ' },
    ],
  },
  {
    title: 'Goals',
    links: [
      { href: '/post-workout-stretching/', label: 'Post-workout stretching' },
      { href: '/routines/leg-day/', label: 'Lower body (leg day)' },
      { href: '/routines/push-day/', label: 'Push day stretches' },
      { href: '/routines/pull-day/', label: 'Pull day stretches' },
      { href: '/best-stretching-app/', label: 'Best stretching app' },
    ],
  },
  {
    title: 'For you',
    links: [
      { href: '/for/lifters/', label: 'Lifters' },
      { href: '/for/runners/', label: 'Runners' },
      { href: '/for/desk-workers/', label: 'Desk workers' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { href: '/compare/', label: 'All comparisons' },
      { href: '/compare/bend/', label: 'Loose vs Bend' },
      { href: '/compare/flexor/', label: 'Loose vs Flexor' },
      { href: '/compare/pliability/', label: 'Loose vs pliability' },
      { href: '/compare/down-dog/', label: 'Loose vs Down Dog' },
      { href: '/compare/stiff/', label: 'Loose vs Stiff' },
    ],
  },
  {
    title: 'About',
    links: [
      { href: '/about/', label: 'About Loose' },
      { href: '/about/#contact', label: 'Contact' },
      { href: '/wellness-disclaimer/', label: 'Wellness disclaimer' },
      { href: '/privacy/', label: 'Privacy' },
      { href: '/terms/', label: 'Terms' },
    ],
  },
];

export const IS_DEV = import.meta.env.DEV;
