import type { APIRoute } from 'astro';
import { url } from '../lib/url';

// Crawlers only read robots.txt at the domain root, so this applies with a
// custom domain or a user site, not under /repo on github.io.
export const GET: APIRoute = ({ site }) => {
    const lines = ['User-agent: *', 'Allow: /'];
    if (site) lines.push('', `Sitemap: ${new URL(url('/sitemap.xml'), site).href}`);
    return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
