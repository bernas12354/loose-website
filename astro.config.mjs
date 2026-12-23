// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

const SITE_URL = 'https://loosestretching.com';

// lastmod for the sitemap: the same "Last reviewed" dates the pages show (src/data/reviewed.json),
// and date/updated from the front matter of blog posts.
const reviewed = JSON.parse(readFileSync('./src/data/reviewed.json', 'utf8'));
const lastmod = new Map(Object.entries(reviewed.overrides).map(([p, d]) => [`${SITE_URL}${p}`, d]));
const blogDir = './src/content/blog';
for (const file of readdirSync(blogDir).filter((f) => /\.mdx?$/.test(f))) {
  const fm = readFileSync(`${blogDir}/${file}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*["']?([0-9]{4}-[0-9]{2}-[0-9]{2})`, 'm'))?.[1];
  const date = get('updated') ?? get('date');
  if (date) lastmod.set(`${SITE_URL}/blog/${file.replace(/\.mdx?$/, '')}/`, date);
  // Monthly archive pages: the newest date among that month's posts.
  const published = get('date');
  if (published && !/^draft:\s*true/m.test(fm)) {
    const archive = `${SITE_URL}/blog/archive/${published.slice(0, 7).replace('-', '/')}/`;
    if (date > (lastmod.get(archive) ?? '')) lastmod.set(archive, date);
  }
}

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        item.lastmod = new Date(lastmod.get(item.url) ?? reviewed.default).toISOString();
        return item;
      },
    }),
  ],
});
