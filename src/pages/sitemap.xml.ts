import type { APIRoute } from 'astro';
import { sitemapPaths } from '../data/routes';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const origin = site ?? new URL('https://laxmikhilnani20.github.io');
  const urls = sitemapPaths
    .map((path) => `<url><loc>${new URL(`${base}${path}`, origin).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
