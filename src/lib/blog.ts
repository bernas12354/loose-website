import { getCollection, type CollectionEntry } from 'astro:content';
import { monthYear } from './seo';

export type Post = CollectionEntry<'blog'>;

// Drafts are visible in `npm run dev` (with a Draft label) and never built for production.
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function readingTime(body = ''): number {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>|[#*_>`\[\]()!-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export interface MonthGroup {
  id: string; // YYYY-MM, used as the anchor on /blog/
  href: string; // archive page, e.g. /blog/archive/2026/12/
  label: string; // e.g. "December 2026"
  posts: Post[];
}

// Posts grouped by the month and year of their publish date, in the order given (newest first from getPosts).
export function groupByMonth(posts: Post[]): MonthGroup[] {
  const groups = new Map<string, MonthGroup>();
  for (const post of posts) {
    const iso = isoDate(post.data.date);
    const id = iso.slice(0, 7);
    if (!groups.has(id)) groups.set(id, { id, href: `/blog/archive/${id.replace('-', '/')}/`, label: monthYear(iso), posts: [] });
    groups.get(id)!.posts.push(post);
  }
  return [...groups.values()];
}

// Related posts: most shared tags first, then same category, then newest.
export function relatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags.map(tagSlug));
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score:
        p.data.tags.filter((t) => tags.has(tagSlug(t))).length * 2 +
        (p.data.category === post.data.category ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, limit)
    .map((x) => x.p);
}
