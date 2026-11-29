import type { APIRoute } from 'astro';
import { SITE } from '../consts';

// Search and AI crawlers are explicitly allowed.
const BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Google-Extended',
  'ClaudeBot',
  'PerplexityBot',
  'Applebot-Extended',
  'Bingbot',
  'CCBot',
];

export const GET: APIRoute = () => {
  const body = [
    ...BOTS.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE.url}/sitemap-index.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
