import type { APIRoute } from 'astro';
import { publicContentReady } from '../data/profile';

export const GET: APIRoute = ({ site }) => {
  const content = publicContentReady && site
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`
    : 'User-agent: *\nDisallow: /\n';

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
