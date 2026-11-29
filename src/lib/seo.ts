import reviewed from '../data/reviewed.json';
import { SITE } from '../consts';

export interface Crumb {
  label: string;
  href: string;
}
export interface FaqItem {
  q: string;
  a: string;
}
export interface LinkItem {
  href: string;
  label: string;
  note?: string;
}

const overrides = reviewed.overrides as Record<string, string>;

/** Last reviewed date (ISO) for a path, from src/data/reviewed.json. */
export const reviewedFor = (path: string): string => overrides[path] ?? reviewed.default;

export const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const fullDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const abs = (path: string) => new URL(path, SITE.url).href;

export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.href) })),
});

export const faqPageJsonLd = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const contactPoint = { '@type': 'ContactPoint', email: SITE.contactEmail, contactType: 'customer support' };

export const publisher = {
  '@type': 'Organization',
  name: 'Loose',
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: abs('/brand/app-icon-512.png'), width: 512, height: 512 },
  contactPoint,
};

export const articleJsonLd = (o: { title: string; description: string; path: string; reviewed: string; published?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: o.title,
  description: o.description,
  mainEntityOfPage: abs(o.path),
  datePublished: o.published ?? o.reviewed,
  dateModified: o.reviewed,
  author: { '@type': 'Person', name: SITE.author.name },
  publisher,
});

export const howToJsonLd = (o: {
  name: string;
  description: string;
  path: string;
  reviewed: string;
  steps: { name: string; text: string; image?: string }[];
  totalSeconds?: number;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: o.name,
  description: o.description,
  dateModified: o.reviewed,
  ...(o.totalSeconds ? { totalTime: `PT${Math.round(o.totalSeconds / 60)}M` } : {}),
  step: o.steps.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.name,
    text: s.text,
    ...(s.image ? { image: abs(s.image) } : {}),
    url: `${abs(o.path)}#step-${i + 1}`,
  })),
});

export const webPageJsonLd = (o: { title: string; description: string; path: string; reviewed: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: o.title,
  description: o.description,
  url: abs(o.path),
  dateModified: o.reviewed,
  publisher,
});

export const fmtSeconds = (s: number) => (s >= 60 && s % 60 === 0 ? `${s / 60} min` : s > 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`);

/** First candidate title that fits in `max` characters (candidates ordered from richest to shortest). */
export const fitTitle = (candidates: string[], max = 60): string => candidates.find((t) => t.length <= max) ?? candidates.at(-1)!;

/**
 * Meta description from sentences: adds sentences in order while the total stays within `max`
 * (aim: 140–160 characters). The first sentence is always kept.
 */
export function fitDescription(sentences: string[], max = 160): string {
  let out = sentences[0];
  for (const s of sentences.slice(1)) {
    if (s && `${out} ${s}`.length <= max) out = `${out} ${s}`;
  }
  return out;
}
